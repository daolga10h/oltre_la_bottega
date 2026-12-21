"use client"

import { useEffect, useState } from "react"
import { getFunnelSteps } from "@/actions/funnel"
import type { FunnelStep } from "@/actions/funnel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import FunnelCard from "./FunnelCard"
import { AlertCircle, Loader2 } from "lucide-react"

export default function FunnelPreventivi() {
  const [steps, setSteps] = useState<FunnelStep[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSteps = async () => {
      try {
        setLoading(true)
        const data = await getFunnelSteps({
          status: undefined, // mostra tutti eccetto convertiti
        })
        setSteps(data.filter(s => s.status !== "convertito_ordine"))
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
      <Card>
        <CardContent className="pt-6 text-center py-12">
          <p className="text-gray-500">Nessun preventivo in sospeso</p>
        </CardContent>
      </Card>
    )
  }

  // Raggruppa per status
  const grouped = {
    in_attesa: steps.filter(s => s.status === "in_attesa"),
    si_subito: steps.filter(s => s.status === "si_subito"),
    si_dopo: steps.filter(s => s.status === "si_dopo"),
    non_accettato: steps.filter(s => s.status === "non_accettato"),
  }

  return (
    <div className="space-y-6">
      {/* In attesa */}
      {grouped.in_attesa.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">In attesa di risposta</h3>
            <Badge variant="secondary">{grouped.in_attesa.length}</Badge>
          </div>
          <div className="grid gap-3">
            {grouped.in_attesa.map(step => (
              <FunnelCard key={step.id} step={step} />
            ))}
          </div>
        </div>
      )}

      {/* Sì subito */}
      {grouped.si_subito.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">Accettati (subito)</h3>
            <Badge className="bg-green-100 text-green-800">{grouped.si_subito.length}</Badge>
          </div>
          <div className="grid gap-3">
            {grouped.si_subito.map(step => (
              <FunnelCard key={step.id} step={step} />
            ))}
          </div>
        </div>
      )}

      {/* Sì dopo */}
      {grouped.si_dopo.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">Accettati (dopo richiamata)</h3>
            <Badge className="bg-blue-100 text-blue-800">{grouped.si_dopo.length}</Badge>
          </div>
          <div className="grid gap-3">
            {grouped.si_dopo.map(step => (
              <FunnelCard key={step.id} step={step} />
            ))}
          </div>
        </div>
      )}

      {/* Non accettato */}
      {grouped.non_accettato.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">Non accettato</h3>
            <Badge variant="outline">{grouped.non_accettato.length}</Badge>
          </div>
          <div className="grid gap-3">
            {grouped.non_accettato.map(step => (
              <FunnelCard key={step.id} step={step} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
