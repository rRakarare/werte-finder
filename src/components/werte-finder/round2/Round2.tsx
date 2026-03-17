import { AnimatePresence } from "framer-motion"
import { CustomValueInput } from "./CustomValueInput"
import { CustomValueChip } from "./CustomValueChip"
import { StickyBar } from "../StickyBar"
import { Separator } from "@/components/ui/separator"
import type { Wert } from "@/types/werte-finder"

interface Round2Props {
  selectedWerte: Wert[]
  customValues: Wert[]
  onAddCustom: (text: string) => void
  onRemoveCustom: (id: string) => void
  onAdvance: () => void
}

export function Round2({
  selectedWerte,
  customValues,
  onAddCustom,
  onRemoveCustom,
  onAdvance,
}: Round2Props) {
  const totalCount = selectedWerte.length + customValues.length

  return (
    <div className="pb-24">
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Werte ergänzen</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Das sind deine ausgewählten Werte. Fehlt noch etwas? Füge eigene Werte hinzu.
          </p>
        </div>

        {/* Selected values list */}
        <div className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Deine ausgewählten Werte ({selectedWerte.length})
          </h2>
          <div className="space-y-2">
            {selectedWerte.map((wert) => (
              <div
                key={wert.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <span className="text-sm font-medium">{wert.text}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Add custom values */}
        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Eigene Werte hinzufügen
          </h2>
          <CustomValueInput onAdd={onAddCustom} />

          <AnimatePresence>
            {customValues.map((wert) => (
              <CustomValueChip
                key={wert.id}
                wert={wert}
                onRemove={onRemoveCustom}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <StickyBar
        countLabel={`${totalCount} ${totalCount === 1 ? "Wert" : "Werte"} insgesamt`}
        actionLabel="Weiter →"
        onAction={onAdvance}
      />
    </div>
  )
}
