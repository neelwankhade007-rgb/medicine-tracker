import axios from "axios";
import { Medicine } from "../types/medicine";

// Physical device (Expo Go): must use your machine's LAN IP, not localhost
const BASE_URL = "http://192.168.198.165:8080";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export async function fetchMedicines(): Promise<Medicine[]> {
  const response = await api.get<Medicine[]>("/medicines");
  // API returns id as Long (number) — convert to string to match our type
  return response.data.map((m) => ({ ...m, id: String(m.id) }));
}

export async function createMedicine(
  medicine: Omit<Medicine, "id">
): Promise<Medicine> {
  const response = await api.post<Medicine>("/medicines", medicine);
  return { ...response.data, id: String(response.data.id) };
}
