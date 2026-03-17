export type Round = 1 | 2 | 3 | "result"

export interface Wert {
  id: string
  text: string
  isCustom: boolean
}

export interface WerteFinderState {
  round: Round
  selectedIds: Set<string>
  customValues: Wert[]
  survivingIds: Set<string>
}

export interface WerteFinderActions {
  toggleValue: (id: string) => void
  addCustomValue: (text: string) => void
  removeCustomValue: (id: string) => void
  eliminateValue: (id: string) => void
  advanceRound: () => void
  restart: () => void
}
