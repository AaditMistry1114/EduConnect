import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Play, BookOpen, Calendar, User } from "lucide-react"
import type { StudyMaterial } from "@/lib/sample-data"

interface MaterialCardProps {
  material: StudyMaterial
}

const typeIcons = {
  pdf: FileText,
  video: Play,
  article: BookOpen,
}

const subjectColors = {
  Mathematics: "#2563EB",
  Science: "#10B981",
  History: "#F59E0B",
  Languages: "#14B8A6",
}

export function MaterialCard({ material }: MaterialCardProps) {
  const Icon = typeIcons[material.type]
  const subjectColor = subjectColors[material.subject as keyof typeof subjectColors] || "#6B7280"

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${subjectColor}20`, color: subjectColor }}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                {material.title}
              </h3>
              <Badge
                variant="secondary"
                className="text-white hover:opacity-90"
                style={{ backgroundColor: subjectColor }}
              >
                {material.subject}
              </Badge>
            </div>
          </div>
          {material.duration && (
            <Badge variant="outline" className="text-xs">
              {material.duration}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{material.description}</p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{material.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(material.uploadDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <Button className="w-full bg-transparent" variant="outline">
          View Material
        </Button>
      </CardContent>
    </Card>
  )
}
