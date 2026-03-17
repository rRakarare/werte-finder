import { motion } from "framer-motion"
import { Heart, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PdfExport } from "./PdfExport"
import type { Wert } from "@/types/werte-finder"

interface ResultProps {
  werte: Wert[]
  onRestart: () => void
}

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export function Result({ werte, onRestart }: ResultProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 pt-4 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2 pt-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
          >
            <Heart className="w-8 h-8 text-primary fill-primary/30" />
          </motion.div>
          <h1 className="text-2xl font-bold tracking-tight">Herzlichen Glückwunsch!</h1>
          <p className="text-muted-foreground text-sm">
            Das sind deine{" "}
            <strong>{werte.length} Kern-{werte.length === 1 ? "Wert" : "Werte"}</strong>
          </p>
        </div>

        <Separator />

        {/* Values list */}
        <motion.ol
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-3"
        >
          {werte.map((wert, index) => (
            <motion.li key={wert.id} variants={item}>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 shadow-sm">
                <span className="text-lg font-bold text-primary/60 w-6 text-center shrink-0">
                  {index + 1}
                </span>
                <span className="text-sm font-medium flex-1 leading-snug">{wert.text}</span>
                {wert.isCustom && (
                  <Badge variant="secondary" className="text-xs shrink-0">
                    Eigener
                  </Badge>
                )}
              </div>
            </motion.li>
          ))}
        </motion.ol>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <PdfExport werte={werte} />
          <Button
            variant="outline"
            size="lg"
            onClick={onRestart}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Neu starten
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
