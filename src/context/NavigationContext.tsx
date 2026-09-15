import React, { createContext, useContext, useState, useEffect } from 'react';

export type Page = 'home' | 'about' | 'careers' | 'talent' | 'contact' | 'career-exam' | 'career-result';

interface NavigationContextType {
  page: Page;
  navigate: (newPage: Page, hash?: string) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [page, setPageState] = useState<Page>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['home', 'about', 'careers', 'talent', 'contact', 'career-exam', 'career-result'].includes(hash)) {
        return hash as Page;
      }
    }
    return 'home';
  });

  const navigate = (newPage: Page, hash?: string) => {
    setPageState(newPage);
    if (typeof window !== 'undefined') {
      window.location.hash = hash ? `${newPage}#${hash}` : newPage;
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const raw = window.location.hash.replace('#', '').toLowerCase();
      const [p, subHash] = raw.split('#');
      if (['home', 'about', 'careers', 'talent', 'contact', 'career-exam', 'career-result'].includes(p)) {
        setPageState(p as Page);
        if (subHash) {
          setTimeout(() => {
            const el = document.getElementById(subHash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <NavigationContext.Provider value={{ page, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
