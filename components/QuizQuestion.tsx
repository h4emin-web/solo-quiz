"use client";

import { useState } from "react";
import { Question } from "@/lib/characters";

interface Props {
  question: Question;
  current: number;
  total: number;
  onAnswer: (index: number) => void;
}

const labelColors = ["bg-pink-100 text-pink-600", "bg-purple-100 text-purple-600", "bg-blue-100 text-blue-600", "bg-green-100 text-green-600"];

export default function QuizQuestion({ question, current, total, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const progress = ((current - 1) / total) * 100;

  function handleSelect(index: number) {
    if (selected !== null) return;
    setSelected(index);
    setTimeout(() => {
      onAnswer(index);
      setSelected(null);
    }, 400);
  }

  return (
    <div className="animate-fade-in flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-pink-500">
            Question {current} / {total}
          </span>
          <span className="text-sm text-gray-400">{Math.round(progress)}% 완료</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-pink-100 rounded-full h-2 mb-8 overflow-hidden">
          <div
            className="progress-bar-fill h-2 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question */}
        <div className="glass-card rounded-3xl p-8 shadow-xl mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              Q
            </div>
            <h2 className="text-xl font-bold text-gray-800 leading-snug">
              {question.question}
            </h2>
          </div>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                className={`option-btn w-full text-left rounded-2xl border-2 border-pink-100 bg-white px-5 py-4 flex items-center gap-4 ${
                  selected === index ? "selected" : ""
                }`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  selected === index ? "bg-white/20 text-white" : labelColors[index]
                }`}>
                  {option.label}
                </span>
                <span className={`font-medium leading-snug ${selected === index ? "text-white" : "text-gray-700"}`}>
                  {option.text}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Steps indicator */}
        <div className="flex justify-center gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i < current - 1
                  ? "w-6 bg-pink-500"
                  : i === current - 1
                  ? "w-6 bg-gradient-to-r from-pink-500 to-purple-500"
                  : "w-2 bg-pink-200"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
