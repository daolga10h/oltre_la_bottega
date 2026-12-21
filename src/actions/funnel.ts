"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { logError } from "@/lib/logger"
import { AppError, USER_MESSAGES } from "@/lib/errors"

export type FunnelStep = {
  id: string
  data_ingresso: string
  ora_ingresso: string | null
  canale_ingresso: string | null
  nuovo_cliente: boolean
  cosa_cerca: string | null
  occasione: string | null
  per_chi: string | null
  budget_dichiarato: number | null
  proposta_descrizione: string | null
  oggetto_proposto: string | null
  minuti_consulenza: number | null
  preventivo_importo: number | null
  preventivo_data: string | null
  preventivo_scritto: boolean | null
  status: string
  data_si: string | null
  giorni_riflessione: number | null
  motivo_no: string | null
  data_richiamata_prevista: string | null
  richiamato: boolean
  data_richiamata: string | null
  ordine_id: string | null
  cliente_nome: string
  cliente_telefono: string | null
  cliente_email: string | null
  created_at: string
  updated_at: string
}

export type CreateFunnelStepInput = Omit<FunnelStep, "id" | "created_at" | "updated_at">

export async function getFunnelSteps(filters?: {
  canale?: string
  nuovo_cliente?: boolean
  status?: string
  data_da?: string
  data_a?: string
}): Promise<FunnelStep[]> {
  try {
    const supabase = await createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query = (supabase as any)
      .from("funnel_steps")
      .select("*")
      .order("data_ingresso", { ascending: false })
      .order("created_at", { ascending: false })

    if (filters?.status) {
      query = query.eq("status", filters.status)
    }
    if (filters?.canale) {
      query = query.eq("canale_ingresso", filters.canale)
    }
    if (filters?.nuovo_cliente !== undefined) {
      query = query.eq("nuovo_cliente", filters.nuovo_cliente)
    }
    if (filters?.data_da) {
      query = query.gte("data_ingresso", filters.data_da)
    }
    if (filters?.data_a) {
      query = query.lte("data_ingresso", filters.data_a)
    }

    const { data, error } = await query
    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    return data || []
  } catch (err) {
    logError("getFunnelSteps", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

export async function getFunnelStep(id: string): Promise<FunnelStep> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("funnel_steps")
      .select("*")
      .eq("id", id)
      .single()

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    if (!data) throw new AppError("Preventivo non trovato", USER_MESSAGES.generic)
    return data
  } catch (err) {
    logError("getFunnelStep", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

export async function createFunnelStep(input: CreateFunnelStepInput): Promise<FunnelStep> {
  try {
    const supabase = await createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("funnel_steps")
      .insert([input])
      .select()
      .single()

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    revalidatePath("/funnel")
    return data
  } catch (err) {
    logError("createFunnelStep", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

export async function updateFunnelStep(id: string, updates: Partial<CreateFunnelStepInput>): Promise<FunnelStep> {
  try {
    const supabase = await createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = {
      updated_at: new Date().toISOString(),
    }
    Object.keys(updates).forEach(key => {
      payload[key] = (updates as Record<string, unknown>)[key]
    })
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("funnel_steps")
      .update(payload)
      .eq("id", id)
      .select()
      .single()

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    revalidatePath("/funnel")
    return data
  } catch (err) {
    logError("updateFunnelStep", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

export async function deleteFunnelStep(id: string): Promise<void> {
  try {
    const supabase = await createClient()
    const { error } = await supabase.from("funnel_steps").delete().eq("id", id)

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    revalidatePath("/funnel")
  } catch (err) {
    logError("deleteFunnelStep", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

export async function markRichiamato(id: string, data_richiamata: string): Promise<FunnelStep> {
  try {
    const supabase = await createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = {
      richiamato: true,
      data_richiamata,
      updated_at: new Date().toISOString(),
    }
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("funnel_steps")
      .update(payload)
      .eq("id", id)
      .select()
      .single()

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    revalidatePath("/funnel")
    return data
  } catch (err) {
    logError("markRichiamato", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

export async function convertToOrder(funnelStepId: string, orderId: string): Promise<FunnelStep> {
  try {
    const supabase = await createClient()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const payload: any = {
      status: "convertito_ordine",
      ordine_id: orderId,
      updated_at: new Date().toISOString(),
    }
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("funnel_steps")
      .update(payload)
      .eq("id", funnelStepId)
      .select()
      .single()

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)
    revalidatePath("/funnel")
    revalidatePath("/orders")
    return data
  } catch (err) {
    logError("convertToOrder", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}

// Analytics: calcola le 5 metriche del funnel
export async function getFunnelMetrics(dataInizio?: string, dataFine?: string) {
  try {
    const supabase = await createClient()
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let query = (supabase as any).from("funnel_steps").select("*")
    
    if (dataInizio) query = query.gte("data_ingresso", dataInizio)
    if (dataFine) query = query.lte("data_ingresso", dataFine)

    const { data, error } = await query

    if (error) throw new AppError(error.message, USER_MESSAGES.generic)

    const steps = data || []
    
    const totaleIngressi = steps.length
    const totaleRichieste = steps.filter((s: FunnelStep) => s.cosa_cerca).length
    const totalePreventivi = steps.filter((s: FunnelStep) => s.preventivo_importo).length
    const totaleSi = steps.filter((s: FunnelStep) => ["si_subito", "si_dopo", "convertito_ordine"].includes(s.status)).length
    const totaleSubito = steps.filter((s: FunnelStep) => s.status === "si_subito").length

    const passaggioRichiesta = totaleIngressi > 0 ? (totaleRichieste / totaleIngressi) * 100 : 0
    const passaggioPreventivo = totaleRichieste > 0 ? (totalePreventivi / totaleRichieste) * 100 : 0
    const passaggioSi = totalePreventivi > 0 ? (totaleSi / totalePreventivi) * 100 : 0
    const tassoSubito = totaleSi > 0 ? (totaleSubito / totaleSi) * 100 : 0

    const importiSi = steps
      .filter((s: FunnelStep) => ["si_subito", "si_dopo", "convertito_ordine"].includes(s.status) && s.preventivo_importo)
      .map((s: FunnelStep) => s.preventivo_importo as number)
    const valoreMedio = importiSi.length > 0 ? importiSi.reduce((a: number, b: number) => a + b, 0) / importiSi.length : 0

    return {
      totaleIngressi,
      totaleRichieste,
      totalePreventivi,
      totaleSi,
      totaleSubito,
      passaggioRichiesta: Math.round(passaggioRichiesta * 10) / 10,
      passaggioPreventivo: Math.round(passaggioPreventivo * 10) / 10,
      passaggioSi: Math.round(passaggioSi * 10) / 10,
      tassoSubito: Math.round(tassoSubito * 10) / 10,
      valoreMedio: Math.round(valoreMedio),
    }
  } catch (err) {
    logError("getFunnelMetrics", err)
    throw err instanceof AppError ? err : new AppError(String(err), USER_MESSAGES.generic)
  }
}
