import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface StickyBarProps {
  countLabel: string
  actionLabel: string
  onAction: () => void
  disabled?: boolean
  warning?: string
  countDanger?: boolean
}

export function StickyBar({
  countLabel,
  actionLabel,
  onAction,
  disabled = false,
  warning,
  countDanger = false,
}: StickyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/90 backdrop-blur-md">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <motion.span
            key={countLabel}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "text-sm font-medium transition-colors",
              countDanger ? "text-destructive" : "text-foreground"
            )}
          >
            {countLabel}
          </motion.span>
          <AnimatePresence>
            {warning && (
              <motion.span
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-xs text-destructive overflow-hidden"
              >
                {warning}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <Button onClick={onAction} disabled={disabled} size="lg" className="shrink-0">
          {actionLabel}
        </Button>
      </div>
    </div>
  )
}
