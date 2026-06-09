import { useState, useEffect } from "react";
import { getMedicines, setMedicines, subscribe } from "../store/medicines";
import { fetchMedicines } from "../api/medicineApi";
import { Medicine } from "../types/medicine";

type UseMedicinesResult = {
  medicines: Medicine[];
  loading: boolean;
  error: string | null;
  reload: () => void;
};

export function useMedicines(): UseMedicinesResult {
  const [medicines, setLocal] = useState<Medicine[]>(getMedicines());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMedicines();
      setMedicines(data); // updates store + notifies all subscribers
    } catch (e) {
      setError("Could not connect to server. Check your network.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Subscribe to store so re-renders happen when appendMedicine is called
    const unsubscribe = subscribe(() => {
      setLocal(getMedicines());
    });
    load();
    return unsubscribe;
  }, []);

  return { medicines, loading, error, reload: load };
}
