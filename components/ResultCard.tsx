"use client";

import { useState, useEffect } from "react";
import { Character, Gender, maleCharacters, femaleCharacters } from "@/lib/characters";

interface Props {
  character: Character;
  scores: Record<string, number>;
  gender: Gender;
  onRetry: () => void;
}

export default function ResultCard({ character, scores, gender, onRetry }: Props) {
  const [imgSrc, setImgSrc] = useState<string>("");
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const characters = gender === "male" ? maleCharacters : femaleCharacters;
  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const maxScore = sortedScores[0][1];

  useEffect(() => {
    const encoded = encodeURIComponent(
      character.imagePrompt + ", solo tv show, Korean, photorealistic, high quality"
    );
    setImgSrc(
      `https://image.pollinations.ai/prompt/${encoded}?width=512&height=512&nologo=true&seed=42`
    );
  }, [character.imagePrompt]);

  function handleShare() {
    const text = `나는 솔로 캐릭터 테스트 결과: ${character.name} (${character.position}) 나는 어떤 캐릭터일까요? 테스트해보세요!`;
    if (navigator.share) {
      navigator.share({ title: "나는 솔로 캐릭터 테스트", text });
    } else {
      navigator.clipboard.writeText(text).then(() => alert("결과가 클립보드에 복사됐어요!"));
    }
  }

  return (
    <div className="animate-fade-in min-h-screen px-4 py-10 flex flex-col items-center">
      <div className="w-full max-w-lg">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-block bg-pink-100 text-pink-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            테스트 완료!
          </div>
          <h1 className="text-2xl font-bold text-gray-700 mb-1">당신과 가장 닮은 솔로는</h1>
          <h2 className="text-5xl font-black gradient-text">{character.name}</h2>
          <p className="text-gray-500 mt-2 text-lg">{character.position}</p>
        </div>

        {/* Image card */}
        <div className="glass-card rounded-3xl shadow-xl overflow-hidden mb-6">
          <div
            className="relative w-full"
            style={{ background: `${character.color}15`, minHeight: 320 }}
          >
            {/* Decorative bg circle */}
            <div
              className="absolute inset-0 flex items-center justify-center opacity-5 text-[300px] select-none pointer-events-none"
              aria-hidden
            >
              ♡
            </div>

            {/* Character image from Pollinations AI */}
            {imgSrc && !imgError ? (
              <div className="relative flex items-center justify-center p-6" style={{ minHeight: 320 }}>
                {!imgLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full border-4 border-pink-300 border-t-pink-600 animate-spin" />
                    <p className="text-gray-400 text-sm">캐릭터 이미지 생성 중...</p>
                  </div>
                )}
                <img
                  src={imgSrc}
                  alt={`${character.name} 캐릭터 이미지`}
                  className={`w-64 h-64 object-cover rounded-2xl shadow-lg transition-opacity duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              <div className="flex items-center justify-center" style={{ minHeight: 320 }}>
                <div
                  className="w-40 h-40 rounded-full flex items-center justify-center text-7xl shadow-lg"
                  style={{ background: `${character.color}20`, border: `3px solid ${character.color}40` }}
                >
                  {gender === "male" ? "👨" : "👩"}
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {character.traits.map((trait) => (
                <span
                  key={trait}
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: character.color }}
                >
                  {trait}
                </span>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed text-[15px]">{character.description}</p>
          </div>
        </div>

        {/* Score breakdown */}
        <div className="glass-card rounded-3xl p-6 shadow-lg mb-6">
          <h3 className="font-bold text-gray-700 mb-4 text-lg">캐릭터 적합도</h3>
          <div className="space-y-3">
            {sortedScores.map(([name, score], i) => {
              const char = characters[name];
              const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
              return (
                <div key={name} className="flex items-center gap-3">
                  <div className="w-12 text-sm font-semibold text-gray-600 flex-shrink-0 flex items-center gap-1">
                    {i === 0 && <span>🥇</span>}
                    {name}
                  </div>
                  <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-3 rounded-full transition-all duration-700 animate-slide-in"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: char?.color ?? "#db2777",
                        animationDelay: `${i * 80}ms`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-500 w-10 text-right">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onRetry}
            className="flex-1 py-4 rounded-2xl border-2 border-pink-200 text-pink-600 font-bold hover:bg-pink-50 transition-colors"
          >
            다시 하기
          </button>
          <button
            onClick={handleShare}
            className="flex-1 py-4 rounded-2xl text-white font-bold transition-all hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #db2777, #9333ea)" }}
          >
            결과 공유하기
          </button>
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          이미지는 AI로 생성됩니다 (Pollinations AI)
        </p>
      </div>
    </div>
  );
}
