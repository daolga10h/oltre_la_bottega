"use client"

import { useEffect, useState } from "react"
import { getFunnelMetrics } from "@/actions/funnel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Loader2, TrendingUp } from "lucide-react"
import { formatEUR } from "@/lib/utils"

interface Metrics {
  totaleIngressi: number
  totaleRichieste: number
  totalePreventivi: number
  totaleSi: number
  totaleSubito: number
  passaggioRichiesta: number
  passaggioPreventivo: number
  passaggioSi: number
  tassoSubito: number
  valoreMedio: number
}

export default function FunnelAnalytics() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [period, setPeriod] = useState("month") // week, month, all

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        setLoading(true)
        let dataInizio: string | undefined
        const dataFine = new Date().toISOString().split("T")[0]

        if (period === "week") {
          const d = new Date()
          d.setDate(d.getDate() - 7)
          dataInizio = d.toISOString().split("T")[0]
        } else if (period === "month") {
          const d = new Date()
          d.setDate(d.getDate() - 30)
          dataInizio = d.toISOString().split("T")[0]
        }

        const data = await getFunnelMetrics(dataInizio, dataFine)
        setMetrics(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Errore nel caricamento")
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
  }, [period])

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

  if (!metrics) return null

  const getStatusClass = (percentage: number) => {
    if (percentage >= 70) return "text-green-600 bg-green-50"
    if (percentage >= 50) return "text-yellow-600 bg-yellow-50"
    return "text-red-600 bg-red-50"
  }

  return (
    <div className="space-y-6">
      {/* Period selector */}
      <div className="flex gap-2">
        {["week", "month", "all"].map(p => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              period === p
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {p === "week" ? "Ultima settimana" : p === "month" ? "Ultimo mese" : "Tutto"}
          </button>
        ))}
      </div>

      {/* Funnel visivo con i 5 passaggi */}
      <div className="space-y-3">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Le 5 tappe del funnel
        </h3>

        {/* Ingresso → Richiesta */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">1️⃣ Ingresso → Richiesta concreta</span>
                <span className={`text-lg font-bold px-3 py-1 rounded ${getStatusClass(metrics.passaggioRichiesta)}`}>
                  {metrics.passaggioRichiesta.toFixed(1)}%
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {metrics.totaleRichieste} su {metrics.totaleIngressi} clienti hanno spiegato cosa cercano
              </div>
              <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full transition-all"
                  style={{ width: `${Math.min(metrics.passaggioRichiesta, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Richiesta → Preventivo */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">2️⃣ Richiesta → Preventivo</span>
                <span className={`text-lg font-bold px-3 py-1 rounded ${getStatusClass(metrics.passaggioPreventivo)}`}>
                  {metrics.passaggioPreventivo.toFixed(1)}%
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {metrics.totalePreventivi} su {metrics.totaleRichieste} richieste hanno ricevuto un preventivo
              </div>
              <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-purple-500 h-full transition-all"
                  style={{ width: `${Math.min(metrics.passaggioPreventivo, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preventivo → Sì */}
        <Card className="border-2 border-orange-300">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold">3️⃣ Preventivo → Sì (il numero più importante)</span>
                <span className={`text-lg font-bold px-3 py-1 rounded ${getStatusClass(metrics.passaggioSi)}`}>
                  {metrics.passaggioSi.toFixed(1)}%
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {metrics.totaleSi} su {metrics.totalePreventivi} preventivi sono stati accettati
              </div>
              <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-green-500 h-full transition-all"
                  style={{ width: `${Math.min(metrics.passaggioSi, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sì subito vs Sì dopo */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">4️⃣ Sì subito o dopo richiamata</span>
                <span className={`text-lg font-bold px-3 py-1 rounded ${getStatusClass(metrics.tassoSubito)}`}>
                  {metrics.tassoSubito.toFixed(1)}% subito
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-green-50 p-2 rounded">
                  <div className="font-medium text-green-800">{metrics.totaleSubito} subito</div>
                  <div className="text-xs text-green-700">Sì immediato in negozio</div>
                </div>
                <div className="bg-blue-50 p-2 rounded">
                  <div className="font-medium text-blue-800">
                    {metrics.totaleSi - metrics.totaleSubito} dopo
                  </div>
                  <div className="text-xs text-blue-700">Sì dopo richiamata</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Valore medio */}
      <Card className="bg-gradient-to-r from-amber-50 to-amber-100 border-amber-300">
        <CardContent className="pt-6">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-sm font-medium text-amber-800">5️⃣ Valore medio del Sì</div>
              <div className="text-xs text-amber-700 mt-1">Importo medio per preventivo accettato</div>
            </div>
            <div className="text-3xl font-bold text-amber-900">{formatEUR(metrics.valoreMedio)}</div>
          </div>
        </CardContent>
      </Card>

      {/* Insight finali */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">📊 Insight</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <div className="font-semibold text-sm">Collo di bottiglia</div>
            <div className="text-sm text-gray-600">
              {metrics.passaggioRichiesta < 50
                ? "Solo il 50% di chi entra spiega cosa cerca. Prova a essere più incuriosito."
                : metrics.passaggioPreventivo < 60
                ? "La proposta non convince abbastanza. Rivedi come la presenti."
                : metrics.passaggioSi < 70
                ? "Il preventivo non chiude. Richiama i 'ci pensa' dopo 2-3 giorni."
                : "Tutto va bene! Mantieni il ritmo."}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
