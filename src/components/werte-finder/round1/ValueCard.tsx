import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Wert } from "@/types/werte-finder"

interface ValueCardProps {
  wert: Wert
  selected: boolean
  onToggle: (id: string) => void
}

export function ValueCard({ wert, selected, onToggle }: ValueCardProps) {
  return (
    <motion.button
      layout
      whileTap={{ scale: 0.96 }}
      onClick={() => onToggle(wert.id)}
      className={cn(
        "relative w-full rounded-xl border p-4 text-left text-sm font-medium transition-all duration-200 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        selected
          ? "bg-primary text-primary-foreground border-primary shadow-md"
          : "bg-card text-card-foreground border-border hover:border-primary/50 hover:shadow-sm"
      )}
    >
      <span className="leading-snug pr-6">{wert.text}</span>
      <motion.span
        initial={false}
        animate={{ opacity: selected ? 1 : 0, scale: selected ? 1 : 0.5 }}
        transition={{ duration: 0.15 }}
        className="absolute top-3 right-3"
      >
        <Check className="w-4 h-4" />
      </motion.span>
    </motion.button>
  )
}
