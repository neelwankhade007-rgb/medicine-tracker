package com.meditrack.backend.service;

import com.meditrack.backend.entity.Medicine;
import com.meditrack.backend.repository.MedicineRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MedicineService {

    private final MedicineRepository repository;

    public MedicineService(MedicineRepository repository) {
        this.repository = repository;
    }

    public List<Medicine> getAllMedicines() {
        return repository.findAll();
    }

    public Medicine saveMedicine(Medicine medicine) {
        return repository.save(medicine);
    }

    public void deleteMedicine(Long id) {
        repository.deleteById(id);
    }

    public Medicine updateMedicine(Long id, Medicine medicine) {
        Medicine existing = repository.findById(id).orElseThrow();
        existing.setName(medicine.getName());
        existing.setDosage(medicine.getDosage());
        existing.setTime(medicine.getTime());

        return repository.save(existing);
    }
}
