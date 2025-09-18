"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { QuizIntro } from "@/components/quiz-intro"
import { QuizQuestion } from "@/components/quiz-question"
import { Button } from "@/components/ui/button"
import { sampleQuiz } from "@/lib/sample-data"
import { X, Menu } from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"

type QuizState = "intro" | "question" | "completed"

export default function QuizPage() {
  const router = useRouter()
  const isMobile = useMobile()
  const [quizState, setQuizState] = useState<QuizState>("intro")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(sampleQuiz.questions.length).fill(null))
  const [startTime, setStartTime] = useState<Date | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const currentQuestion = sampleQuiz.questions[currentQuestionIndex]
  const selectedAnswer = answers[currentQuestionIndex]

  const handleStartQuiz = () => {
    setQuizState("question")
    setStartTime(new Date())
  }

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = answerIndex
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestionIndex < sampleQuiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      // Quiz completed - navigate to results
      const endTime = new Date()
      const timeSpent = startTime ? Math.round((endTime.getTime() - startTime.getTime()) / 1000 / 60) : 0

      // Store results in localStorage for the results page
      const results = {
        quizId: sampleQuiz.id,
        answers,
        timeSpent,
        completedAt: endTime.toISOString(),
      }
      localStorage.setItem("quizResults", JSON.stringify(results))
      router.push("/quiz/results")
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleExit = () => {
    if (confirm("Are you sure you want to exit the quiz? Your progress will be lost.")) {
      router.push("/")
    }
  }

  const canGoNext = selectedAnswer !== null
  const canGoPrevious = currentQuestionIndex > 0

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar - hidden during quiz questions on mobile */}
      {quizState === "intro" && (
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
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header for intro state */}
        {quizState === "intro" && (
          <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6">
            <div className="flex items-center gap-4">
              {isMobile && (
                <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="h-9 w-9 md:hidden">
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              )}
              <h1 className="text-lg sm:text-xl font-bold text-foreground">Quiz</h1>
            </div>
            <Header title="" showTitle={false} />
          </header>
        )}

        {/* Quiz Header for question state */}
        {quizState === "question" && (
          <header className="flex h-14 sm:h-16 items-center justify-between border-b border-border bg-background px-3 sm:px-4 md:px-6">
            <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
              <h1 className="text-base sm:text-lg md:text-xl font-bold text-foreground truncate">{sampleQuiz.title}</h1>
              <div className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                {currentQuestionIndex + 1}/{sampleQuiz.questions.length}
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleExit} className="h-8 w-8 sm:h-9 sm:w-9 flex-shrink-0">
              <X className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="sr-only">Exit quiz</span>
            </Button>
          </header>
        )}

        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6">
          {quizState === "intro" && <QuizIntro quiz={sampleQuiz} onStart={handleStartQuiz} />}

          {quizState === "question" && (
            <QuizQuestion
              question={currentQuestion}
              currentQuestion={currentQuestionIndex}
              totalQuestions={sampleQuiz.questions.length}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={handleSelectAnswer}
              onNext={handleNext}
              onPrevious={handlePrevious}
              canGoNext={canGoNext}
              canGoPrevious={canGoPrevious}
            />
          )}
        </main>
      </div>
    </div>
  )
}
