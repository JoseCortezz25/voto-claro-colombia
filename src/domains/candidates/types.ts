export interface Candidate {
  id: string;
  name: string;
  party: string;
  color: string; // Tailwind bg class, e.g. 'bg-blue-600'
  summary: string;
  proposals: Record<string, string>;
}
