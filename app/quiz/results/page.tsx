"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { QuizResults } from "@/components/quiz-results"
import { sampleQuiz } from "@/lib/sample-data"
import { generateAISummary } from "@/lib/ai-summary"
import type { AISummary } from "@/lib/ai-summary"
import { useMobile } from "@/hooks/use-mobile"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

interface StoredResults {
  quizId: string
  answers: (number | null)[]
  timeSpent: number
  completedAt: string
}

export default function QuizResultsPage() {
  const router = useRouter()
  const isMobile = useMobile()
  const [results, setResults] = useState<StoredResults | null>(null)
  const [aiSummary, setAiSummary] = useState<AISummary | null>(null)
  const [score, setScore] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    // Get results from localStorage
    const storedResults = localStorage.getItem("quizResults")
    if (!storedResults) {
      router.push("/quiz")
      return
    }

    try {
      const parsedResults: StoredResults = JSON.parse(storedResults)
      setResults(parsedResults)

      // Calculate score
      let correctAnswers = 0
      sampleQuiz.questions.forEach((question, index) => {
        if (parsedResults.answers[index] === question.correctAnswer) {
          correctAnswers++
        }
      })
      setScore(correctAnswers)

      // Generate AI summary
      const summary = generateAISummary({
        score: correctAnswers,
        totalQuestions: sampleQuiz.questions.length,
        timeSpent: parsedResults.timeSpent,
        answers: parsedResults.answers,
        quiz: sampleQuiz,
      })
      setAiSummary(summary)

      // Clear stored results
      localStorage.removeItem("quizResults")
    } catch (error) {
      console.error("Error parsing quiz results:", error)
      router.push("/quiz")
    }
  }, [router])

  const handleRetry = () => {
    router.push("/quiz")
  }

  const handleBackToDashboard = () => {
    router.push("/")
  }

  if (!results || !aiSummary) {
    return (
      <div className="flex h-screen bg-background">
        {/* Mobile Sidebar Overlay */}
        {isMobile && sidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <div
          className={`${
            isMobile
              ? `fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out ${
                  sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`
              : "hidden md:block w-64 flex-shrink-0"
          }`}
        >
          <Sidebar onClose={() => setSidebarOpen(false)} />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6">
            <div className="flex items-center gap-4">
              {isMobile && (
                <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="h-9 w-9 md:hidden">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              )}
              <h1 className="text-lg sm:text-xl font-bold text-foreground">Quiz Results</h1>
            </div>
            <Header title="" showTitle={false} />
          </header>

          <main className="flex-1 flex items-center justify-center p-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-sm sm:text-base text-muted-foreground">Loading your results...</p>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={`${
          isMobile
            ? `fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out ${
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`
            : "hidden md:block w-64 flex-shrink-0"
        }`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6">
          <div className="flex items-center gap-4">
            {isMobile && (
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="h-9 w-9 md:hidden">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            )}
            <h1 className="text-lg sm:text-xl font-bold text-foreground">Quiz Results</h1>
          </div>
          <Header title="" showTitle={false} />
        </header>

        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6">
          <QuizResults
            score={score}
            totalQuestions={sampleQuiz.questions.length}
            timeSpent={results.timeSpent}
            aiSummary={aiSummary}
            onRetry={handleRetry}
            onBackToDashboard={handleBackToDashboard}
          />
        </main>
      </div>
    </div>
  )
}
