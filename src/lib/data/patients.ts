export interface Patient {
    id: string; // This will correspond to the Firestore document ID (and Auth UID)
    uid: string;
    name: string;
    email: string;
    dob?: string;
    phone?: string;
    lastVisit?: string;
}

// This mock data is now only used for fallback or initial setup.
// The primary data source is Firestore.
export const patients: Patient[] = [
    { id: 'P001', uid: 'P001', name: 'Patient #P001', email: 'patient1@example.com' },
    { id: 'P002', uid: 'P002', name: 'Patient #P002', email: 'patient2@example.com' },
    { id: 'P003', uid: 'P003', name: 'Patient #P003', email: 'patient3@example.com' },
    { id: 'P004', uid: 'P004', name: 'Patient #P004', email: 'patient4@example.com' },
]
