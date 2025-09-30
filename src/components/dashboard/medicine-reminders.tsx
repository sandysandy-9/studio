'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Check, Pill, Zap } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';

const initialMedicines = [
  { id: 1, name: 'Paracetamol', time: '9:00 AM', taken: false },
  { id: 2, name: 'Vitamin C', time: '1:00 PM', taken: false },
  { id: 3, name: 'Iron Tablet', time: '9:00 PM', taken: false },
];

export default function MedicineReminders() {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [arogyaPoints, setArogyaPoints] = useState(0);
  const { t } = useTranslation();

  const handleTakeMedicine = (id: number) => {
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, taken: true } : med))
    );
    setArogyaPoints((prev) => prev + 10);
  };

  return (
    <Card className="bg-card/60 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="font-headline">{t('dashboard.medicine_reminders_title')}</CardTitle>
        <CardDescription>{t('dashboard.medicine_reminders_subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4 p-3 rounded-lg bg-primary/10">
          <span className="font-bold text-primary flex items-center gap-2">
            <Zap className="h-5 w-5" /> {t('dashboard.arogya_points')}
          </span>
          <span className="text-2xl font-bold text-primary">{arogyaPoints}</span>
        </div>
        <ul className="space-y-3">
          {medicines.map((med, index) => (
            <li key={med.id}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Pill className={cn('h-5 w-5', med.taken ? 'text-green-500' : 'text-muted-foreground')} />
                  <div>
                    <p className={cn('font-medium', med.taken && 'line-through text-muted-foreground')}>{med.name}</p>
                    <p className="text-sm text-muted-foreground">{med.time}</p>
                  </div>
                </div>
                {!med.taken ? (
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => handleTakeMedicine(med.id)}
                  >
                    <Check className="mr-2 h-4 w-4" />
                    {t('dashboard.mark_as_taken')}
                  </Button>
                ) : (
                  <span className="flex items-center text-sm font-semibold text-green-600">
                    <Check className="mr-1 h-4 w-4" />
                    {t('dashboard.taken')}
                  </span>
                )}
              </div>
              {index < medicines.length - 1 && <Separator className="mt-3" />}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
