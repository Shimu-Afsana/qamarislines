import { BreakBulkContent } from "@/components/services/break-bulk-services/break-bulk-content"
import { BreakBulkHero } from "@/components/services/break-bulk-services/break-bulk-hero"
import { BreakBulkValues } from "@/components/services/break-bulk-services/break-bulk-values"

export default function BreakBulkPage() {
  return (
    <main className="min-h-screen bg-white">
      <BreakBulkHero />
      <BreakBulkValues />
       <BreakBulkContent />
    </main>
  )
}
