import { useState } from "react"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface CustomValueInputProps {
  onAdd: (text: string) => void
}

export function CustomValueInput({ onAdd }: CustomValueInputProps) {
  const [value, setValue] = useState("")

  function handleSubmit() {
    if (!value.trim()) return
    onAdd(value.trim())
    setValue("")
  }

  return (
    <div className="flex gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()
            handleSubmit()
          }
        }}
        placeholder="Eigenen Wert eingeben…"
        className="flex-1"
      />
      <Button
        onClick={handleSubmit}
        disabled={!value.trim()}
        variant="default"
        size="default"
        aria-label="Wert hinzufügen"
      >
        <Plus className="w-4 h-4 mr-1" />
        Hinzufügen
      </Button>
    </div>
  )
}
