'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PresmerovanieKonzultacie() {
  const router = useRouter();

  useEffect(() => {
    const goToKonzultacia = () => router.push('/konzultacia');
    window.addEventListener('open_contact_modal', goToKonzultacia);
    return () => window.removeEventListener('open_contact_modal', goToKonzultacia);
  }, [router]);

  return null;
}
