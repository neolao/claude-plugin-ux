export type Load = { id: string; carrier: string; dock?: number };

export function useLoads(): { loads: Load[] } {
  return { loads: [] };
}
export async function assignLoad(_id: string, _dock: number): Promise<void> {}
export async function unassignLoad(_id: string): Promise<void> {}
