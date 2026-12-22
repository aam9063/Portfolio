import type { ImageMetadata } from "astro"
import alicante from "@assets/home/alicante.webp"
import dorsal from "@assets/home/dorsal.webp"
import firstshift from "@assets/home/firstshift.webp"
import nanauto from "@assets/home/nanauto.webp"
import pliegos from "@assets/home/pliegos.webp"
import shiftRescue from "@assets/home/sr-case.webp"
import sonda from "@assets/home/sonda.webp"
import wrapped from "@assets/home/wrapped.webp"

const GITHUB = "https://github.com/aam9063"

export type HungProject = {
  name: string
  text: string
  href: string
  image: ImageMetadata
  alt: string
  /** Share of the line's width, distance from the top so the peg meets the rope, and tilt. */
  width: string
  drop: string
  tilt: string
}

/** On the line in the hero. */
export const FEATURED: HungProject[] = [
  { name: "Shift Rescue", text: "Finds cover over WhatsApp when someone calls in sick.", href: "/projects/shift-rescue", image: shiftRescue, alt: "Shift Rescue: a shift marked as covered, with the steps the agent took", width: "28%", drop: "31px", tilt: "-1.3deg" },
  { name: "Dorsal", text: "Your Strava year as a race bib. The file stays in your browser.", href: `${GITHUB}/Dorsal`, image: dorsal, alt: "Dorsal: your 2026 season as a race bib", width: "22%", drop: "43px", tilt: "1.5deg" },
  { name: "alicante-cli", text: "The town hall, from your terminal or your agent.", href: `${GITHUB}/alicante-cli`, image: alicante, alt: "alicante-cli: the name in block letters over the wave mosaic of the Explanada", width: "25%", drop: "30px", tilt: "-1deg" },
  { name: "Claude Wrapped", text: "Your year with Claude as stories, with a soundtrack.", href: `${GITHUB}/claude-wrapped`, image: wrapped, alt: "Claude Wrapped: fourteen story slides with yearly usage", width: "22%", drop: "10px", tilt: "1.2deg" },
]

/** On the second line, further down. */
export const MORE_WORK: HungProject[] = [
  { name: "Sonda", text: "Drops you into a codebase you've never seen and gets you to a first safe change.", href: `${GITHUB}/Sonda`, image: sonda, alt: "Sonda: a repository drawn as a radar", width: "20%", drop: "36px", tilt: "1.4deg" },
  { name: "Radar de Pliegos", text: "Reads a public works tender in under two minutes and says whether to bid.", href: `${GITHUB}/Radar-de-Pliegos`, image: pliegos, alt: "Radar de Pliegos: a tender marked no-go beside its PDF", width: "24%", drop: "44px", tilt: "-1.2deg" },
  { name: "NaN Auto", text: "Picks which of eleven models answers each request. Built at a hackathon.", href: "/projects/nan-auto", image: nanauto, alt: "NaN Auto: the evaluation screen, quality against latency", width: "25%", drop: "28px", tilt: "1deg" },
  { name: "FirstShift", text: "Agents that take a new hire from application to first shift, for a fictional burger chain.", href: `${GITHUB}/firstshift`, image: firstshift, alt: "FirstShift: the hiring console overview with simulated data", width: "25%", drop: "10px", tilt: "-1.1deg" },
]

export const DECISIONS = [
  { project: "FactuScan", reads: "A photo of the delivery note", decides: "Which sheet of the month it goes on", person: "Checks every field before saving" },
  { project: "Shift Rescue", reads: "What staff write on WhatsApp", decides: "Who may cover, by role, rest and weekly hours", person: "Approves overtime and partial cover" },
  { project: "Energy Ops Hub", reads: "Electricity invoices in PDF", decides: "Eleven checks, from duplicates to totals that don't add up", person: "Works through the tickets it opens" },
  { project: "Radar de Pliegos", reads: "Public works tenders, quoting the page", decides: "Go, no-go or review, against the company's profile", person: "Chooses whether to bid" },
  { project: "Tri Coach", reads: "My questions, typed or spoken", decides: "Training load, zones and tomorrow's session", person: "Me. I still have to run it" },
]

export const CONTRIBUTIONS = [
  { name: "Reforma Digital", href: "https://github.com/samuelcorsan/reforma-digital", text: "Live traffic data for agents, merged as an MCP server." },
  { name: "mobile-agent-orchestrator", href: "https://github.com/egdev6/mobile-agent-orchestrator", text: "Eight merged pull requests, including the npm release pipeline." },
  { name: "acta", href: `${GITHUB}/acta`, text: "Bringing a private meeting recorder from Mac to Windows. Still experimental." },
]

/** Picked by hand, with shorter titles than the posts themselves. */
export const FIELD_NOTES = [
  { title: "The router was lying about being smart", note: "15 November 2026", href: "/blog/13-router-that-measures-everything" },
  { title: "The agent worked, the evaluation was lying", note: "28 September 2026", href: "/blog/12-agent-that-moves-peoples-shifts" },
  { title: "Ser junior en la era de la IA", note: "Guest post for Manfred, in Spanish", lang: "es", href: "https://www.linkedin.com/pulse/ser-junior-en-la-era-de-ia-por-albert-alarc%C3%B3n-manfred-rxp8f/" },
]
