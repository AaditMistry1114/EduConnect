"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ProgressCircle } from "@/components/progress-circle"
import { ConfettiCelebration } from "@/components/confetti-celebration"
import { CheckCircle, XCircle, Clock, Target, TrendingUp, BookOpen, RotateCcw, Share, Download } from "lucide-react"
import type { AISummary } from "@/lib/ai-summary"

interface QuizResultsProps {
  score: number
  totalQuestions: number
  timeSpent: number
  aiSummary: AISummary
  onRetry: () => void
  onBackToDashboard: () => void
}

export function QuizResults({
  score,
  totalQuestions,
  timeSpent,
  aiSummary,
  onRetry,
  onBackToDashboard,
}: QuizResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100)
  const showConfetti = percentage >= 70

  return (
    <>
      <ConfettiCelebration show={showConfetti} />

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Score Overview */}
        <Card className="text-center shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex justify-center mb-4">
              {percentage >= 70 ? (
                <CheckCircle className="h-16 w-16 text-secondary" />
              ) : (
                <XCircle className="h-16 w-16 text-destructive" />
              )}
            </div>
            <CardTitle className="text-3xl font-bold">Quiz Complete!</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Score Circle */}
            <div className="flex justify-center">
              <ProgressCircle progress={percentage} size={160} strokeWidth={12} className="text-primary">
                <div className="text-center">
                  <div className="text-3xl font-bold text-foreground">
                    {score}/{totalQuestions}
                  </div>
                  <div className="text-lg font-medium text-muted-foreground">{percentage}%</div>
                </div>
              </ProgressCircle>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                <Target className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm font-medium">Accuracy</p>
                  <p className="text-lg font-bold">{percentage}%</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                <Clock className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm font-medium">Time Spent</p>
                  <p className="text-lg font-bold">{timeSpent} min</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm font-medium">Performance</p>
                  <Badge
                    variant="secondary"
                    className={
                      percentage >= 80
                        ? "bg-secondary text-secondary-foreground"
                        : percentage >= 60
                          ? "bg-accent text-accent-foreground"
                          : "bg-destructive text-destructive-foreground"
                    }
                  >
                    {percentage >= 80 ? "Excellent" : percentage >= 60 ? "Good" : "Needs Work"}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              AI Performance Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Overall Performance */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-foreground font-medium">{aiSummary.overallPerformance}</p>
            </div>

            {/* Category Performance */}
            {aiSummary.categoryPerformance.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Performance by Topic</h4>
                <div className="space-y-3">
                  {aiSummary.categoryPerformance.map((category) => (
                    <div key={category.category} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{category.category}</span>
                        <span className="text-sm text-muted-foreground">
                          {category.correct}/{category.total} ({category.percentage}%)
                        </span>
                      </div>
                      <Progress value={category.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Strengths and Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aiSummary.strengths.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-secondary flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Strengths
                  </h4>
                  <ul className="space-y-2">
                    {aiSummary.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-secondary">•</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {aiSummary.improvements.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-accent flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Areas for Improvement
                  </h4>
                  <ul className="space-y-2">
                    {aiSummary.improvements.map((improvement, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent">•</span>
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Recommendations */}
            {aiSummary.recommendations.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Recommended Next Steps</h4>
                <div className="grid gap-3">
                  {aiSummary.recommendations.map((recommendation, index) => (
                    <div key={index} className="p-3 rounded-xl bg-muted/50 border border-border">
                      <p className="text-sm text-foreground">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={onRetry} variant="outline" className="flex items-center gap-2 bg-transparent">
            <RotateCcw className="h-4 w-4" />
            Retry Quiz
          </Button>

          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Share className="h-4 w-4" />
            Share Results
          </Button>

          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Download Report
          </Button>

          <Button onClick={onBackToDashboard} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Back to Dashboard
          </Button>
        </div>
      </div>
    </>
  )
}
