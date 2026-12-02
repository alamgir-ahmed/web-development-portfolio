import type { Agent } from "@/lib/types";

/** Fictional agents. Shown with initials only, no photos of real people. */
export const agents: Agent[] = [
  { id: "farah-idris", name: "Farah Idris", country: "malaysia", role: "Senior Agent, Kuala Lumpur & Penang", languages: ["English", "Malay"] },
  { id: "daniel-tan", name: "Daniel Tan", country: "malaysia", role: "Agent, Selangor & Johor", languages: ["English", "Malay", "Mandarin"] },
  { id: "narin-somchai", name: "Narin Somchai", country: "thailand", role: "Senior Agent, Phuket & Bangkok", languages: ["English", "Thai"] },
  { id: "ploy-wattana", name: "Ploy Wattana", country: "thailand", role: "Agent, Chiang Mai & Hua Hin", languages: ["English", "Thai"] },
  { id: "ines-carvalho", name: "Inês Carvalho", country: "portugal", role: "Senior Agent, Lisbon Coast & Algarve", languages: ["English", "Portuguese", "French"] },
  { id: "miguel-sousa", name: "Miguel Sousa", country: "portugal", role: "Agent, Porto & Madeira", languages: ["English", "Portuguese", "Spanish"] },
  { id: "lucia-herrera", name: "Lucía Herrera", country: "mexico", role: "Senior Agent, Riviera Maya & Bajío", languages: ["English", "Spanish"] },
  { id: "carlos-mendoza", name: "Carlos Mendoza", country: "mexico", role: "Agent, Pacific Coast", languages: ["English", "Spanish"] },
  { id: "hannah-clarke", name: "Hannah Clarke", country: "new-zealand", role: "Senior Agent, Auckland & Queenstown", languages: ["English"] },
  { id: "james-walker", name: "James Walker", country: "new-zealand", role: "Agent, Wellington", languages: ["English", "Te Reo Māori (basic)"] },
];

export function getAgent(id: string): Agent | undefined {
  return agents.find((agent) => agent.id === id);
}
