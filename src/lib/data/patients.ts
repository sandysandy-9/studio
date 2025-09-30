export interface Patient {
    id: string;
    name: string;
    email: string;
}

// This mock data is now only used for fallback or initial setup.
// The primary data source is Firestore.
export const patients: Patient[] = [
    { id: 'P001', name: 'Patient #P001', email: 'patient1@example.com' },
    { id: 'P002', name: 'Patient #P002', email: 'patient2@example.com' },
    { id: 'P003', name: 'Patient #P003', email: 'patient3@example.com' },
    { id: 'P004', name: 'Patient #P004', email: 'patient4@example.com' },
]
