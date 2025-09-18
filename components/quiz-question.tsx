"use client"
import { useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Question } from "@/lib/sample-data"
import { cn } from "@/lib/utils"
import { useMobile } from "@/hooks/use-mobile"

interface QuizQuestionProps {
  question: Question
  currentQuestion: number
  totalQuestions: number
  selectedAnswer: number | null
  onSelectAnswer: (answerIndex: number) => void
  onNext: () => void
  onPrevious: () => void
  canGoNext: boolean
  canGoPrevious: boolean
}

export function QuizQuestion({
  question,
  currentQuestion,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious,
}: QuizQuestionProps) {
  const progress = ((currentQuestion + 1) / totalQuestions) * 100
  const isMobile = useMobile()

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Number keys 1-4 for options
      if (e.key >= "1" && e.key <= "4") {
        const optionIndex = Number.parseInt(e.key) - 1
        if (optionIndex < question.options.length) {
          onSelectAnswer(optionIndex)
        }
      }
      // Enter for next
      else if (e.key === "Enter" && canGoNext && selectedAnswer !== null) {
        onNext()
      }
      // Escape to exit (could be handled by parent)
      else if (e.key === "Escape") {
        // Handle exit logic
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [question.options.length, canGoNext, selectedAnswer, onSelectAnswer, onNext])

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Header */}
      <div className="mb-4 sm:mb-6 space-y-2 sm:space-y-3">
        <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
          <span>
            Question {currentQuestion + 1} of {totalQuestions}
          </span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-1.5 sm:h-2" />
      </div>

      <Card className="shadow-lg">
        <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-card-foreground leading-relaxed text-balance">
            {question.question}
          </h2>
        </CardHeader>

        <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
          {/* Answer Options */}
          <div className="grid gap-2 sm:gap-3">
            {question.options.map((option, index) => (
              <Button
                key={index}
                variant={selectedAnswer === index ? "default" : "outline"}
                className={cn(
                  "w-full h-auto p-3 sm:p-4 text-left justify-start text-wrap",
                  "hover:bg-primary/10 hover:border-primary transition-all duration-200",
                  selectedAnswer === index && "bg-primary text-primary-foreground hover:bg-primary/90",
                )}
                onClick={() => onSelectAnswer(index)}
              >
                <span className="flex items-start gap-2 sm:gap-3 w-full">
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-current flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-left leading-relaxed">{option}</span>
                </span>
              </Button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-3 sm:pt-4 gap-2">
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={!canGoPrevious}
              className="flex items-center gap-1 sm:gap-2 bg-transparent text-xs sm:text-sm px-3 sm:px-4"
              size={isMobile ? "sm" : "default"}
            >
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              {isMobile ? "Prev" : "Previous"}
            </Button>

            {!isMobile && (
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Use keys 1-4 to select, Enter to continue</p>
              </div>
            )}

            <Button
              onClick={onNext}
              disabled={!canGoNext || selectedAnswer === null}
              className="flex items-center gap-1 sm:gap-2 bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm px-3 sm:px-4"
              size={isMobile ? "sm" : "default"}
            >
              Next
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
