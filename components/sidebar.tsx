"use client"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { BookOpen, GraduationCap, Home, Library, Menu, Settings, User, X } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

interface SidebarProps {
  className?: string
  onClose?: () => void
}

export function Sidebar({ className, onClose }: SidebarProps) {
  const { t } = useTranslation()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: t.dashboard, href: "/", icon: Home },
    { name: t.studyMaterials, href: "/materials", icon: Library },
    { name: t.quizzes, href: "/quiz", icon: GraduationCap },
    { name: t.profile, href: "/profile", icon: User },
    { name: t.settings, href: "/settings", icon: Settings },
  ]

  const handleNavClick = () => {
    if (onClose) {
      onClose()
    }
  }

  return (
    <div className={cn("flex h-full flex-col bg-sidebar border-r border-sidebar-border", className)}>
      {/* Logo and collapse button */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-sidebar-primary" />
          {!isCollapsed && <span className="text-lg sm:text-xl font-bold text-sidebar-foreground">Edu-connect</span>}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose ? onClose : () => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {onClose ? <X className="h-4 w-4" /> : isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href} onClick={handleNavClick}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-10 sm:h-11",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    isCollapsed && "px-2",
                  )}
                >
                  <item.icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                  {!isCollapsed && <span className="font-medium text-sm sm:text-base">{item.name}</span>}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>
    </div>
  )
}

// Mobile sidebar - keeping for backward compatibility but not used in new implementation
export function MobileSidebar() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: t.dashboard, href: "/", icon: Home },
    { name: t.studyMaterials, href: "/materials", icon: Library },
    { name: t.quizzes, href: "/quiz", icon: GraduationCap },
    { name: t.profile, href: "/profile", icon: User },
    { name: t.settings, href: "/settings", icon: Settings },
  ]

  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)} className="md:hidden">
        <Menu className="h-5 w-5" />
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border">
            <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
              <div className="flex items-center gap-2">
                <BookOpen className="h-8 w-8 text-sidebar-primary" />
                <span className="text-xl font-bold text-sidebar-foreground">Edu-connect</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <ScrollArea className="flex-1 px-3 py-4">
              <nav className="space-y-2">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)}>
                      <Button
                        variant={isActive ? "default" : "ghost"}
                        className={cn(
                          "w-full justify-start gap-3 h-11",
                          isActive
                            ? "bg-sidebar-primary text-sidebar-primary-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent",
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        <span className="font-medium">{item.name}</span>
                      </Button>
                    </Link>
                  )
                })}
              </nav>
            </ScrollArea>
          </div>
        </div>
      )}
    </>
  )
}
