import { createFileRoute } from "@tanstack/react-router"
import { WerteFinder } from "@/components/werte-finder/WerteFinder"

export const Route = createFileRoute("/")({ component: WerteFinder })
