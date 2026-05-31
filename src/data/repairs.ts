import { Repair } from "../types/Repair";

export const repairs: Repair[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  device: `Laptop ${i + 1}`,
  client: `Client ${i + 1}`,
  problem: `Problem description ${i + 1}`,
  status: i % 2 === 0 ? "In repair" : "Completed",
}));