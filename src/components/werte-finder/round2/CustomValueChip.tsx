import { motion } from "framer-motion"
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Wert } from "@/types/werte-finder"

interface CustomValueChipProps {
  wert: Wert
  onRemove: (id: string) => void
}

export function CustomValueChip({ wert, onRemove }: CustomValueChipProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3"
    >
      <Badge variant="default" className="text-xs shrink-0">
        Neu
      </Badge>
      <span className="text-sm font-medium flex-1">{wert.text}</span>
      <button
        onClick={() => onRemove(wert.id)}
        className="text-muted-foreground hover:text-destructive transition-colors p-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`${wert.text} entfernen`}
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
