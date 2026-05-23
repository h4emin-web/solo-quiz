"use client";

import { useState } from "react";
import GenderSelect from "@/components/GenderSelect";
import QuizQuestion from "@/components/QuizQuestion";
import ResultCard from "@/components/ResultCard";
import { Gender, questions, calculateResult, Character } from "@/lib/characters";

type Screen = "gender" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("gender");
  const [gender, setGender] = useState<Gender>("male");
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<{
    character: Character;
    scores: Record<string, number>;
  } | null>(null);

  function handleGenderSelect(g: Gender) {
    setGender(g);
    setAnswers([]);
    setScreen("quiz");
  }

  function handleAnswer(index: number) {
    const newAnswers = [...answers, index];
    setAnswers(newAnswers);

    if (newAnswers.length === questions.length) {
      const res = calculateResult(gender, newAnswers);
      setResult(res);
      setScreen("result");
    }
  }

  function handleRetry() {
    setAnswers([]);
    setResult(null);
    setScreen("gender");
  }

  const currentQuestion = screen === "quiz" ? questions[answers.length] : null;

  return (
    <main
      className="min-h-screen relative"
      style={{
        background: "linear-gradient(135deg, #fdf2f8 0%, #f5f3ff 50%, #eff6ff 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="fixed top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #f9a8d4, transparent)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="fixed bottom-0 left-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #c4b5fd, transparent)",
          transform: "translate(-30%, 30%)",
        }}
      />

      {screen === "gender" && <GenderSelect onSelect={handleGenderSelect} />}

      {screen === "quiz" && currentQuestion && (
        <QuizQuestion
          key={answers.length}
          question={currentQuestion}
          current={answers.length + 1}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {screen === "result" && result && (
        <ResultCard
          character={result.character}
          scores={result.scores}
          gender={gender}
          onRetry={handleRetry}
        />
      )}
    </main>
  );
}
