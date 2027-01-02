import type { ReactNode } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import PresmerovanieKonzultacie from './PresmerovanieKonzultacie';

export default function MarketingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <PresmerovanieKonzultacie />
      <SiteHeader />
      <main id="obsah" className="flex-grow">
        {children}
      </main>
      <SiteFooter initialYear={new Date().getFullYear()} />
    </>
  );
}
