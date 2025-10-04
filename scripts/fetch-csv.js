const csvUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/esp1-N5NXTOqx18kbl9r7LN5f60pZ0mPyz5.csv"

async function fetchAndParseCSV() {
  try {
    const response = await fetch(csvUrl)
    const csvText = await response.text()

    console.log("[v0] CSV Content:")
    console.log(csvText)

    // Parse CSV
    const lines = csvText.trim().split("\n")
    const headers = lines[0].split(",")

    console.log("[v0] CSV Headers:", headers)
    console.log("[v0] Total rows:", lines.length - 1)

    // Show first few rows
    console.log("[v0] First 5 rows:")
    for (let i = 1; i < Math.min(6, lines.length); i++) {
      console.log(lines[i])
    }
  } catch (error) {
    console.error("[v0] Error fetching CSV:", error)
  }
}

fetchAndParseCSV()
