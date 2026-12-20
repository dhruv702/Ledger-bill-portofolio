import { lazy, Suspense, useEffect, useState } from 'react';
import type { ThemeMode, ThemePaletteId } from './data/constants';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MetricsStrip } from './components/MetricsStrip';
import { ShopPresetsExplorer } from './components/ShopPresetsExplorer';
import { FeatureBentoGrid } from './components/FeatureBentoGrid';
import { InvoiceTemplatesShowcase } from './components/InvoiceTemplatesShowcase';
import { AiAssistantSuite } from './components/AiAssistantSuite';
import { SecurityAndArchitecture } from './components/SecurityAndArchitecture';
import { FooterCta } from './components/FooterCta';

const LedgerWebApp = lazy(() =>
  import('./webapp/LedgerWebApp').then((m) => ({ default: m.LedgerWebApp }))
);

export function App() {
  const [palette, setPalette] = useState<ThemePaletteId>('monochrome');
  const [mode, setMode] = useState<ThemeMode>('light');
  const [view, setView] = useState<'portfolio' | 'webapp'>(() =>
    window.location.hash === '#/app' || window.location.hash === '#app'
      ? 'webapp'
      : 'portfolio'
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-palette', palette);
    root.setAttribute('data-mode', mode);
  }, [palette, mode]);

  useEffect(() => {
    const onHashChange = () => {
      const isApp =
        window.location.hash === '#/app' || window.location.hash === '#app';
      setView(isApp ? 'webapp' : 'portfolio');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openWebApp = () => {
    window.location.hash = '#/app';
    setView('webapp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitToPortfolio = () => {
    window.location.hash = '';
    setView('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'webapp') {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-sm font-semibold">
            Loading LedgerBill Web App...
          </div>
        }
      >
        <LedgerWebApp
          mode={mode}
          onToggleMode={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
          onExitToPortfolio={exitToPortfolio}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen selection:bg-zinc-500/30">
      <Navbar
        palette={palette}
        onPaletteChange={setPalette}
        mode={mode}
        onToggleMode={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
        onOpenWebApp={openWebApp}
      />
      <main>
        <HeroSection onOpenWebApp={openWebApp} />
        <MetricsStrip />
        <ShopPresetsExplorer />
        <FeatureBentoGrid />
        <InvoiceTemplatesShowcase />
        <AiAssistantSuite />
        <SecurityAndArchitecture />
      </main>
      <FooterCta onOpenWebApp={openWebApp} />
    </div>
  );
}

export default App;
