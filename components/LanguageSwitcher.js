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
        padding: '4px 8px',
        cursor: 'pointer',
        borderRadius: '4px',
        border: '1px solid #ccc',
        backgroundColor: '#f0f0f0',
      }}
      aria-label="Toggle Language"
    >
      {currentLocale === 'en' ? 'العربية' : 'English'}
    </button>
  );
}
