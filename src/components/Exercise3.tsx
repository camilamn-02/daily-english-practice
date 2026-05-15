import { useState, useRef } from "react";
import type { Song, Topic } from "../data/types";

interface Props {
  song: Song;
  onComplete: (topic: string) => void;
}

export default function Exercise3({ song, onComplete }: Props) {
  const [usedTopics, setUsedTopics] = useState<number[]>([]);
  const [topicIdx, setTopicIdx] = useState<number>(() => Math.floor(Math.random() * song.topics.length));
  const [answers, setAnswers] = useState<string[]>(["", "", "", ""]);
  const [feedbacks, setFeedbacks] = useState<Record<number, { text: string; type: "ok" | "warn" | "err" }>>({});
  const [loading, setLoading] = useState<Record<number, boolean>>({});

  const topic: Topic = song.topics[topicIdx];

  function pickNewTopic() {
    let avail = song.topics.map((_, i) => i).filter((i) => !usedTopics.includes(i) && i !== topicIdx);
    if (avail.length === 0) avail = song.topics.map((_, i) => i).filter((i) => i !== topicIdx);
    const idx = avail[Math.floor(Math.random() * avail.length)];
    setUsedTopics((prev) => [...prev, topicIdx]);
    setTopicIdx(idx);
    setAnswers(["", "", "", ""]);
    setFeedbacks({});
  }

  async function checkAnswer(i: number) {
    const answer = answers[i].trim();
    if (!answer) { alert("Escreva uma resposta primeiro."); return; }
    setLoading((prev) => ({ ...prev, [i]: true }));

    const prompt = `You are a warm English teacher for a beginner (A1/A2) student.
Question: "${topic.questions[i]}"
Student's answer: "${answer}"

Give brief feedback in Brazilian Portuguese (max 50 words):
- Start with: "✓ Boa resposta!" or "⚠️ Quase lá!" or "❌ Vamos melhorar!"
- Say what was good, then one improvement tip.
- If needed show a corrected version: Melhor seria: '...'
Be encouraging.`;

    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 200,
          system: "You are a warm English teacher. Reply in Brazilian Portuguese. Be brief and encouraging.",
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await resp.json();
      const text = data.content?.filter((b: any) => b.type === "text").map((b: any) => b.text).join("") || "Erro ao corrigir.";
      const type = text.startsWith("✓") ? "ok" : text.startsWith("⚠") ? "warn" : "err";
      setFeedbacks((prev) => ({ ...prev, [i]: { text, type } }));
    } catch {
      setFeedbacks((prev) => ({ ...prev, [i]: { text: "Erro ao corrigir. Tente novamente.", type: "err" } }));
    }
    setLoading((prev) => ({ ...prev, [i]: false }));
  }

  return (
    <div>
      {/* Topic banner */}
      <div className="bg-gradient-to-br from-[#ede9ff] to-[#e6f5ed] border border-[#a89cee] rounded-2xl p-5 mb-4">
        <div className="text-xs font-semibold text-[#5b4fcf] uppercase tracking-wider mb-1">today's topic</div>
        <div className="text-xl font-semibold text-[#1a1a2e] mb-1">{topic.en}</div>
        <div className="text-sm text-[#5a5a7a]">{topic.pt}</div>
      </div>

      {/* Questions */}
      <div className="mb-4">
        {topic.questions.map((q, i) => (
          <div key={i} className="border border-[#e2dfd8] rounded-2xl overflow-hidden mb-3">
            <div className="px-4 py-3 bg-[#f0ede6] text-sm font-medium text-[#1a1a2e]">
              <span className="inline-block bg-[#ede9ff] text-[#5b4fcf] rounded-lg px-2 py-0.5 text-xs font-semibold mr-2">{i + 1}</span>
              {q}
            </div>
            <div className="px-4 py-3 bg-white">
              <textarea
                value={answers[i]}
                onChange={(e) => {
                  const newAnswers = [...answers];
                  newAnswers[i] = e.target.value;
                  setAnswers(newAnswers);
                }}
                rows={2}
                placeholder="Write your answer in English..."
                className="w-full border border-[#e2dfd8] rounded-xl px-3 py-2 text-sm font-sans resize-none bg-white text-[#1a1a2e] focus:outline-none focus:border-[#5b4fcf] focus:ring-2 focus:ring-[#ede9ff]"
              />
              <div className="mt-2">
                <button
                  onClick={() => checkAnswer(i)}
                  disabled={loading[i]}
                  className="bg-[#5b4fcf] text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#4a3fba] transition-colors disabled:opacity-60"
                >
                  {loading[i] ? "corrigindo..." : "corrigir resposta ↗"}
                </button>
              </div>
              {feedbacks[i] && (
                <div
                  className={`mt-2 px-3 py-2.5 rounded-xl text-sm leading-relaxed border ${
                    feedbacks[i].type === "ok"
                      ? "bg-[#e6f5ed] text-[#2d7a4f] border-[#a8d8be]"
                      : feedbacks[i].type === "warn"
                      ? "bg-[#fff3e0] text-[#b8610a] border-[#f5c585]"
                      : "bg-[#fdecea] text-[#c0392b] border-[#f0b0aa]"
                  }`}
                >
                  {feedbacks[i].text}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Vocabulary */}
      <div className="bg-white border border-[#e2dfd8] rounded-2xl p-5 mb-4">
        <div className="text-xs font-semibold text-[#5a5a7a] uppercase tracking-wider mb-3">vocabulário útil</div>
        <div className="grid grid-cols-2 gap-2">
          {topic.vocab.map((v, i) => (
            <div key={i} className="bg-[#f0ede6] rounded-xl px-3 py-2">
              <div className="text-sm font-semibold text-[#1a1a2e]">{v.en}</div>
              <div className="text-xs text-[#5a5a7a] mt-0.5">{v.pt}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={pickNewTopic}
          className="border border-[#e2dfd8] bg-white text-[#1a1a2e] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#f0ede6] transition-colors"
        >
          🔀 outro tema
        </button>
        <button
          onClick={() => onComplete(topic.en)}
          className="bg-[#5b4fcf] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#4a3fba] transition-colors"
        >
          terminar o dia ✓
        </button>
      </div>
    </div>
  );
}
