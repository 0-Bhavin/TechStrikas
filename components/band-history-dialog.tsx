"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface BandHistoryDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  band: {
    id: string
    holder: string
    guardianName?: string
  } | null
}

export function BandHistoryDialog({ open, onOpenChange, band }: BandHistoryDialogProps) {
  if (!band) return null

  // Sample history data - in a real app, this would come from an API
  const history = [
    {
      timestamp: "2024-01-10 14:30",
      location: "North Station",
      distance: "2.3 km",
      status: "Active",
    },
    {
      timestamp: "2024-01-10 12:15",
      location: "Central Hub",
      distance: "1.8 km",
      status: "Active",
    },
    {
      timestamp: "2024-01-10 09:45",
      location: "East Terminal",
      distance: "4.2 km",
      status: "Active",
    },
    {
      timestamp: "2024-01-09 16:20",
      location: "West Gateway",
      distance: "3.1 km",
      status: "Active",
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Band History - {band.id}</DialogTitle>
          <div className="text-sm text-muted-foreground space-y-1 pt-2">
            <p>
              <span className="font-medium">Holder:</span> {band.holder}
            </p>
            {band.guardianName && (
              <p>
                <span className="font-medium">Guardian:</span> {band.guardianName}
              </p>
            )}
          </div>
        </DialogHeader>
        <div className="mt-4">
          <div className="rounded-md border border-border">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-medium">Timestamp</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Location</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Distance</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((entry, index) => (
                  <TableRow key={index} className="border-border hover:bg-secondary/50">
                    <TableCell className="text-foreground">{entry.timestamp}</TableCell>
                    <TableCell className="text-muted-foreground">{entry.location}</TableCell>
                    <TableCell className="text-muted-foreground">{entry.distance}</TableCell>
                    <TableCell>
                      <Badge className="bg-success/20 text-success border-success/30">{entry.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
