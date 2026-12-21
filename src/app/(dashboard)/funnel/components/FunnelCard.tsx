"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { FunnelStep } from "@/actions/funnel"
import { Phone, Mail, Calendar, Clock, Euro, User, AlertCircle } from "lucide-react"
import { formatEUR } from "@/lib/utils"

const statusLabels: Record<string, { label: string; color: string }> = {
  in_attesa: { label: "In attesa", color: "bg-yellow-100 text-yellow-800" },
  si_subito: { label: "Accettato (subito)", color: "bg-green-100 text-green-800" },
  si_dopo: { label: "Accettato (dopo)", color: "bg-blue-100 text-blue-800" },
  non_accettato: { label: "Non accettato", color: "bg-red-100 text-red-800" },
  convertito_ordine: { label: "Convertito in ordine", color: "bg-purple-100 text-purple-800" },
}

const motiveLabels: Record<string, string> = {
  prezzo: "Prezzo",
  ci_pensa: "Ci pensa",
  tempi: "Tempi di consegna",
  deve_chiedere: "Deve chiedere ad altri",
  oggetto_assente: "Non c'era l'oggetto giusto",
  altro: "Altro",
}

interface FunnelCardProps {
  step: FunnelStep
}

export default function FunnelCard({ step }: FunnelCardProps) {
  const daysAgo = step.data_ingresso
    ? Math.floor((Date.now() - new Date(step.data_ingresso).getTime()) / (1000 * 60 * 60 * 24))
    : 0

  const giorniRiflessione = step.data_si && step.data_ingresso
    ? Math.floor((new Date(step.data_si).getTime() - new Date(step.data_ingresso).getTime()) / (1000 * 60 * 60 * 24))
    : null

  const statusInfo = statusLabels[step.status] || { label: step.status, color: "bg-gray-100 text-gray-800" }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Header: Nome, Status */}
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-semibold text-lg">{step.cliente_nome}</h4>
              {step.cliente_telefono && (
                <a href={`tel:${step.cliente_telefono}`} className="text-xs text-blue-600 hover:underline">
                  {step.cliente_telefono}
                </a>
              )}
            </div>
            <Badge className={statusInfo.color}>{statusInfo.label}</Badge>
          </div>

          {/* Timeline: data ingresso → oggi */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>
              Ingresso il {new Date(step.data_ingresso).toLocaleDateString("it-IT")}
              {daysAgo > 0 && <span className="text-xs"> ({daysAgo}g fa)</span>}
            </span>
          </div>

          {/* Ora ingresso */}
          {step.ora_ingresso && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>Ore {step.ora_ingresso}</span>
            </div>
          )}

          {/* Canale */}
          {step.canale_ingresso && (
            <div className="text-xs">
              <Badge variant="outline">{step.canale_ingresso}</Badge>
              {step.nuovo_cliente && <Badge className="ml-2 bg-cyan-100 text-cyan-800">Nuovo</Badge>}
            </div>
          )}

          {/* Cosa cerca */}
          {step.cosa_cerca && (
            <div className="pt-2 pb-2 border-t border-b text-sm">
              <div className="font-medium text-gray-700">Cercava</div>
              <p className="text-gray-600">{step.cosa_cerca}</p>
            </div>
          )}

          {/* Budget */}
          {step.budget_dichiarato && (
            <div className="flex items-center gap-2 text-sm">
              <Euro className="w-4 h-4 text-gray-500" />
              <span>Budget dichiarato: {formatEUR(step.budget_dichiarato)}</span>
            </div>
          )}

          {/* Preventivo */}
          {step.preventivo_importo && (
            <div className="flex items-center justify-between bg-amber-50 p-3 rounded">
              <span className="text-sm font-medium">Preventivo proposto</span>
              <span className="text-lg font-bold text-amber-900">{formatEUR(step.preventivo_importo)}</span>
            </div>
          )}

          {/* Se non accettato */}
          {step.status === "non_accettato" && step.motivo_no && (
            <div className="flex items-start gap-2 bg-red-50 p-3 rounded">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
              <div className="text-sm">
                <div className="font-medium text-red-800">Motivo</div>
                <p className="text-red-700">{motiveLabels[step.motivo_no] || step.motivo_no}</p>
              </div>
            </div>
          )}

          {/* Se in attesa con data richiamata prevista */}
          {step.status === "in_attesa" && step.data_richiamata_prevista && (
            <div className="flex items-center gap-2 text-sm bg-blue-50 p-3 rounded">
              <Phone className="w-4 h-4 text-blue-600" />
              <span className="text-blue-800">
                Richiamare il {new Date(step.data_richiamata_prevista).toLocaleDateString("it-IT")}
              </span>
            </div>
          )}

          {/* Se richiamato */}
          {step.richiamato && step.data_richiamata && (
            <div className="text-xs text-gray-500">
              Richiamato il {new Date(step.data_richiamata).toLocaleDateString("it-IT")} alle{" "}
              {new Date(step.data_richiamata).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
            </div>
          )}

          {/* Giorni di riflessione */}
          {giorniRiflessione !== null && (
            <div className="text-xs text-gray-500">
              Accettato dopo {giorniRiflessione} giorni
            </div>
          )}

          {/* CTA */}
          <div className="flex gap-2 pt-2 border-t">
            {step.cliente_telefono ? (
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => window.open(`https://wa.me/${step.cliente_telefono!.replace(/\D/g, "")}`, "_blank")}
              >
                <Phone className="w-4 h-4 mr-1" />
                WhatsApp
              </Button>
            ) : null}
            {step.cliente_email && (
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => window.location.href = `mailto:${step.cliente_email}`}
              >
                <Mail className="w-4 h-4 mr-1" />
                Email
              </Button>
            )}
            {["si_subito", "si_dopo"].includes(step.status) && (
              <Button variant="default" size="sm" className="flex-1">
                Converti in ordine
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
