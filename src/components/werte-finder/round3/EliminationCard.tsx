import { motion } from "framer-motion"
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Wert } from "@/types/werte-finder"

interface EliminationCardProps {
  wert: Wert
  onEliminate: (id: string) => void
}

export function EliminationCard({ wert, onEliminate }: EliminationCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, y: -10 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5",
        "hover:border-border/80 transition-colors"
      )}
    >
      {wert.isCustom && (
        <Badge variant="secondary" className="text-xs shrink-0">
          Eigener
        </Badge>
      )}
      <span className="text-sm font-medium flex-1 leading-snug">{wert.text}</span>
      <button
        onClick={() => onEliminate(wert.id)}
        className={cn(
          "shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
          "text-muted-foreground hover:text-destructive hover:bg-destructive/10",
          "transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive"
        )}
        aria-label={`${wert.text} entfernen`}
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
