"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import FunnelPreventivi from "./components/FunnelPreventivi"
import FunnelAnalytics from "./components/FunnelAnalytics"
import FunnelFollowUp from "./components/FunnelFollowUp"
import FunnelFormDialog from "./components/FunnelFormDialog"

export default function FunnelPage() {
  const [openForm, setOpenForm] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleNewPreventivo = () => {
    setOpenForm(true)
  }

  const handleFormClose = () => {
    setOpenForm(false)
  }

  const handleFormSuccess = () => {
    setOpenForm(false)
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Funnel Negozio</h1>
          <p className="text-sm text-gray-500 mt-1">
            Traccia i clienti da ingresso al «sì, accetto il preventivo»
          </p>
        </div>
        <Button onClick={handleNewPreventivo} className="gap-2">
          <Plus className="w-4 h-4" />
          Nuovo preventivo
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="preventivi" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="preventivi">Preventivi in sospeso</TabsTrigger>
          <TabsTrigger value="followup">Da richiamare</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="preventivi" className="space-y-4">
          <FunnelPreventivi key={refreshTrigger} />
        </TabsContent>

        <TabsContent value="followup" className="space-y-4">
          <FunnelFollowUp key={refreshTrigger} />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <FunnelAnalytics />
        </TabsContent>
      </Tabs>

      {/* Form Dialog */}
      <FunnelFormDialog open={openForm} onOpenChange={setOpenForm} onSuccess={handleFormSuccess} />
    </div>
  )
}
