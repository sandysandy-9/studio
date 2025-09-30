'use client';
import Link from 'next/link';
import { HeartPulse, Stethoscope, User, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import { useTranslation } from '@/hooks/use-translation';

export default function Home() {
  const { t } = useTranslation();

  const portals = [
    {
      title: t('portals.patient_title'),
      description: t('portals.patient_description'),
      href: '/login',
      icon: <User className="h-8 w-8 text-primary" />,
      cta: t('portals.patient_cta'),
    },
    {
      title: t('portals.doctor_title'),
      description: t('portals.doctor_description'),
      href: '/doctor/login',
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
      cta: t('portals.doctor_cta'),
    },
    {
      title: t('portals.admin_title'),
      description: t('portals.admin_description'),
      href: '/admin/login',
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      cta: t('portals.admin_cta'),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <span className="text-xl font-bold tracking-tight">
            ArogyaSync
          </span>
        </Link>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-32">
          <HeartPulse className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline">
            {t('home.title')}
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            {t('home.subtitle')}
          </p>
          <div className="flex justify-center items-center gap-4">
            <Button asChild size="lg">
              <Link href="/login">{t('home.get_started')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/404-demo">See 404 Page</Link>
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portals.map((portal) => (
              <Card
                key={portal.title}
                className="bg-card/60 dark:bg-card/40 backdrop-blur-lg border border-white/40 dark:border-slate-800/40 shadow-lg transition-transform hover:scale-105"
              >
                <CardHeader className="items-center text-center">
                  {portal.icon}
                  <CardTitle className="mt-4">{portal.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center flex flex-col items-center flex-grow">
                  <p className="text-muted-foreground mb-6 flex-grow">
                    {portal.description}
                  </p>
                  <Button asChild className="w-full mt-auto">
                    <Link href={portal.href}>{portal.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        &copy; {new Date().getFullYear()} ArogyaSync. {t('footer.rights_reserved')}
      </footer>
    </div>
  );
}
