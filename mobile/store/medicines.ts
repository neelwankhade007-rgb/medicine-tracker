import { Medicine } from "../types/medicine";

// Module-level state — no external state library needed.
// Components subscribe via useMedicines() hook.

let medicines: Medicine[] = [];
const listeners: Array<() => void> = [];

function notify() {
  listeners.forEach((fn) => fn());
}

export function getMedicines(): Medicine[] {
  return medicines;
}

export function setMedicines(data: Medicine[]) {
  medicines = data;
  notify();
}

export function appendMedicine(medicine: Medicine) {
  medicines = [...medicines, medicine];
  notify();
}

export function subscribe(listener: () => void): () => void {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index > -1) listeners.splice(index, 1);
  };
}
