export interface Doctor {
    id: string;
    fullName: string;
    email: string;
}

export const doctors: Doctor[] = [
    { id: '1', fullName: 'Dr. Emily White', email: 'emily.white@example.com' },
    { id: '2', fullName: 'Dr. John Smith', email: 'john.smith@example.com' },
    { id: '3', fullName: 'Dr. Sarah Jones', email: 'sarah.jones@example.com' },
];
