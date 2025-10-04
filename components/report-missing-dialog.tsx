"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ReportMissingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: { bandId: string; name: string; guardianName: string; lastLocation: string }) => void
}

export function ReportMissingDialog({ open, onOpenChange, onSubmit }: ReportMissingDialogProps) {
  const [formData, setFormData] = useState({
    bandId: "",
    name: "",
    guardianName: "",
    lastLocation: "",
  })

  const [errors, setErrors] = useState({
    bandId: "",
    name: "",
    guardianName: "",
    lastLocation: "",
  })

  const validateForm = () => {
    const newErrors = {
      bandId: "",
      name: "",
      guardianName: "",
      lastLocation: "",
    }

    // Band ID: Must match pattern WORD-NUMBER (e.g., ALPHA-015)
    const bandIdRegex = /^[A-Z]+-\d{3}$/
    if (!bandIdRegex.test(formData.bandId)) {
      newErrors.bandId = "Band ID must be in format: WORD-NUMBER (e.g., ALPHA-015)"
    }

    // Name: Only letters and spaces
    const nameRegex = /^[A-Za-z\s]+$/
    if (!nameRegex.test(formData.name)) {
      newErrors.name = "Name must contain only letters and spaces"
    }

    // Guardian Name: Only letters and spaces
    if (!nameRegex.test(formData.guardianName)) {
      newErrors.guardianName = "Guardian name must contain only letters and spaces"
    }

    // Last Location: Alphanumeric with spaces
    const locationRegex = /^[A-Za-z0-9\s]+$/
    if (!locationRegex.test(formData.lastLocation)) {
      newErrors.lastLocation = "Location must contain only letters, numbers, and spaces"
    }

    setErrors(newErrors)
    return !Object.values(newErrors).some((error) => error !== "")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    onSubmit(formData)

    // Reset form and close dialog
    setFormData({
      bandId: "",
      name: "",
      guardianName: "",
      lastLocation: "",
    })
    setErrors({
      bandId: "",
      name: "",
      guardianName: "",
      lastLocation: "",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Report Missing Band</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter the details of the missing band to file a report.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="bandId" className="text-foreground">
              Band ID
            </Label>
            <Input
              id="bandId"
              placeholder="e.g., DELTA-021"
              value={formData.bandId}
              onChange={(e) => setFormData({ ...formData, bandId: e.target.value.toUpperCase() })}
              required
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
            {errors.bandId && <p className="text-xs text-destructive">{errors.bandId}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">
              Holder Name
            </Label>
            <Input
              id="name"
              placeholder="Enter holder name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="guardianName" className="text-foreground">
              Guardian Name
            </Label>
            <Input
              id="guardianName"
              placeholder="Enter guardian name"
              value={formData.guardianName}
              onChange={(e) => setFormData({ ...formData, guardianName: e.target.value })}
              required
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
            {errors.guardianName && <p className="text-xs text-destructive">{errors.guardianName}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastLocation" className="text-foreground">
              Last Known Location
            </Label>
            <Input
              id="lastLocation"
              placeholder="e.g., Station Alpha"
              value={formData.lastLocation}
              onChange={(e) => setFormData({ ...formData, lastLocation: e.target.value })}
              required
              className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
            {errors.lastLocation && <p className="text-xs text-destructive">{errors.lastLocation}</p>}
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-border text-foreground hover:bg-secondary"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Submit Report
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
