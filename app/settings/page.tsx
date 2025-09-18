"use client"
import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "next-themes"
import { Bell, Palette, Accessibility, Shield, HelpCircle } from "lucide-react"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState({
    quizReminders: true,
    assignmentDeadlines: true,
    progressUpdates: false,
    emailDigest: true,
  })
  const [accessibility, setAccessibility] = useState({
    reduceMotion: false,
    highContrast: false,
    largeText: false,
  })

  useEffect(() => {
    setMounted(true)
    // Load settings from localStorage
    const savedNotifications = localStorage.getItem("notifications")
    const savedAccessibility = localStorage.getItem("accessibility")

    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications))
    }
    if (savedAccessibility) {
      setAccessibility(JSON.parse(savedAccessibility))
    }
  }, [])

  const handleNotificationChange = (key: keyof typeof notifications, value: boolean) => {
    const newNotifications = { ...notifications, [key]: value }
    setNotifications(newNotifications)
    localStorage.setItem("notifications", JSON.stringify(newNotifications))
  }

  const handleAccessibilityChange = (key: keyof typeof accessibility, value: boolean) => {
    const newAccessibility = { ...accessibility, [key]: value }
    setAccessibility(newAccessibility)
    localStorage.setItem("accessibility", JSON.stringify(newAccessibility))

    // Apply accessibility settings
    if (key === "reduceMotion") {
      document.documentElement.style.setProperty("--motion-reduce", value ? "1" : "0")
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden md:block w-64 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Settings" />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Theme</Label>
                  <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
                </div>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Quiz Reminders</Label>
                  <p className="text-sm text-muted-foreground">Get notified about upcoming quizzes</p>
                </div>
                <Switch
                  checked={notifications.quizReminders}
                  onCheckedChange={(value) => handleNotificationChange("quizReminders", value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Assignment Deadlines</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts for assignment due dates</p>
                </div>
                <Switch
                  checked={notifications.assignmentDeadlines}
                  onCheckedChange={(value) => handleNotificationChange("assignmentDeadlines", value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Progress Updates</Label>
                  <p className="text-sm text-muted-foreground">Weekly progress summaries</p>
                </div>
                <Switch
                  checked={notifications.progressUpdates}
                  onCheckedChange={(value) => handleNotificationChange("progressUpdates", value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Digest</Label>
                  <p className="text-sm text-muted-foreground">Daily email with important updates</p>
                </div>
                <Switch
                  checked={notifications.emailDigest}
                  onCheckedChange={(value) => handleNotificationChange("emailDigest", value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Accessibility Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Accessibility className="h-5 w-5" />
                Accessibility
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Reduce Motion</Label>
                  <p className="text-sm text-muted-foreground">Minimize animations and transitions</p>
                </div>
                <Switch
                  checked={accessibility.reduceMotion}
                  onCheckedChange={(value) => handleAccessibilityChange("reduceMotion", value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>High Contrast</Label>
                  <p className="text-sm text-muted-foreground">Increase color contrast for better visibility</p>
                </div>
                <Switch
                  checked={accessibility.highContrast}
                  onCheckedChange={(value) => handleAccessibilityChange("highContrast", value)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Large Text</Label>
                  <p className="text-sm text-muted-foreground">Increase font size throughout the app</p>
                </div>
                <Switch
                  checked={accessibility.largeText}
                  onCheckedChange={(value) => handleAccessibilityChange("largeText", value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Download My Data
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-destructive hover:text-destructive bg-transparent"
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>

          {/* Help & Support */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Help & Support
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Help Center
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Contact Support
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Report a Bug
              </Button>
              <div className="pt-4 text-center text-sm text-muted-foreground">
                <p>Lovable Educational Platform v1.0.0</p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
