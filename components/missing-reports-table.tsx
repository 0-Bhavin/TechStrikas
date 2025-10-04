import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface MissingReport {
  id: string
  holder: string
  guardianName: string
  lastSeen: string
  status: string
  reportedAt: string
}

interface MissingReportsTableProps {
  reports: MissingReport[]
}

export function MissingReportsTable({ reports }: MissingReportsTableProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">Missing Reports</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">Band ID</TableHead>
                <TableHead className="text-muted-foreground font-medium">Holder</TableHead>
                <TableHead className="text-muted-foreground font-medium">Last Seen</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.length === 0 ? (
                <TableRow className="border-border">
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No missing reports
                  </TableCell>
                </TableRow>
              ) : (
                reports.map((report) => (
                  <TableRow key={report.id} className="border-border hover:bg-secondary/50">
                    <TableCell className="font-mono text-sm text-primary">{report.id}</TableCell>
                    <TableCell className="text-foreground">{report.holder}</TableCell>
                    <TableCell className="text-muted-foreground">{report.lastSeen}</TableCell>
                    <TableCell>
                      <Badge
                        variant={report.status === "Found" ? "default" : "secondary"}
                        className={
                          report.status === "Found"
                            ? "bg-success/20 text-success border-success/30"
                            : "bg-warning/20 text-warning border-warning/30"
                        }
                      >
                        {report.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
