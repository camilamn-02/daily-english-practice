import type { Song } from "../data/types";

interface Props {
  song: Song;
  score1: { correct: number; wrong: number };
  score2: { correct: number; wrong: number };
  topic: string;
  onGoSelect: () => void;
  onRepeat: () => void;
}

export default function DoneScreen({ song, score1, score2, topic, onGoSelect, onRepeat }: Props) {
  const total1 = score1.correct + score1.wrong;
  const total2 = score2.correct + score2.wrong;

  return (
    <div>
      <div className="bg-[#e6f5ed] border border-[#a8d8be] rounded-2xl p-6 text-center mb-4">
        <div className="text-4xl mb-3">🎉</div>
        <h2 className="text-xl font-semibold text-[#2d7a4f] mb-4">Parabéns! Prática de hoje concluída!</h2>
        <div className="text-sm text-[#2d7a4f] space-y-2 text-left max-w-xs mx-auto">
          <div className="flex justify-between py-1 border-b border-[#a8d8be]">
            <span>Música</span>
            <span className="font-medium">{song.song.split("–")[0].trim()}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-[#a8d8be]">
            <span>Lacunas</span>
            <span className="font-medium">{score1.correct}/{total1} acertos</span>
          </div>
          <div className="flex justify-between py-1 border-b border-[#a8d8be]">
            <span>Tradução</span>
            <span className="font-medium">{score2.correct}/{total2} palavras</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Tema</span>
            <span className="font-medium">{topic || "—"}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <button
          onClick={onGoSelect}
          className="border border-[#e2dfd8] bg-white text-[#1a1a2e] px-5 py-2.5 rounded-xl font-medium hover:bg-[#f0ede6] transition-colors"
        >
          ↩ escolher música
        </button>
        <button
          onClick={onRepeat}
          className="bg-[#5b4fcf] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#4a3fba] transition-colors"
        >
          ↺ repetir
        </button>
      </div>
    </div>
  );
}
