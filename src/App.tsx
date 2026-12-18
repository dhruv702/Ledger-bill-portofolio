import { useEffect, useState } from 'react';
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

export function App() {
  const [palette, setPalette] = useState<ThemePaletteId>('monochrome');
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-palette', palette);
    root.setAttribute('data-mode', mode);
  }, [palette, mode]);

  return (
    <div className="min-h-screen selection:bg-zinc-500/30">
      <Navbar
        palette={palette}
        onPaletteChange={setPalette}
        mode={mode}
        onToggleMode={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <HeroSection />
        <MetricsStrip />
        <ShopPresetsExplorer />
        <FeatureBentoGrid />
        <InvoiceTemplatesShowcase />
        <AiAssistantSuite />
        <SecurityAndArchitecture />
      </main>
      <FooterCta />
    </div>
  );
}

export default App;
