"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activeBands = [
  {
    id: "ALPHA-015",
    holder: "Sarah Mitchell",
    guardianName: "Robert Mitchell",
    distance: "2.3 km",
    station: "North Station",
  },
  {
    id: "BETA-042",
    holder: "James Rodriguez",
    guardianName: "Maria Rodriguez",
    distance: "0.8 km",
    station: "Central Hub",
  },
  {
    id: "GAMMA-128",
    holder: "Emily Chen",
    guardianName: "David Chen",
    distance: "5.1 km",
    station: "East Terminal",
  },
  {
    id: "DELTA-021",
    holder: "Michael Park",
    guardianName: "Susan Park",
    distance: "1.5 km",
    station: "West Gateway",
  },
  {
    id: "EPSILON-099",
    holder: "Lisa Anderson",
    guardianName: "John Anderson",
    distance: "3.7 km",
    station: "South Point",
  },
  {
    id: "ZETA-067",
    holder: "David Thompson",
    guardianName: "Jennifer Thompson",
    distance: "4.2 km",
    station: "North Station",
  },
]

interface ActiveBandsTableProps {
  onBandClick: (band: { id: string; holder: string; guardianName: string }) => void
}

export function ActiveBandsTable({ onBandClick }: ActiveBandsTableProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">Active Bands</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">Band ID</TableHead>
                <TableHead className="text-muted-foreground font-medium">Holder Name</TableHead>
                <TableHead className="text-muted-foreground font-medium">Distance</TableHead>
                <TableHead className="text-muted-foreground font-medium">Nearest Station</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeBands.map((band) => (
                <TableRow
                  key={band.id}
                  onClick={() => onBandClick({ id: band.id, holder: band.holder, guardianName: band.guardianName })}
                  className="border-border hover:bg-secondary/50 cursor-pointer"
                >
                  <TableCell className="font-mono text-sm text-primary">{band.id}</TableCell>
                  <TableCell className="text-foreground">{band.holder}</TableCell>
                  <TableCell className="text-muted-foreground">{band.distance}</TableCell>
                  <TableCell className="text-muted-foreground">{band.station}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
