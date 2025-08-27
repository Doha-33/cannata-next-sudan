'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useParams } from 'next/navigation';

export default function LanguageToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const currentLocale = params.locale || 'en';

  function toggleLanguage() {
    const newLocale = currentLocale === 'en' ? 'ar' : 'en';
    const newPathname = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPathname);
  }

  return (
    <button
      onClick={toggleLanguage}
      style={{
        color:"white",
        padding: '4px 8px',
        cursor: 'pointer',
        borderRadius: '4px',
        backgroundColor: '#C82338',
      }}
      aria-label="Toggle Language"
    >
      {currentLocale === 'en' ? 'AR' : 'EN'}
    </button>
  );
}
