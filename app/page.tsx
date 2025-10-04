"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ActiveBandsTable } from "@/components/active-bands-table"
import { MissingReportsTable, type MissingReport } from "@/components/missing-reports-table"
import { ReportMissingDialog } from "@/components/report-missing-dialog"
import { BandHistoryDialog } from "@/components/band-history-dialog"

export default function DashboardPage() {
  const [showDialog, setShowDialog] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const [missingReports, setMissingReports] = useState<MissingReport[]>([
    {
      id: "THETA-034",
      holder: "John Smith",
      guardianName: "Jane Smith",
      lastSeen: "West Gateway",
      status: "Searching",
      reportedAt: "2h ago",
    },
    {
      id: "IOTA-091",
      holder: "Alice Johnson",
      guardianName: "Bob Johnson",
      lastSeen: "Central Hub",
      status: "Found",
      reportedAt: "5h ago",
    },
    {
      id: "KAPPA-156",
      holder: "Tom Wilson",
      guardianName: "Mary Wilson",
      lastSeen: "East Terminal",
      status: "Searching",
      reportedAt: "1h ago",
    },
  ])

  const [selectedBand, setSelectedBand] = useState<{ id: string; holder: string; guardianName: string } | null>(null)
  const [showHistoryDialog, setShowHistoryDialog] = useState(false)

  const handleSearch = () => {
    console.log("[v0] Searching for:", searchQuery)
  }

  const handleReportSubmit = (data: { bandId: string; name: string; guardianName: string; lastLocation: string }) => {
    const newReport: MissingReport = {
      id: data.bandId,
      holder: data.name,
      guardianName: data.guardianName,
      lastSeen: data.lastLocation,
      status: "Searching",
      reportedAt: "Just now",
    }
    setMissingReports([newReport, ...missingReports])
  }

  const handleBandClick = (band: { id: string; holder: string; guardianName: string }) => {
    setSelectedBand(band)
    setShowHistoryDialog(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-6">
            {/* Title */}
            <h1 className="text-2xl font-semibold text-foreground">TechStrikas</h1>

            {/* Search Bar */}
            <div className="flex flex-1 max-w-xl items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search Band ID (e.g., DELTA-021)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9 bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button onClick={handleSearch} variant="secondary">
                Search
              </Button>
            </div>

            {/* Status and Action */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm text-foreground">18 Bands Online</span>
              </div>
              <Button
                onClick={() => setShowDialog(true)}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Report Missing
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <ActiveBandsTable onBandClick={handleBandClick} />
          </div>
          <div className="lg:col-span-2">
            <MissingReportsTable reports={missingReports} />
          </div>
        </div>
      </main>

      <ReportMissingDialog open={showDialog} onOpenChange={setShowDialog} onSubmit={handleReportSubmit} />

      <BandHistoryDialog open={showHistoryDialog} onOpenChange={setShowHistoryDialog} band={selectedBand} />
    </div>
  )
}
