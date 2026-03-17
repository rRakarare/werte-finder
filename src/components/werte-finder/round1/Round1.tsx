import { motion } from "framer-motion"
import { ValueCard } from "./ValueCard"
import { StickyBar } from "../StickyBar"
import type { Wert } from "@/types/werte-finder"

interface Round1Props {
  werte: Wert[]
  selectedIds: Set<string>
  onToggle: (id: string) => void
  onAdvance: () => void
}

export function Round1({ werte, selectedIds, onToggle, onAdvance }: Round1Props) {
  const count = selectedIds.size

  return (
    <div className="pb-24">
      <div className="max-w-3xl mx-auto px-4 pt-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight mb-1">Meine Werte entdecken</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Wähle die Werte aus, die dir wichtig sind. Du kannst deine Auswahl jederzeit ändern.
          </p>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-3"
        >
          {werte.map((wert) => (
            <ValueCard
              key={wert.id}
              wert={wert}
              selected={selectedIds.has(wert.id)}
              onToggle={onToggle}
            />
          ))}
        </motion.div>
      </div>

      <StickyBar
        countLabel={
          count === 0
            ? "Noch keine Werte gewählt"
            : count === 1
              ? "1 Wert ausgewählt"
              : `${count} Werte ausgewählt`
        }
        actionLabel="Weiter →"
        onAction={onAdvance}
        disabled={count === 0}
      />
    </div>
  )
}
