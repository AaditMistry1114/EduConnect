"use client"
import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSelector } from "@/components/language-selector"
import { currentUser } from "@/lib/sample-data"
import { useTranslation } from "@/hooks/use-translation"
import { useMobile } from "@/hooks/use-mobile"

interface HeaderProps {
  title: string
  showTitle?: boolean
}

export function Header({ title, showTitle = true }: HeaderProps) {
  const { changeLanguage } = useTranslation()
  const isMobile = useMobile()

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      {/* Search - hidden on mobile */}
      {!isMobile && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search..." className="w-48 lg:w-64 pl-9 bg-input border-border" />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" className="h-8 w-8 sm:h-9 sm:w-9">
          <Bell className="h-3 w-3 sm:h-4 sm:w-4" />
          <span className="sr-only">Notifications</span>
        </Button>

        <LanguageSelector onLanguageChange={changeLanguage} />

        <ThemeToggle />

        <Avatar className="h-7 w-7 sm:h-8 sm:w-8">
          <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
          <AvatarFallback className="bg-primary text-primary-foreground text-xs sm:text-sm">
            {currentUser.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  )
}
