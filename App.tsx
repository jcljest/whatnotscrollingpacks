import React, { useState, useEffect } from 'react';
import { Marquee } from './components/Marquee';
import { ControlPanel } from './components/ControlPanel';
import { StreamAssistant } from './components/StreamAssistant';
import { AppSettings, PackImage, DEFAULT_PACK_IMAGES } from './types';
import { Menu, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [images, setImages] = useState<PackImage[]>(DEFAULT_PACK_IMAGES);
  const [selectedImage, setSelectedImage] = useState<PackImage | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);
  
  const [settings, setSettings] = useState<AppSettings>({
    scrollSpeed: 50, // Arbitrary visual value 0-100
    animationDuration: 30, // Actual CSS duration in seconds
    itemHeight: 350,
    gap: 20,
    backgroundColor: '#0f172a',
    showControls: true,
    chromaKeyMode: false
  });

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Helper to allow toggling controls with a keyboard shortcut for clean recording
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'h' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        updateSettings({ showControls: !settings.showControls });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.showControls]);

  return (
    <div 
      className="h-screen w-screen flex flex-col overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: settings.backgroundColor }}
    >
      {/* Top Bar (Optional Branding) */}
      <header className={`flex-none p-4 flex justify-between items-center transition-opacity duration-300 ${settings.showControls ? 'opacity-100' : 'opacity-0 h-0 p-0 overflow-hidden'}`}>
        <div className="flex items-center gap-2">
            <div className="bg-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="font-bold text-white text-lg">W</span>
            </div>
            <h1 className="text-xl font-bold text-slate-100 tracking-tight">Pack<span className="text-indigo-400">Showcase</span></h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-400">
             <span className="hidden md:inline">Press <kbd className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 font-mono text-xs">Ctrl+H</kbd> to toggle UI</span>
             <a href="https://whatnot.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                whatnot.com <ExternalLink className="w-3 h-3" />
             </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative flex items-center justify-center">
        {/* The Marquee Display */}
        <div className="w-full">
            <Marquee 
                images={images} 
                settings={settings} 
                isPaused={isPaused} 
                onImageClick={(img) => {
                    setSelectedImage(img);
                    if (!showAssistant) setShowAssistant(true);
                }}
            />
        </div>

        {/* Floating Sidebar for Assistant */}
        <div className={`absolute top-0 right-0 bottom-0 z-30 transform transition-transform duration-300 ease-in-out shadow-2xl ${showAssistant ? 'translate-x-0' : 'translate-x-full'}`}>
             <StreamAssistant selectedImage={selectedImage} />
             {/* Toggle handle for sidebar if controls are hidden or just for ease */}
             <button 
                onClick={() => setShowAssistant(!showAssistant)}
                className="absolute top-1/2 -left-8 transform -translate-y-1/2 bg-slate-800 p-2 rounded-l-lg border-y border-l border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 shadow-xl"
             >
                 <Menu className="w-4 h-4" />
             </button>
        </div>
      </main>

      {/* Bottom Control Panel */}
      <footer className={`flex-none transition-transform duration-300 ${settings.showControls ? 'translate-y-0' : 'translate-y-full'}`}>
        <ControlPanel 
            settings={settings} 
            updateSettings={updateSettings} 
            images={images} 
            setImages={setImages}
            isPaused={isPaused}
            setIsPaused={setIsPaused}
            onToggleAssistant={() => setShowAssistant(!showAssistant)}
            showAssistant={showAssistant}
        />
      </footer>
    </div>
  );
};

export default App;