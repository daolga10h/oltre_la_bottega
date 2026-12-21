"use client"

import { useEffect, useState } from "react"
import { getFunnelSteps } from "@/actions/funnel"
import type { FunnelStep } from "@/actions/funnel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import FunnelCard from "./FunnelCard"
import { AlertCircle, Loader2, Phone } from "lucide-react"
import { formatDate } from "@/lib/utils"

export default function FunnelFollowUp() {
  const [steps, setSteps] = useState<FunnelStep[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSteps = async () => {
      try {
        setLoading(true)
        const data = await getFunnelSteps()
        // Filtra: in_attesa + data_richiamata_prevista <= oggi
        const today = new Date().toISOString().split("T")[0]
        setSteps(
          data.filter(
            s =>
              s.status === "in_attesa" &&
              s.data_richiamata_prevista &&
              s.data_richiamata_prevista <= today &&
              !s.richiamato
          )
        )
      } catch (err) {
        setError(err instanceof Error ? err.message : "Errore nel caricamento")
      } finally {
        setLoading(false)
      }
    }

    fetchSteps()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <span className="text-red-700">{error}</span>
        </CardContent>
      </Card>
    )
  }

  if (steps.length === 0) {
    return (
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-6 text-center py-12">
          <p className="text-green-700">✓ Nessuno da richiamare oggi</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-900 flex items-center gap-2">
            <Phone className="w-5 h-5" />
            {steps.length} cliente{steps.length !== 1 ? "i" : ""} da richiamare
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid gap-3">
        {steps.map(step => (
          <FunnelCard key={step.id} step={step} />
        ))}
      </div>
    </div>
  )
}
