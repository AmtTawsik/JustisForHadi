'use client';

import { useParams, useRouter, usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';

export default function LanguageToggle() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = params.locale as string;

  const toggleLanguage = () => {
    const newLocale = currentLocale === 'en' ? 'bn' : 'en';
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="fixed top-20 right-4 z-40">
      <button
        onClick={toggleLanguage}
        className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-yellow-600/30 rounded-full px-4 py-2 text-white hover:bg-black/80 transition-all duration-300"
      >
        <Globe className="w-4 h-4 text-yellow-600" />
        <span className="text-sm font-medium">
          {currentLocale === 'en' ? 'বাংলা' : 'English'}
        </span>
      </button>
    </div>
  );
}