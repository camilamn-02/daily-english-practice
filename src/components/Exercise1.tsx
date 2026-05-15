import { useState, useCallback } from "react";
import type { Song } from "../data/types";

interface BlankState {
  answer: string;
  done: boolean;
}

interface Props {
  song: Song;
  onComplete: (score: { correct: number; wrong: number }) => void;
}

export default function Exercise1({ song, onComplete }: Props) {
  const [blankStates, setBlankStates] = useState<Record<string, BlankState>>({});
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const pick = useCallback(
    (id: string, chosen: string, answer: string) => {
      setBlankStates((prev) => {
        if (prev[id]?.done) return prev;
        return { ...prev, [id]: { answer, done: true } };
      });
      if (chosen === answer) setCorrect((c) => c + 1);
      else setWrong((w) => w + 1);
    },
    []
  );

  const revealAll = () => {
    const newStates: Record<string, BlankState> = { ...blankStates };
    let extraWrong = 0;
    let counter = 0;
    song.stanzas.forEach((stanza) => {
      stanza.forEach((line) => {
        const matches = [...line.matchAll(/\{([^}]+)\}/g)];
        matches.forEach((m) => {
          const id = "b" + counter++;
          if (!newStates[id]?.done) {
            newStates[id] = { answer: m[1], done: true };
            extraWrong++;
          }
        });
      });
    });
    setBlankStates(newStates);
    setWrong((w) => w + extraWrong);
  };

  // Count total blanks
  let totalBlanks = 0;
  const renderedBlanks = new Set<string>();

  return (
    <div>
      <div className="bg-white border border-[#e2dfd8] rounded-2xl p-5 mb-4">
        <div className="text-xs font-semibold text-[#5a5a7a] uppercase tracking-wider mb-2">
          complete as lacunas — clique na resposta certa
        </div>
        <p className="text-sm text-[#5a5a7a] mb-5">
          Ouça a música e clique na palavra certa em cada lacuna.
        </p>

        <div className="text-[15px] leading-loose text-[#1a1a2e]">
          {song.stanzas.map((stanza, si) => {
            let localCounter = totalBlanks;
            const stanzaEl = (
              <div key={si} className="mb-5">
                {stanza.map((lineRaw, li) => {
                  const tokens = lineRaw.split(/(\{[^}]+\})/g);
                  const lineEl = (
                    <div key={li} className="flex flex-wrap items-center gap-1 mb-1">
                      {tokens.map((tok, ti) => {
                        if (tok.startsWith("{") && tok.endsWith("}")) {
                          const word = tok.slice(1, -1);
                          const id = "b" + localCounter++;
                          const blankCfg = song.blanks[word];
                          const isFirstOccurrence = !renderedBlanks.has(word);

                          if (blankCfg && isFirstOccurrence) {
                            renderedBlanks.add(word);
                            const state = blankStates[id];
                            const shuffledOpts = [...blankCfg.options].sort(() => 0.5 - Math.random());
                            return (
                              <span
                                key={ti}
                                className="inline-flex items-center gap-1.5 bg-[#ede9ff] border border-[#a89cee] rounded-lg px-2 py-0.5 flex-wrap"
                              >
                                <span
                                  className={`font-semibold font-mono text-xs min-w-[50px] text-center ${
                                    state?.done
                                      ? state.answer === word
                                        ? "text-[#2d7a4f]"
                                        : "text-[#5b4fcf]"
                                      : "text-[#5b4fcf]"
                                  }`}
                                >
                                  {state?.done ? state.answer : "_____"}
                                </span>
                                {!state?.done && (
                                  <span className="flex gap-1 flex-wrap">
                                    {shuffledOpts.map((opt) => (
                                      <button
                                        key={opt}
                                        onClick={() => pick(id, opt, word)}
                                        className="px-2 py-0.5 border border-[#e2dfd8] rounded-full text-xs bg-white hover:bg-[#ede9ff] hover:border-[#a89cee] hover:text-[#5b4fcf] transition-all"
                                      >
                                        {opt}
                                      </button>
                                    ))}
                                  </span>
                                )}
                                {state?.done && (
                                  <span className="flex gap-1 flex-wrap">
                                    {shuffledOpts.map((opt) => (
                                      <span
                                        key={opt}
                                        className={`px-2 py-0.5 border rounded-full text-xs pointer-events-none ${
                                          opt === word
                                            ? "bg-[#e6f5ed] border-[#a8d8be] text-[#2d7a4f]"
                                            : opt === blankStates[id]?.answer && opt !== word
                                            ? "bg-[#fdecea] border-[#f0b0aa] text-[#c0392b]"
                                            : "opacity-40 bg-white border-[#e2dfd8]"
                                        }`}
                                      >
                                        {opt}
                                      </span>
                                    ))}
                                  </span>
                                )}
                              </span>
                            );
                          } else {
                            return (
                              <span key={ti} className="whitespace-pre-wrap">
                                {word}
                              </span>
                            );
                          }
                        } else {
                          return tok ? (
                            <span key={ti} className="whitespace-pre-wrap">
                              {tok}
                            </span>
                          ) : null;
                        }
                      })}
                    </div>
                  );
                  return lineEl;
                })}
              </div>
            );
            totalBlanks = localCounter;
            return stanzaEl;
          })}
        </div>

        <div className="flex gap-2 items-center flex-wrap mt-4 pt-4 border-t border-[#e2dfd8]">
          <span className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[#e6f5ed] text-[#2d7a4f]">
            ✓ {correct} certa{correct !== 1 ? "s" : ""}
          </span>
          <span className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[#fdecea] text-[#c0392b]">
            ✗ {wrong} errada{wrong !== 1 ? "s" : ""}
          </span>
          <button
            onClick={revealAll}
            className="text-xs text-[#5b4fcf] underline cursor-pointer ml-1"
          >
            revelar tudo
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => onComplete({ correct, wrong })}
          className="bg-[#5b4fcf] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#4a3fba] transition-colors"
        >
          ir para tradução →
        </button>
      </div>
    </div>
  );
}
