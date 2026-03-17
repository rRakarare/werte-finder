import { AnimatePresence } from "framer-motion"
import { EliminationCard } from "./EliminationCard"
import { StickyBar } from "../StickyBar"
import { cn } from "@/lib/utils"
import type { Wert } from "@/types/werte-finder"

interface Round3Props {
  survivingWerte: Wert[]
  onEliminate: (id: string) => void
  onAdvance: () => void
}

export function Round3({ survivingWerte, onEliminate, onAdvance }: Round3Props) {
  const count = survivingWerte.length
  const tooMany = count > 10
  const remaining = count - 10

  return (
    <div className="pb-24">
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Tiefenprüfung</h1>
          <p className="text-muted-foreground text-sm">
            Lies jeden Wert sorgfältig durch und beantworte die folgende Frage.
          </p>
        </div>

        {/* The deep question */}
        <blockquote className="rounded-xl border-l-4 border-primary bg-primary/5 px-5 py-4">
          <p className="text-sm leading-relaxed italic text-foreground">
            „Stell dir vor, du lebst diesen Wert vollständig – aber niemand bemerkt es jemals.
            Kein Lob, keine Anerkennung, keine Reaktion von außen.{" "}
            <strong className="not-italic">Wäre er dir trotzdem wichtig?"</strong>
          </p>
          <p className="text-xs text-muted-foreground mt-2 not-italic">
            Wenn nicht, entferne ihn mit dem ✕.
          </p>
        </blockquote>

        {/* Count indicator */}
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-semibold transition-colors",
              tooMany ? "text-destructive" : "text-foreground"
            )}
          >
            {count} {count === 1 ? "Wert" : "Werte"} übrig
          </span>
          {tooMany && (
            <span className="text-xs text-destructive">
              — bitte noch {remaining} {remaining === 1 ? "entfernen" : "entfernen"}
            </span>
          )}
          {!tooMany && (
            <span className="text-xs text-muted-foreground">
              {count <= 10 ? "✓ Bereit zum Abschließen" : ""}
            </span>
          )}
        </div>

        {/* Values list */}
        <div className="space-y-2">
          <AnimatePresence>
            {survivingWerte.map((wert) => (
              <EliminationCard
                key={wert.id}
                wert={wert}
                onEliminate={onEliminate}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <StickyBar
        countLabel={
          tooMany
            ? `${count} Werte – zu viele!`
            : `${count} ${count === 1 ? "Wert" : "Werte"} ausgewählt`
        }
        actionLabel="Abschließen ✓"
        onAction={onAdvance}
        disabled={tooMany}
        warning={
          tooMany
            ? `Bitte noch ${remaining} ${remaining === 1 ? "Wert" : "Werte"} entfernen`
            : undefined
        }
        countDanger={tooMany}
      />
    </div>
  )
}
