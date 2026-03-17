import { AnimatePresence, motion } from "framer-motion"
import type { ReactNode } from "react"
import type { Round } from "@/types/werte-finder"

interface RoundTransitionProps {
  round: Round
  children: ReactNode
}

export function RoundTransition({ round, children }: RoundTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={String(round)}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
