import { useReducer, useEffect } from "react"
import type { WerteFinderState, WerteFinderActions, Round, Wert } from "@/types/werte-finder"
import { WERTE } from "@/data/werte"

const STORAGE_KEY = "werte-finder-v1"

function defaultState(): WerteFinderState {
  return {
    round: 1,
    selectedIds: new Set(),
    customValues: [],
    survivingIds: new Set(),
  }
}

type SerializedState = {
  round: Round
  selectedIds: string[]
  customValues: Wert[]
  survivingIds: string[]
}

function loadState(): WerteFinderState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed: SerializedState = JSON.parse(raw)
    return {
      round: parsed.round,
      selectedIds: new Set(parsed.selectedIds),
      customValues: parsed.customValues ?? [],
      survivingIds: new Set(parsed.survivingIds),
    }
  } catch {
    return defaultState()
  }
}

function saveState(state: WerteFinderState) {
  const serialized: SerializedState = {
    round: state.round,
    selectedIds: [...state.selectedIds],
    customValues: state.customValues,
    survivingIds: [...state.survivingIds],
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized))
}

type Action =
  | { type: "TOGGLE_VALUE"; id: string }
  | { type: "ADD_CUSTOM"; value: Wert }
  | { type: "REMOVE_CUSTOM"; id: string }
  | { type: "ELIMINATE_VALUE"; id: string }
  | { type: "ADVANCE_ROUND" }
  | { type: "RESTART" }

function toId(text: string): string {
  return (
    "custom-" +
    text
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") +
    "-" +
    Date.now()
  )
}

function reducer(state: WerteFinderState, action: Action): WerteFinderState {
  switch (action.type) {
    case "TOGGLE_VALUE": {
      const next = new Set(state.selectedIds)
      if (next.has(action.id)) {
        next.delete(action.id)
      } else {
        next.add(action.id)
      }
      return { ...state, selectedIds: next }
    }
    case "ADD_CUSTOM": {
      return { ...state, customValues: [...state.customValues, action.value] }
    }
    case "REMOVE_CUSTOM": {
      return {
        ...state,
        customValues: state.customValues.filter((v) => v.id !== action.id),
      }
    }
    case "ELIMINATE_VALUE": {
      const next = new Set(state.survivingIds)
      next.delete(action.id)
      return { ...state, survivingIds: next }
    }
    case "ADVANCE_ROUND": {
      if (state.round === 1) {
        return { ...state, round: 2 }
      }
      if (state.round === 2) {
        // Build survivingIds from selectedIds + customValues
        const surviving = new Set(state.selectedIds)
        for (const cv of state.customValues) {
          surviving.add(cv.id)
        }
        return { ...state, round: 3, survivingIds: surviving }
      }
      if (state.round === 3) {
        return { ...state, round: "result" }
      }
      return state
    }
    case "RESTART": {
      return defaultState()
    }
    default:
      return state
  }
}

export function useWerteFinderState(): {
  state: WerteFinderState
  actions: WerteFinderActions
  allWerte: Wert[]
} {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const actions: WerteFinderActions = {
    toggleValue: (id) => dispatch({ type: "TOGGLE_VALUE", id }),
    addCustomValue: (text) => {
      const trimmed = text.trim()
      if (!trimmed) return
      // Deduplicate against existing WERTE and customValues
      const existsInWerte = WERTE.some(
        (w) => w.text.toLowerCase() === trimmed.toLowerCase()
      )
      const existsInCustom = state.customValues.some(
        (cv) => cv.text.toLowerCase() === trimmed.toLowerCase()
      )
      if (existsInWerte || existsInCustom) return
      dispatch({
        type: "ADD_CUSTOM",
        value: { id: toId(trimmed), text: trimmed, isCustom: true },
      })
    },
    removeCustomValue: (id) => dispatch({ type: "REMOVE_CUSTOM", id }),
    eliminateValue: (id) => dispatch({ type: "ELIMINATE_VALUE", id }),
    advanceRound: () => dispatch({ type: "ADVANCE_ROUND" }),
    restart: () => dispatch({ type: "RESTART" }),
  }

  return { state, actions, allWerte: WERTE }
}
