import { Check } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { Round } from "@/types/werte-finder"

const steps = [
  { label: "Auswählen", round: 1 },
  { label: "Ergänzen", round: 2 },
  { label: "Vertiefen", round: 3 },
]

function roundToIndex(round: Round): number {
  if (round === 1) return 0
  if (round === 2) return 1
  if (round === 3) return 2
  return 3
}

interface ProgressHeaderProps {
  round: Round
}

export function ProgressHeader({ round }: ProgressHeaderProps) {
  const activeIndex = roundToIndex(round)
  const progressValue = round === "result" ? 100 : (activeIndex / 3) * 100

  return (
    <div className="w-full px-4 pt-6 pb-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, i) => {
          const isCompleted = activeIndex > i
          const isActive = activeIndex === i
          return (
            <div key={step.round} className="flex flex-col items-center gap-1 flex-1">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300",
                  isCompleted &&
                    "bg-primary text-primary-foreground",
                  isActive &&
                    "bg-primary text-primary-foreground ring-4 ring-primary/20",
                  !isCompleted && !isActive &&
                    "bg-muted text-muted-foreground"
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span
                className={cn(
                  "text-xs font-medium transition-colors duration-300 text-center",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
      <Progress value={progressValue} className="h-1.5" />
    </div>
  )
}
