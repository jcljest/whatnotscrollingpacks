import React, { useRef } from 'react';
import { Settings, Upload, Play, Pause, X, Trash2, Monitor } from 'lucide-react';
import { AppSettings, PackImage } from '../types';

interface ControlPanelProps {
  settings: AppSettings;
  updateSettings: (s: Partial<AppSettings>) => void;
  images: PackImage[];
  setImages: React.Dispatch<React.SetStateAction<PackImage[]>>;
  isPaused: boolean;
  setIsPaused: (p: boolean) => void;
  onToggleAssistant: () => void;
  showAssistant: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  updateSettings,
  images,
  setImages,
  isPaused,
  setIsPaused,
  onToggleAssistant,
  showAssistant
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newImages: PackImage[] = Array.from(e.target.files).map((file) => ({
        id: crypto.randomUUID(),
        url: URL.createObjectURL(file),
        file,
        name: file.name.split('.')[0],
      }));
      setImages((prev) => [...prev, ...newImages]);
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const toggleChroma = () => {
    const newMode = !settings.chromaKeyMode;
    updateSettings({
      chromaKeyMode: newMode,
      backgroundColor: newMode ? '#00ff00' : '#0f172a'
    });
  };

  return (
    <div className="bg-slate-800 border-t border-slate-700 p-4 md:p-6 shadow-2xl relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-6 items-start xl:items-center justify-between">
        
        {/* Playback & Upload Controls */}
        <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-lg transition-transform active:scale-95"
            title={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? <Play className="w-6 h-6 fill-current" /> : <Pause className="w-6 h-6 fill-current" />}
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors border border-slate-600"
          >
            <Upload className="w-4 h-4" />
            <span>Add Packs</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
          />
          
          <button
             onClick={onToggleAssistant}
             className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors border ${showAssistant ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600'}`}
          >
            <Settings className="w-4 h-4" />
            <span>AI Assistant</span>
          </button>

          <button
             onClick={toggleChroma}
             className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors border ${settings.chromaKeyMode ? 'bg-green-600 text-white border-green-500' : 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600'}`}
             title="Green Screen Background for OBS"
          >
            <Monitor className="w-4 h-4" />
            <span>{settings.chromaKeyMode ? 'Chroma On' : 'Chroma Off'}</span>
          </button>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full xl:flex-1 xl:max-w-2xl bg-slate-900/50 p-4 rounded-xl border border-slate-700">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-400">
                <span>Speed</span>
                <span>{Math.round(60 - settings.animationDuration)}</span> 
              </div>
              <input
                type="range"
                min="5"
                max="120"
                step="5"
                // Reverse logic for slider: Left = Slow (High duration), Right = Fast (Low duration)
                value={125 - settings.animationDuration} 
                onChange={(e) => updateSettings({ animationDuration: 125 - parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-400">
                <span>Size</span>
                <span>{settings.itemHeight}px</span>
              </div>
              <input
                type="range"
                min="100"
                max="600"
                step="10"
                value={settings.itemHeight}
                onChange={(e) => updateSettings({ itemHeight: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-400">
                <span>Gap</span>
                <span>{settings.gap}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={settings.gap}
                onChange={(e) => updateSettings({ gap: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
        </div>

        {/* Color Picker (Only if chroma off) */}
        {!settings.chromaKeyMode && (
           <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-lg border border-slate-700">
              <span className="text-xs font-medium text-slate-400">BG</span>
              <input
                type="color"
                value={settings.backgroundColor}
                onChange={(e) => updateSettings({ backgroundColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
              />
           </div>
        )}
      </div>

      {/* Mini Image Manager */}
      <div className="mt-6 border-t border-slate-700 pt-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Active Packs ({images.length})</p>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {images.map((img) => (
            <div key={img.id} className="relative group flex-shrink-0 w-16 h-20">
              <img src={img.url} className="w-full h-full object-cover rounded border border-slate-600 opacity-70 group-hover:opacity-100 transition-opacity" />
              <button
                onClick={() => removeImage(img.id)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {images.length === 0 && (
            <span className="text-sm text-slate-500 italic">No packs added. Upload some images to get started.</span>
          )}
        </div>
      </div>
    </div>
  );
};