"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, HelpCircle, Target } from "lucide-react"
import type { Quiz } from "@/lib/sample-data"

interface QuizIntroProps {
  quiz: Quiz
  onStart: () => void
}

const difficultyColors = {
  easy: "#10B981",
  medium: "#F59E0B",
  hard: "#EF4444",
}

export function QuizIntro({ quiz, onStart }: QuizIntroProps) {
  const difficultyColor = difficultyColors[quiz.difficulty]

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div
            className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${difficultyColor}20`, color: difficultyColor }}
          >
            <Target className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold">{quiz.title}</CardTitle>
            <Badge variant="secondary" className="text-white" style={{ backgroundColor: difficultyColor }}>
              {quiz.subject}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Quiz Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
              <HelpCircle className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Questions</p>
                <p className="text-lg font-bold">{quiz.totalQuestions}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Estimated Time</p>
                <p className="text-lg font-bold">{quiz.estimatedTime} min</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
              <Target className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Difficulty</p>
                <Badge
                  variant="outline"
                  className="capitalize font-bold"
                  style={{ borderColor: difficultyColor, color: difficultyColor }}
                >
                  {quiz.difficulty}
                </Badge>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="space-y-3 p-4 rounded-xl bg-card border border-border">
            <h3 className="font-semibold text-card-foreground">Instructions:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Read each question carefully before selecting your answer</li>
              <li>• You can navigate back and forth between questions</li>
              <li>• Use keyboard shortcuts: 1-4 for options, Enter for Next, Esc to exit</li>
              <li>• Your progress is automatically saved</li>
            </ul>
          </div>

          {/* Start Button */}
          <Button
            onClick={onStart}
            className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            START QUIZ
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
