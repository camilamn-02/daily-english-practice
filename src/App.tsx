import { useState } from "react";
import SongSelector from "./components/SongSelector";
import Exercise1 from "./components/Exercise1";
import Exercise2 from "./components/Exercise2";
import Exercise3 from "./components/Exercise3";
import DoneScreen from "./components/DoneScreen";
import { SONGS } from "./data/songs";
import type { Song } from "./data/types";

type Phase = 1 | 2 | 3 | 4;

export default function App() {
  const [songs, setSongs] = useState<Song[]>(SONGS);
  const [selectedSong, setSelectedSong] = useState(0);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [activeSong, setActiveSong] = useState<Song | null>(null);
  const [score1, setScore1] = useState({ correct: 0, wrong: 0 });
  const [score2, setScore2] = useState({ correct: 0, wrong: 0 });
  const [topic, setTopic] = useState("");

  function startSong() {
    setActiveSong(songs[selectedSong]);
    setScore1({ correct: 0, wrong: 0 });
    setScore2({ correct: 0, wrong: 0 });
    setTopic("");
    setPhase(1);
  }

  function addSong(song: Song) {
    setSongs((prev) => [...prev, song]);
    setSelectedSong(songs.length);
  }

  function goSelect() {
    setPhase(null);
    setActiveSong(null);
  }

  if (!phase || !activeSong) {
    return (
      <SongSelector
        songs={songs}
        selected={selectedSong}
        onSelect={setSelectedSong}
        onStart={startSong}
        onAddSong={addSong}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0]">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-[#1a1a2e]">daily english practice</h1>
          <p className="text-sm text-[#5a5a7a] mt-1">{activeSong.song}</p>
        </div>

        {/* Phase bar */}
        <div className="flex gap-2 mb-6">
          {[
            { n: 1, label: "1. lacunas" },
            { n: 2, label: "2. tradução" },
            { n: 3, label: "3. discussão" },
            { n: 4, label: "✓ feito" },
          ].map(({ n, label }) => (
            <div
              key={n}
              className={`flex-1 py-2 px-2 rounded-xl border text-xs text-center transition-all ${
                phase === n
                  ? "bg-[#ede9ff] text-[#5b4fcf] border-[#a89cee] font-semibold"
                  : phase > n
                  ? "bg-[#e6f5ed] text-[#2d7a4f] border-[#a8d8be]"
                  : "bg-white text-[#9090aa] border-[#e2dfd8]"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Phases */}
        {phase === 1 && (
          <Exercise1
            song={activeSong}
            onComplete={(s) => { setScore1(s); setPhase(2); }}
          />
        )}
        {phase === 2 && (
          <Exercise2
            song={activeSong}
            onComplete={(s) => { setScore2(s); setPhase(3); }}
          />
        )}
        {phase === 3 && (
          <Exercise3
            song={activeSong}
            onComplete={(t) => { setTopic(t); setPhase(4); }}
          />
        )}
        {phase === 4 && (
          <DoneScreen
            song={activeSong}
            score1={score1}
            score2={score2}
            topic={topic}
            onGoSelect={goSelect}
            onRepeat={startSong}
          />
        )}
      </div>
    </div>
  );
}
