import { useEffect } from "react"
import { useWerteFinderState } from "@/hooks/use-werte-finder-state"
import { ProgressHeader } from "./ProgressHeader"
import { RoundTransition } from "./RoundTransition"
import { Round1 } from "./round1/Round1"
import { Round2 } from "./round2/Round2"
import { Round3 } from "./round3/Round3"
import { Result } from "./result/Result"
import { WERTE } from "@/data/werte"

export function WerteFinder() {
  const { state, actions } = useWerteFinderState()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [state.round])

  // Build list of selected Wert objects (in original order)
  const selectedWerte = WERTE.filter((w) => state.selectedIds.has(w.id))

  // Build surviving Wert objects (selected + custom, filtered to survivingIds)
  const allAvailable = [...WERTE, ...state.customValues]
  const survivingWerte = allAvailable.filter((w) => state.survivingIds.has(w.id))

  // Final werte for result view
  const finalWerte = allAvailable.filter((w) => state.survivingIds.has(w.id))

  const showProgress = state.round !== "result"

  return (
    <div className="min-h-screen bg-background">
      {showProgress && (
        <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
          <ProgressHeader round={state.round} />
        </div>
      )}

      <RoundTransition round={state.round}>
        {state.round === 1 && (
          <Round1
            werte={WERTE}
            selectedIds={state.selectedIds}
            onToggle={actions.toggleValue}
            onAdvance={actions.advanceRound}
          />
        )}
        {state.round === 2 && (
          <Round2
            selectedWerte={selectedWerte}
            customValues={state.customValues}
            onAddCustom={actions.addCustomValue}
            onRemoveCustom={actions.removeCustomValue}
            onAdvance={actions.advanceRound}
          />
        )}
        {state.round === 3 && (
          <Round3
            survivingWerte={survivingWerte}
            onEliminate={actions.eliminateValue}
            onAdvance={actions.advanceRound}
          />
        )}
        {state.round === "result" && (
          <Result werte={finalWerte} onRestart={actions.restart} />
        )}
      </RoundTransition>
    </div>
  )
}
