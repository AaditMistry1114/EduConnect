"use client"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { ProgressCircle } from "@/components/progress-circle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, GraduationCap, Target, TrendingUp, Calendar, Menu } from "lucide-react"
import { currentUser, courses, upcomingQuizzes, recentAssignments } from "@/lib/sample-data"
import { useTranslation } from "@/hooks/use-translation"
import { useMobile } from "@/hooks/use-mobile"
import { useState } from "react"
import Link from "next/link"

export default function Dashboard() {
  const { t } = useTranslation()
  const isMobile = useMobile()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const totalCourses = courses.length
  const averageProgress = Math.round(courses.reduce((acc, course) => acc + course.progress, 0) / courses.length)
  const completedAssignments = recentAssignments.filter((assignment) => assignment.status === "completed").length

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

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6">
          <div className="flex items-center gap-4">
            {isMobile && (
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="h-9 w-9 md:hidden">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            )}
            <h1 className="text-xl font-bold text-foreground">{t.dashboard}</h1>
          </div>
          <Header title="" showTitle={false} />
        </header>

        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-4 md:space-y-6">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              {t.welcome}, {currentUser.name}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">{t.welcomeMessage}</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <StatCard
              title={t.coursesCompleted}
              value={totalCourses}
              description="Active learning paths"
              icon={<BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />}
            />
            <StatCard
              title={t.averageScore}
              value={`${averageProgress}%`}
              description="Across all courses"
              icon={<TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />}
            />
            <StatCard
              title="Assignments Completed"
              value={completedAssignments}
              description="This month"
              icon={<Target className="h-4 w-4 sm:h-5 sm:w-5" />}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
            {/* Progress Overview */}
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                  {t.progressOverview}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-[#2563EB] text-white hover:bg-[#2563EB]/90 text-xs sm:text-sm"
                  >
                    {t.mathematics}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-[#10B981] text-white hover:bg-[#10B981]/90 text-xs sm:text-sm"
                  >
                    {t.science}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-[#F59E0B] text-white hover:bg-[#F59E0B]/90 text-xs sm:text-sm"
                  >
                    {t.history}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-[#14B8A6] text-white hover:bg-[#14B8A6]/90 text-xs sm:text-sm"
                  >
                    {t.languages}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
                  {courses.slice(0, 4).map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center justify-between p-3 sm:p-4 rounded-2xl border border-border bg-card"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <h4 className="font-medium text-card-foreground text-sm sm:text-base truncate">
                          {course.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {course.completedLessons}/{course.totalLessons} lessons
                        </p>
                      </div>
                      <div className="ml-3">
                        <ProgressCircle progress={course.progress} size={isMobile ? 50 : 60} strokeWidth={4}>
                          <span className="text-xs sm:text-sm font-medium">{course.progress}%</span>
                        </ProgressCircle>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Quiz & Recent Assignments */}
            <div className="space-y-4 md:space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                    {t.upcomingQuizzes}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingQuizzes.slice(0, 1).map((quiz) => (
                    <div key={quiz.id} className="space-y-3">
                      <div>
                        <h4 className="font-medium text-card-foreground text-sm sm:text-base">{quiz.title}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">{quiz.subject}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{new Date(quiz.date).toLocaleDateString()}</span>
                      </div>
                      <Badge variant="outline" className="capitalize text-xs">
                        {t[quiz.difficulty] || quiz.difficulty}
                      </Badge>
                      <Link href="/quiz">
                        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
                          {t.takeQuiz}
                        </Button>
                      </Link>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Assignments */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg">{t.recentAssignments}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentAssignments.slice(0, 3).map((assignment) => (
                      <div
                        key={assignment.id}
                        className="flex items-center justify-between p-3 rounded-xl border border-border"
                      >
                        <div className="space-y-1 flex-1 min-w-0">
                          <h5 className="text-xs sm:text-sm font-medium truncate">{assignment.title}</h5>
                          <p className="text-xs text-muted-foreground">{assignment.subject}</p>
                        </div>
                        <div className="text-right ml-2">
                          {assignment.status === "completed" && assignment.score && (
                            <p className="text-xs sm:text-sm font-medium text-secondary">{assignment.score}%</p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {new Date(assignment.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
