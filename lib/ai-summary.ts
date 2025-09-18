import type { Quiz } from "./sample-data"

interface QuizAnalysis {
  score: number
  totalQuestions: number
  timeSpent: number
  answers: (number | null)[]
  quiz: Quiz
}

interface CategoryPerformance {
  category: string
  correct: number
  total: number
  percentage: number
}

interface AISummary {
  overallPerformance: string
  strengths: string[]
  improvements: string[]
  recommendations: string[]
  categoryPerformance: CategoryPerformance[]
}

export function generateAISummary(analysis: QuizAnalysis): AISummary {
  const { score, totalQuestions, timeSpent, answers, quiz } = analysis
  const percentage = Math.round((score / totalQuestions) * 100)

  // Analyze performance by category
  const categoryStats: Record<string, { correct: number; total: number }> = {}

  quiz.questions.forEach((question, index) => {
    const category = question.category
    if (!categoryStats[category]) {
      categoryStats[category] = { correct: 0, total: 0 }
    }
    categoryStats[category].total++
    if (answers[index] === question.correctAnswer) {
      categoryStats[category].correct++
    }
  })

  const categoryPerformance: CategoryPerformance[] = Object.entries(categoryStats).map(([category, stats]) => ({
    category,
    correct: stats.correct,
    total: stats.total,
    percentage: Math.round((stats.correct / stats.total) * 100),
  }))

  // Determine strengths and weaknesses
  const strengths = categoryPerformance.filter((cat) => cat.percentage >= 75).map((cat) => cat.category)

  const weaknesses = categoryPerformance.filter((cat) => cat.percentage < 60).map((cat) => cat.category)

  // Generate overall performance message
  let overallPerformance: string
  if (percentage >= 90) {
    overallPerformance = "Excellent work! You demonstrated mastery of the material with outstanding accuracy."
  } else if (percentage >= 80) {
    overallPerformance = "Great job! You showed strong understanding with solid performance across most areas."
  } else if (percentage >= 70) {
    overallPerformance = "Good effort! You have a solid foundation but there's room for improvement in some areas."
  } else if (percentage >= 60) {
    overallPerformance = "You're making progress! Focus on reviewing the material to strengthen your understanding."
  } else {
    overallPerformance = "Keep practicing! Review the fundamentals and don't hesitate to ask for help when needed."
  }

  // Generate specific feedback
  const improvements: string[] = []
  const recommendations: string[] = []

  if (weaknesses.length > 0) {
    improvements.push(`Focus on ${weaknesses.join(" and ")} concepts`)
    recommendations.push(`Review study materials for ${weaknesses[0]} for 10-15 minutes daily`)
  }

  if (timeSpent > quiz.estimatedTime * 1.5) {
    improvements.push("Work on time management and question analysis speed")
    recommendations.push("Practice with timed quizzes to improve your pace")
  }

  if (strengths.length > 0) {
    improvements.push(`Continue building on your strength in ${strengths[0]}`)
  }

  // Add general recommendations
  if (percentage < 80) {
    recommendations.push("Try the practice quiz mode to reinforce learning")
    recommendations.push("Review incorrect answers to understand common mistakes")
  }

  if (recommendations.length === 0) {
    recommendations.push("Challenge yourself with more advanced topics")
    recommendations.push("Help others learn to reinforce your own knowledge")
  }

  return {
    overallPerformance,
    strengths: strengths.length > 0 ? [`Strong performance in ${strengths.join(", ")}`] : [],
    improvements: improvements.slice(0, 3),
    recommendations: recommendations.slice(0, 3),
    categoryPerformance,
  }
}
