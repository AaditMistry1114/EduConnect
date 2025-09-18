"use client"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, X } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"

interface SearchFilterProps {
  onSearch: (query: string) => void
  onFilterSubject: (subject: string | null) => void
  onFilterType: (type: string | null) => void
  onSort: (sort: string) => void
  activeFilters: {
    subject: string | null
    type: string | null
    sort: string
  }
}

const subjects = ["Mathematics", "Science", "History", "Languages"]
const types = ["pdf", "video", "article"]

export function SearchFilter({ onSearch, onFilterSubject, onFilterType, onSort, activeFilters }: SearchFilterProps) {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const sortOptions = [
    { value: "newest", label: t.newestFirst },
    { value: "oldest", label: t.oldestFirst },
    { value: "title", label: t.titleAZ },
    { value: "author", label: t.authorAZ },
  ]

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    onSearch(value)
  }

  const clearFilters = () => {
    onFilterSubject(null)
    onFilterType(null)
    onSort("newest")
  }

  const hasActiveFilters = activeFilters.subject || activeFilters.type || activeFilters.sort !== "newest"

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t.searchMaterials}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          {t.filters}
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs">
              !
            </Badge>
          )}
        </Button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="p-4 border border-border rounded-2xl bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{t.filters}</h3>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                {t.clearAll}
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Subject Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.subject}</label>
              <Select
                value={activeFilters.subject || "all"}
                onValueChange={(value) => onFilterSubject(value === "all" ? null : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t.allSubjects} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.allSubjects}</SelectItem>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Type Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.type}</label>
              <Select
                value={activeFilters.type || "all"}
                onValueChange={(value) => onFilterType(value === "all" ? null : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t.allTypes} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.allTypes}</SelectItem>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort */}
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.sortBy}</label>
              <Select value={activeFilters.sort} onValueChange={onSort}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2">
              {activeFilters.subject && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {t.subject}: {activeFilters.subject}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => onFilterSubject(null)} />
                </Badge>
              )}
              {activeFilters.type && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {t.type}: {activeFilters.type}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => onFilterType(null)} />
                </Badge>
              )}
              {activeFilters.sort !== "newest" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {t.sort}: {sortOptions.find((opt) => opt.value === activeFilters.sort)?.label}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => onSort("newest")} />
                </Badge>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
