import { useState } from "react";
import type { Song } from "../data/types";

interface Props {
  songs: Song[];
  selected: number;
  onSelect: (i: number) => void;
  onStart: () => void;
  onAddSong: (song: Song) => void;
}

export default function SongSelector({ songs, selected, onSelect, onStart, onAddSong }: Props) {
  const [lyricsInput, setLyricsInput] = useState("");
  const [info, setInfo] = useState("");

  function requestSetup() {
    if (lyricsInput.trim().length < 30) {
      setInfo("Cole a letra completa da música.");
      return;
    }
    setInfo("Cole a letra no chat com o Claude e peça para gerar os exercícios com SETUP_LYRICS_APP::");
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center py-6">
          <h1 className="text-3xl font-bold text-[#1a1a2e]">🎵 daily english practice</h1>
          <p className="text-sm text-[#5a5a7a] mt-2">Escolha a música de hoje e clique em começar.</p>
        </div>

        {/* Song cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {songs.map((s, i) => {
            const parts = s.song.split("–");
            return (
              <div
                key={i}
                onClick={() => onSelect(i)}
                className={`bg-white border-2 rounded-2xl p-4 cursor-pointer transition-all ${
                  i === selected
                    ? "border-[#5b4fcf] bg-[#ede9ff]"
                    : "border-[#e2dfd8] hover:border-[#a89cee] hover:bg-[#ede9ff]"
                }`}
              >
                <div className="font-semibold text-[#1a1a2e]">{parts[0].trim()}</div>
                <div className="text-sm text-[#5a5a7a] mt-1">{(parts[1] || "").trim()}</div>
                <span className="inline-block mt-2 text-xs bg-[#e6f5ed] text-[#2d7a4f] rounded-md px-2 py-0.5 font-medium">
                  pronto
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end mb-5">
          <button
            onClick={onStart}
            className="bg-[#5b4fcf] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#4a3fba] transition-colors"
          >
            começar →
          </button>
        </div>

        {/* Add song */}
        <div className="bg-white border border-[#e2dfd8] rounded-2xl p-5">
          <div className="text-xs font-semibold text-[#5a5a7a] uppercase tracking-wider mb-2">
            adicionar nova música
          </div>
          <p className="text-sm text-[#5a5a7a] mb-3">
            Cole a letra e clique em gerar. A IA configura os exercícios automaticamente.
          </p>
          <textarea
            value={lyricsInput}
            onChange={(e) => setLyricsInput(e.target.value)}
            placeholder="Cole aqui a letra completa..."
            className="w-full min-h-[120px] border border-[#e2dfd8] rounded-xl p-3 text-sm font-mono bg-white text-[#1a1a2e] resize-y focus:outline-none focus:border-[#5b4fcf] focus:ring-2 focus:ring-[#ede9ff]"
          />
          <div className="mt-3 flex justify-end">
            <button
              onClick={requestSetup}
              className="bg-[#5b4fcf] text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-[#4a3fba] transition-colors"
            >
              gerar exercícios ✨
            </button>
          </div>
          {info && (
            <div className="mt-3 bg-[#ede9ff] border border-[#a89cee] rounded-xl p-3 text-sm text-[#5b4fcf]">
              {info}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
