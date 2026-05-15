import { useState } from "react";
import type { Song } from "../data/types";

interface Props {
  song: Song;
  onComplete: (score: { correct: number; wrong: number }) => void;
}

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
}

export default function Exercise2({ song, onComplete }: Props) {
  const [inputs, setInputs] = useState<string[]>(song.words.map(() => ""));
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  function checkWords() {
    let c = 0, w = 0;
    const res = song.words.map((word, i) => {
      const val = norm(inputs[i]);
      if (!val) { w++; return false; }
      const correct = norm(word.pt);
      const isOk =
        val === correct ||
        correct.split("/").map((s) => s.trim()).some((a) => norm(a) === val) ||
        (val.length > 2 && correct.replace(/ /g, "").includes(val.replace(/ /g, "")));
      isOk ? c++ : w++;
      return isOk;
    });
    setResults(res);
    setCorrect(c);
    setWrong(w);
    setChecked(true);
  }

  return (
    <div>
      {/* Word grid */}
      <div className="bg-white border border-[#e2dfd8] rounded-2xl p-5 mb-4">
        <div className="text-xs font-semibold text-[#5a5a7a] uppercase tracking-wider mb-2">
          traduza as palavras
        </div>
        <p className="text-sm text-[#5a5a7a] mb-4">
          Escreva a tradução de cada palavra em português.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          {song.words.map((w, i) => (
            <div key={i} className="bg-[#f0ede6] border border-[#e2dfd8] rounded-xl p-3">
              <div className="font-semibold font-mono text-[15px] text-[#1a1a2e] mb-2">{w.en}</div>
              {!checked ? (
                <input
                  value={inputs[i]}
                  onChange={(e) => {
                    const newInputs = [...inputs];
                    newInputs[i] = e.target.value;
                    setInputs(newInputs);
                  }}
                  placeholder="tradução..."
                  className="w-full border border-[#e2dfd8] rounded-lg px-2 py-1.5 text-sm bg-white text-[#1a1a2e] focus:outline-none focus:border-[#5b4fcf] focus:ring-2 focus:ring-[#ede9ff]"
                />
              ) : (
                <div>
                  <div
                    className={`text-sm px-2 py-1 rounded-lg mb-1 font-medium ${
                      results[i]
                        ? "bg-[#e6f5ed] text-[#2d7a4f]"
                        : "bg-[#fdecea] text-[#c0392b]"
                    }`}
                  >
                    {results[i] ? "✓" : "✗"} {inputs[i] || "—"}
                  </div>
                  {!results[i] && (
                    <div className="text-xs text-[#5a5a7a]">→ {w.pt}</div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {checked && (
          <div className="flex gap-2 flex-wrap pt-3 border-t border-[#e2dfd8]">
            <span className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[#e6f5ed] text-[#2d7a4f]">
              ✓ {correct} certa{correct !== 1 ? "s" : ""}
            </span>
            <span className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[#fdecea] text-[#c0392b]">
              ✗ {wrong} errada{wrong !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>

      {/* Full lyrics review */}
      {checked && song.fullLyrics && (
        <div className="bg-white border border-[#e2dfd8] rounded-2xl p-5 mb-4">
          <div className="text-xs font-semibold text-[#5a5a7a] uppercase tracking-wider mb-4">
            letra completa com tradução
          </div>
          <div>
            {song.fullLyrics.map((item, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg mb-1 ${
                  i % 2 === 0 ? "bg-[#f0ede6]" : "bg-white"
                }`}
              >
                <div className="text-sm text-[#5a5a7a] italic">{item.en}</div>
                <div className="text-sm text-[#5b4fcf] font-medium mt-0.5">{item.pt}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        {!checked ? (
          <div />
        ) : null}
        <div className="ml-auto">
          {!checked ? (
            <button
              onClick={checkWords}
              className="bg-[#5b4fcf] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#4a3fba] transition-colors"
            >
              verificar →
            </button>
          ) : (
            <button
              onClick={() => onComplete({ correct, wrong })}
              className="bg-[#5b4fcf] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#4a3fba] transition-colors"
            >
              ir para discussão →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
