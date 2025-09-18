"use client"
import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { MaterialCard } from "@/components/material-card"
import { SearchFilter } from "@/components/search-filter"
import { studyMaterials } from "@/lib/sample-data"
import { Search } from "@/components/icons/search"
import { useTranslation } from "@/hooks/use-translation"

export default function StudyMaterials() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState("")
  const [subjectFilter, setSubjectFilter] = useState<string | null>(null)
  const [typeFilter, setTypeFilter] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState("newest")

  const filteredAndSortedMaterials = useMemo(() => {
    let filtered = studyMaterials

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (material) =>
          material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          material.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          material.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          material.subject.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply subject filter
    if (subjectFilter) {
      filtered = filtered.filter((material) => material.subject === subjectFilter)
    }

    // Apply type filter
    if (typeFilter) {
      filtered = filtered.filter((material) => material.type === typeFilter)
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.uploadDate).getTime() - new Date(b.uploadDate).getTime()
        case "title":
          return a.title.localeCompare(b.title)
        case "author":
          return a.author.localeCompare(b.author)
        case "newest":
        default:
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
      }
    })

    return sorted
  }, [searchQuery, subjectFilter, typeFilter, sortBy])

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden md:block w-64 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={t.studyMaterials} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {/* Search and Filters */}
          <SearchFilter
            onSearch={setSearchQuery}
            onFilterSubject={setSubjectFilter}
            onFilterType={setTypeFilter}
            onSort={setSortBy}
            activeFilters={{
              subject: subjectFilter,
              type: typeFilter,
              sort: sortBy,
            }}
          />

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              {filteredAndSortedMaterials.length} material{filteredAndSortedMaterials.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* Materials Grid */}
          {filteredAndSortedMaterials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedMaterials.map((material) => (
                <MaterialCard key={material.id} material={material} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No materials found</h3>
              <p className="text-muted-foreground max-w-md">{t.noMaterialsFound}</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
