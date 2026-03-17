import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Wert } from "@/types/werte-finder"

interface PdfExportProps {
  werte: Wert[]
}

export function PdfExport({ werte }: PdfExportProps) {
  async function handleExport() {
    const { jsPDF } = await import("jspdf")
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })

    const pageWidth = doc.internal.pageSize.getWidth()
    const margin = 20
    const contentWidth = pageWidth - margin * 2

    // Title
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.text("Meine persönlichen Werte", margin, 30)

    // Date
    const date = new Date().toLocaleDateString("de-DE", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(120, 120, 120)
    doc.text(date, margin, 40)

    // Separator line
    doc.setTextColor(0, 0, 0)
    doc.setDrawColor(200, 200, 200)
    doc.setLineWidth(0.5)
    doc.line(margin, 46, pageWidth - margin, 46)

    // Subtitle
    doc.setFontSize(13)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(60, 60, 60)
    doc.text(
      `${werte.length} Kern-${werte.length === 1 ? "Wert" : "Werte"}`,
      margin,
      56
    )

    // Values list
    let y = 68
    doc.setFont("helvetica", "normal")
    doc.setTextColor(0, 0, 0)

    werte.forEach((wert, index) => {
      if (y > 260) {
        doc.addPage()
        y = 20
      }

      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.setTextColor(40, 40, 40)
      doc.text(`${index + 1}.`, margin, y)

      doc.setFont("helvetica", "normal")
      doc.setTextColor(20, 20, 20)
      const lines = doc.splitTextToSize(wert.text, contentWidth - 10) as string[]
      doc.text(lines, margin + 8, y)

      if (wert.isCustom) {
        const mainLineWidth = doc.getTextWidth(lines[0])
        doc.setFontSize(9)
        doc.setFont("helvetica", "italic")
        doc.setTextColor(130, 130, 130)
        doc.text("(eigener Wert)", margin + 8 + mainLineWidth + 3, y)
      }

      y += lines.length * 7 + 4
    })

    // Footer
    const footerY = doc.internal.pageSize.getHeight() - 12
    doc.setFontSize(9)
    doc.setFont("helvetica", "italic")
    doc.setTextColor(160, 160, 160)
    doc.text("Erstellt mit Werte-Finder", margin, footerY)
    doc.text(date, pageWidth - margin, footerY, { align: "right" })

    doc.save("meine-werte.pdf")
  }

  return (
    <Button onClick={handleExport} size="lg" className="gap-2">
      <Download className="w-4 h-4" />
      Als PDF exportieren
    </Button>
  )
}
