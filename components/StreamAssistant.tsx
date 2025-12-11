import React, { useState } from 'react';
import { PackImage } from '../types';
import { generateSalesPitch } from '../services/geminiService';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';

interface StreamAssistantProps {
  selectedImage: PackImage | null;
}

export const StreamAssistant: React.FC<StreamAssistantProps> = ({ selectedImage }) => {
  const [pitch, setPitch] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!selectedImage) {
      setError("Select an image to generate a pitch.");
      return;
    }

    setLoading(true);
    setError(null);
    setPitch('');

    try {
      const result = await generateSalesPitch(selectedImage.file, selectedImage.name);
      setPitch(result);
    } catch (err) {
      setError("Failed to generate pitch.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (pitch) {
      navigator.clipboard.writeText(pitch);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!selectedImage) {
    return (
      <div className="p-4 text-slate-400 text-center text-sm border-t border-slate-700 bg-slate-800/50 h-full">
        Select an image from the marquee list below to generate a sales pitch.
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-900 border-l border-slate-700 w-80 shadow-xl">
      <div className="p-4 border-b border-slate-700 bg-slate-800/80 backdrop-blur-sm">
        <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Stream Assistant
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Generate hype for: <span className="text-slate-200 font-medium">{selectedImage.name}</span>
        </p>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        <div className="relative aspect-[3/4] w-32 mx-auto rounded-lg overflow-hidden border-2 border-slate-700 shadow-lg">
          <img src={selectedImage.url} alt="Preview" className="w-full h-full object-cover" />
        </div>

        {error && (
          <div className="p-3 bg-red-900/30 border border-red-700 rounded text-xs text-red-200">
            {error}
          </div>
        )}

        {pitch && (
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-600 relative group">
            <p className="text-slate-200 text-sm leading-relaxed italic">
              "{pitch}"
            </p>
            <button
              onClick={copyToClipboard}
              className="absolute top-2 right-2 p-1.5 bg-slate-700 rounded-md hover:bg-slate-600 transition-colors opacity-0 group-hover:opacity-100"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3 text-slate-300" />}
            </button>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-800/80">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/20"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Thinking...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Pitch
            </>
          )}
        </button>
        <p className="text-[10px] text-center text-slate-500 mt-2">
          *All pitches are generated locally—no network or API key needed.
        </p>
      </div>
    </div>
  );
};
