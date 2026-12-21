"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createFunnelStep } from "@/actions/funnel"
import type { CreateFunnelStepInput } from "@/actions/funnel"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { AlertCircle } from "lucide-react"

interface FunnelFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export default function FunnelFormDialog({ open, onOpenChange, onSuccess }: FunnelFormDialogProps) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    data_ingresso: new Date().toISOString().split("T")[0],
    ora_ingresso: new Date().toTimeString().split(" ")[0].substring(0, 5),
    canale_ingresso: "",
    nuovo_cliente: false,
    cosa_cerca: "",
    è_regalo: false,
    occasione: "",
    budget_dichiarato: "",
    proposta_descrizione: "",
    oggetto_proposto: "nostro_oggetto",
    minuti_consulenza: "",
    preventivo_importo: "",
    preventivo_data: new Date().toISOString().split("T")[0],
    preventivo_scritto: false,
    status: "in_attesa",
    motivo_no: "",
    data_richiamata_prevista: "",
    cliente_nome: "",
    cliente_telefono: "",
    cliente_email: "",
  })

  const handleInputChange = (field: string, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError(null)
  }

  const validateStep = () => {
    switch (step) {
      case 0:
        if (!form.cliente_nome.trim()) {
          setError("Inserisci il nome del cliente")
          return false
        }
        if (!form.canale_ingresso) {
          setError("Seleziona il canale di ingresso")
          return false
        }
        return true
      case 1:
        if (!form.cosa_cerca.trim()) {
          setError("Descrivi cosa cercava il cliente")
          return false
        }
        return true
      case 2:
        if (!form.proposta_descrizione.trim()) {
          setError("Descrivi la proposta")
          return false
        }
        return true
      case 3:
        if (!form.preventivo_importo) {
          setError("Inserisci l'importo del preventivo")
          return false
        }
        return true
      case 4:
        if (!["si_subito", "si_dopo", "non_accettato"].includes(form.status)) {
          setError("Seleziona la decisione del cliente")
          return false
        }
        return true
      default:
        return true
    }
  }

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    setStep(prev => Math.max(0, prev - 1))
  }

  const handleSubmit = async () => {
    if (!validateStep()) return

    try {
      setLoading(true)
      setError(null)

      const data: CreateFunnelStepInput = {
        data_ingresso: form.data_ingresso,
        ora_ingresso: form.ora_ingresso || null,
        canale_ingresso: form.canale_ingresso,
        nuovo_cliente: form.nuovo_cliente,
        cosa_cerca: form.cosa_cerca,
        occasione: form.è_regalo ? form.occasione || null : null,
        per_chi: null,
        budget_dichiarato: form.budget_dichiarato ? parseInt(form.budget_dichiarato) : null,
        proposta_descrizione: form.proposta_descrizione,
        oggetto_proposto: form.oggetto_proposto,
        minuti_consulenza: form.minuti_consulenza ? parseInt(form.minuti_consulenza) : null,
        preventivo_importo: form.preventivo_importo ? parseInt(form.preventivo_importo) : null,
        preventivo_data: form.preventivo_data,
        preventivo_scritto: form.preventivo_scritto,
        status: form.status,
        data_si:
          form.status !== "in_attesa" ? new Date().toISOString().split("T")[0] : null,
        giorni_riflessione: null,
        motivo_no: form.status === "non_accettato" ? form.motivo_no : null,
        data_richiamata_prevista:
          form.status === "si_dopo" ? form.data_richiamata_prevista : null,
        richiamato: false,
        data_richiamata: null,
        ordine_id: null,
        cliente_nome: form.cliente_nome,
        cliente_telefono: form.cliente_telefono || null,
        cliente_email: form.cliente_email || null,
      }

      await createFunnelStep(data)
      onSuccess()
      setStep(0)
      setForm({
        data_ingresso: new Date().toISOString().split("T")[0],
        ora_ingresso: new Date().toTimeString().split(" ")[0].substring(0, 5),
        canale_ingresso: "",
        nuovo_cliente: false,
        cosa_cerca: "",
        è_regalo: false,
        occasione: "",
        budget_dichiarato: "",
        proposta_descrizione: "",
        oggetto_proposto: "nostro_oggetto",
        minuti_consulenza: "",
        preventivo_importo: "",
        preventivo_data: new Date().toISOString().split("T")[0],
        preventivo_scritto: false,
        status: "in_attesa",
        motivo_no: "",
        data_richiamata_prevista: "",
        cliente_nome: "",
        cliente_telefono: "",
        cliente_email: "",
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Errore nel salvataggio")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nuovo preventivo</DialogTitle>
          <DialogDescription>
            Passo {step + 1} di 5: {
              ["Cliente", "Ascolto", "Proposta", "Preventivo", "Decisione"][step]
            }
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="bg-red-50 border border-red-200 p-3 rounded flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-red-700">{error}</span>
          </div>
        )}

        {/* Step 0: Cliente */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cliente_nome">Nome cliente *</Label>
              <Input
                id="cliente_nome"
                value={form.cliente_nome}
                onChange={e => handleInputChange("cliente_nome", e.target.value)}
                placeholder="Es. Mario Rossi"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cliente_telefono">Telefono</Label>
                <Input
                  id="cliente_telefono"
                  value={form.cliente_telefono}
                  onChange={e => handleInputChange("cliente_telefono", e.target.value)}
                  placeholder="333 1234567"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cliente_email">Email</Label>
                <Input
                  id="cliente_email"
                  type="email"
                  value={form.cliente_email}
                  onChange={e => handleInputChange("cliente_email", e.target.value)}
                  placeholder="mario@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="canale_ingresso">Come ci ha conosciuto *</Label>
              <Select value={form.canale_ingresso} onValueChange={v => handleInputChange("canale_ingresso", v)}>
                <SelectTrigger id="canale_ingresso">
                  <SelectValue placeholder="Seleziona il canale" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="walk_in">In negozio (walk-in)</SelectItem>
                  <SelectItem value="telefono">Telefono</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="google">Google / Ricerca</SelectItem>
                  <SelectItem value="passaparola">Passaparola</SelectItem>
                  <SelectItem value="altro">Altro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.nuovo_cliente}
                  onChange={e => handleInputChange("nuovo_cliente", e.target.checked)}
                  className="rounded"
                />
                <span>Nuovo cliente</span>
              </Label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="data_ingresso">Data ingresso *</Label>
                <Input
                  id="data_ingresso"
                  type="date"
                  value={form.data_ingresso}
                  onChange={e => handleInputChange("data_ingresso", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ora_ingresso">Ora</Label>
                <Input
                  id="ora_ingresso"
                  type="time"
                  value={form.ora_ingresso}
                  onChange={e => handleInputChange("ora_ingresso", e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Ascolto */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cosa_cerca">Cosa cercava? *</Label>
              <Textarea
                id="cosa_cerca"
                value={form.cosa_cerca}
                onChange={e => handleInputChange("cosa_cerca", e.target.value)}
                placeholder="Es. Due targhe personalizzate, una in plexiglass color nero e una in legno"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.è_regalo}
                  onChange={e => handleInputChange("è_regalo", e.target.checked)}
                  className="rounded"
                />
                <span>È un regalo?</span>
              </Label>
            </div>

            {form.è_regalo && (
              <div className="space-y-2">
                <Label htmlFor="occasione">Occasione regalo</Label>
                <Select value={form.occasione} onValueChange={(v: string | null) => v && handleInputChange("occasione", v)}>
                  <SelectTrigger id="occasione">
                    <SelectValue placeholder="Seleziona l'occasione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="laurea">Laurea</SelectItem>
                    <SelectItem value="pensione">Pensione</SelectItem>
                    <SelectItem value="matrimonio">Matrimonio</SelectItem>
                    <SelectItem value="compleanno">Compleanno</SelectItem>
                    <SelectItem value="anniversario">Anniversario</SelectItem>
                    <SelectItem value="riconoscimento_aziendale">Riconoscimento aziendale</SelectItem>
                    <SelectItem value="altro">Altro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="budget_dichiarato">Budget dichiarato (€)</Label>
              <Input
                id="budget_dichiarato"
                type="number"
                value={form.budget_dichiarato}
                onChange={e => handleInputChange("budget_dichiarato", e.target.value)}
                placeholder="Es. 150"
              />
            </div>
          </div>
        )}

        {/* Step 2: Proposta */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="proposta_descrizione">Cosa avete proposto? *</Label>
              <Textarea
                id="proposta_descrizione"
                value={form.proposta_descrizione}
                onChange={e => handleInputChange("proposta_descrizione", e.target.value)}
                placeholder="Es. Due targhe: una in plexiglass nero 30x40, una in legno noce 25x35"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Tipo di oggetto *</Label>
              <RadioGroup value={form.oggetto_proposto} onValueChange={(v: string) => handleInputChange("oggetto_proposto", v)}>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="nostro_oggetto" id="nostro" />
                  <Label htmlFor="nostro" className="font-normal cursor-pointer">Nostro oggetto (da catalogo)</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="oggetto_cliente" id="cliente" />
                  <Label htmlFor="cliente" className="font-normal cursor-pointer">Oggetto del cliente (personalizzazione)</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="minuti_consulenza">Minuti di consulenza</Label>
              <Input
                id="minuti_consulenza"
                type="number"
                value={form.minuti_consulenza}
                onChange={e => handleInputChange("minuti_consulenza", e.target.value)}
                placeholder="Es. 20"
              />
            </div>
          </div>
        )}

        {/* Step 3: Preventivo */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="preventivo_importo">Importo € *</Label>
                <Input
                  id="preventivo_importo"
                  type="number"
                  value={form.preventivo_importo}
                  onChange={e => handleInputChange("preventivo_importo", e.target.value)}
                  placeholder="Es. 285"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preventivo_data">Data preventivo</Label>
                <Input
                  id="preventivo_data"
                  type="date"
                  value={form.preventivo_data}
                  onChange={e => handleInputChange("preventivo_data", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.preventivo_scritto}
                  onChange={e => handleInputChange("preventivo_scritto", e.target.checked)}
                  className="rounded"
                />
                <span>Preventivo scritto</span>
              </Label>
              <p className="text-xs text-gray-500">Se no, è stato proposto solo a voce</p>
            </div>
          </div>
        )}

        {/* Step 4: Decisione */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Decisione del cliente *</Label>
              <RadioGroup value={form.status} onValueChange={(v: string) => handleInputChange("status", v)}>
                <div className="flex items-center gap-2 p-3 border rounded cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="si_subito" id="si_subito" />
                  <Label htmlFor="si_subito" className="font-normal cursor-pointer flex-1">
                    <span className="font-medium">Sì, accetta subito</span>
                    <p className="text-xs text-gray-500">Accetta il preventivo in negozio</p>
                  </Label>
                </div>
                <div className="flex items-center gap-2 p-3 border rounded cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="si_dopo" id="si_dopo" />
                  <Label htmlFor="si_dopo" className="font-normal cursor-pointer flex-1">
                    <span className="font-medium">Sì, ma dopo richiamata</span>
                    <p className="text-xs text-gray-500">Ci pensa, ma dopo richiamata accetta</p>
                  </Label>
                </div>
                <div className="flex items-center gap-2 p-3 border rounded cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="in_attesa" id="in_attesa" />
                  <Label htmlFor="in_attesa" className="font-normal cursor-pointer flex-1">
                    <span className="font-medium">In attesa / Ci pensa</span>
                    <p className="text-xs text-gray-500">Ancora non ha deciso</p>
                  </Label>
                </div>
                <div className="flex items-center gap-2 p-3 border rounded cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="non_accettato" id="non_accettato" />
                  <Label htmlFor="non_accettato" className="font-normal cursor-pointer flex-1">
                    <span className="font-medium">Non accettato</span>
                    <p className="text-xs text-gray-500">Ha rifiutato il preventivo</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {form.status === "si_dopo" && (
              <div className="space-y-2">
                <Label htmlFor="data_richiamata_prevista">Richiamare il:</Label>
                <Input
                  id="data_richiamata_prevista"
                  type="date"
                  value={form.data_richiamata_prevista}
                  onChange={e => handleInputChange("data_richiamata_prevista", e.target.value)}
                />
              </div>
            )}

            {form.status === "non_accettato" && (
              <div className="space-y-2">
                <Label htmlFor="motivo_no">Motivo del no *</Label>
                <Select value={form.motivo_no} onValueChange={v => handleInputChange("motivo_no", v)}>
                  <SelectTrigger id="motivo_no">
                    <SelectValue placeholder="Seleziona il motivo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prezzo">Prezzo</SelectItem>
                    <SelectItem value="ci_pensa">Ci pensa (ma non è fissato il richiamo)</SelectItem>
                    <SelectItem value="tempi">Tempi di consegna</SelectItem>
                    <SelectItem value="deve_chiedere">Deve chiedere ad altri</SelectItem>
                    <SelectItem value="oggetto_assente">Non c'era l'oggetto giusto</SelectItem>
                    <SelectItem value="altro">Altro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {form.status === "in_attesa" && (
              <div className="space-y-2">
                <Label htmlFor="data_richiamata_prevista">Richiamare il:</Label>
                <Input
                  id="data_richiamata_prevista"
                  type="date"
                  value={form.data_richiamata_prevista}
                  onChange={e => handleInputChange("data_richiamata_prevista", e.target.value)}
                  placeholder="Es. tra 3 giorni"
                />
              </div>
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3 justify-between pt-6">
          <Button variant="outline" onClick={handlePrev} disabled={step === 0 || loading}>
            Indietro
          </Button>
          {step < 4 ? (
            <Button onClick={handleNext} disabled={loading}>
              Avanti
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? "Salvataggio..." : "Salva preventivo"}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
