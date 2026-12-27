/** One building per project. The id picks the building in src/city/buildings.js. */
export type CityProject = {
  id: string
  name: string
  /** Day the repository was created. */
  created: string
  language: string
  text: string
  repo: string
  web?: string
  caseStudy?: string
  /** File name in src/assets/city, and in public/video/city when there is a demo. */
  media?: string
  video?: boolean
  tall?: boolean
}

export const CITY: CityProject[] = [
  { id: "training-track", name: "TrainingTrack", created: "2026-01-28", language: "JavaScript", repo: "Training-Track", web: "https://www.trainingtrack.es", text: "Training plans, a calendar, races and Strava activity for athletes." },
  { id: "factu-scan", name: "FactuScan", created: "2026-04-08", language: "Python", repo: "factu-scan", caseStudy: "/projects/factuscan", text: "Take a photo of a hospital courier's delivery note, check the fields it read, and download the Excel at the end of the month." },
  { id: "cycloai", name: "CycloAI", created: "2026-06-10", language: "Python", repo: "CycloAI", web: "https://cyclo-ai.vercel.app", media: "cycloai", text: "Cycling, gym and nutrition plans built from your own data. A plan that fails validation is never delivered." },
  { id: "shift-rescue", name: "Shift Rescue", created: "2026-09-24", language: "Python", repo: "Shift-Rescue", caseStudy: "/projects/shift-rescue", media: "shift-rescue", text: "Someone can't come in. The agent finds who may cover the shift, asks on WhatsApp and calls the manager when a decision is needed." },
  { id: "challenge-banana-candidate", name: "Banana Bank", created: "2026-09-28", language: "TypeScript", repo: "challenge-banana-candidate", text: "My answer to a technical test: review and improve a fictional bank's assistant before it launches." },
  { id: "ai-coach", name: "Tri Coach", created: "2026-10-02", language: "Python", repo: "AI-Coach", media: "ai-coach", text: "A personal triathlon coach on WhatsApp. A Python engine does the maths and the agent explains it." },
  { id: "firstshift", name: "FirstShift", created: "2026-10-19", language: "Python", repo: "firstshift", media: "firstshift", text: "A case with a fictional client: agents that take a candidate from the first message to the first shift." },
  { id: "hipoteca-cli", name: "hipoteca-cli", created: "2026-10-28", language: "Go", repo: "hipoteca-cli", media: "hipoteca", video: true, text: "Official Bank of Spain rates, payment reviews, repayments and comparisons from the terminal." },
  { id: "trafico-cli", name: "trafico-cli", created: "2026-10-28", language: "Go", repo: "trafico-cli", media: "trafico", video: true, text: "Incidents, roadworks, signs and speed cameras from Spain's traffic authority, with alerts when your road changes." },
  { id: "energy-ops-hub", name: "Energy Ops Hub", created: "2026-11-04", language: "Python", repo: "Energy-Ops-Hub", text: "Reads electricity invoices in PDF, finds anomalies with rules and sends the data to HubSpot. It runs on synthetic data." },
  { id: "radar-de-pliegos", name: "Radar de Pliegos", created: "2026-11-12", language: "Python", repo: "Radar-de-Pliegos", media: "radar", video: true, text: "Is this public works tender worth a bid? It checks the documents against your company's profile and shows the page behind every fact." },
  { id: "consultor-lcsp", name: "Consultor LCSP", created: "2026-11-12", language: "Python", repo: "Consultor-LCSP", text: "Answers questions about Spain's public procurement law and cites the article. If the law gives no basis, it doesn't answer." },
  { id: "nan-auto", name: "NaN Auto", created: "2026-11-14", language: "Python", repo: "nan-auto", caseStudy: "/projects/nan-auto", media: "nan-auto", video: true, text: "One endpoint that decides which model answers each request and how much it should reason. Built at a NaN hackathon." },
  { id: "lector-de-encuestas", name: "Ficha Técnica", created: "2026-11-14", language: "Python", repo: "Lector-de-encuestas", media: "lector", text: "Reads a news story about an election poll and points out what is missing to interpret it." },
  { id: "nan-usage", name: "NaN Usage", created: "2026-11-17", language: "JavaScript", repo: "NaN-Usage", text: "A Chrome and Firefox extension with the usage, burn rate and credits of your NaN account." },
  { id: "pinza", name: "Pinza", created: "2026-11-17", language: "TypeScript", repo: "Pinza", media: "pinza", video: true, text: "Your screenshots, hung from a line at the top of Windows. No accounts, no network, no telemetry." },
  { id: "dorsal", name: "Dorsal", created: "2026-11-23", language: "TypeScript", repo: "Dorsal", web: "https://dorsal-wrapped.netlify.app/", media: "dorsal", video: true, text: "Turns your Strava export into eight stories and a race bib to share. The file never leaves the browser." },
  { id: "abliterated-whatsapp-bot", name: "colega-bot", created: "2026-12-02", language: "TypeScript", repo: "abliterated-whatsapp-bot", text: "A bot for a WhatsApp group of friends, on an uncensored model that runs locally." },
  { id: "claude-wrapped", name: "Claude Wrapped", created: "2026-12-03", language: "HTML", repo: "claude-wrapped", media: "claude-wrapped", video: true, tall: true, text: "A skill that turns your year with Claude into animated stories, with its own music and video export." },
  { id: "sonda", name: "Sonda", created: "2026-12-09", language: "Python", repo: "Sonda", media: "sonda", video: true, text: "For entering a repository you don't know. It maps the code, links every claim to its evidence and marks it stale when the code changes." },
  { id: "alicante-cli", name: "alicante-cli", created: "2026-12-10", language: "Go", repo: "alicante-cli", web: "https://alicante-cli.vercel.app", media: "alicante", video: true, text: "What Alicante's town hall publishes, from the terminal or any agent, always with the source. Not an official project." },
  { id: "factory-kit", name: "factory-kit", created: "2026-12-11", language: "Python", repo: "factory-kit", text: "My software factory: agents that plan, code, verify and deliver changes in any project." },
]
