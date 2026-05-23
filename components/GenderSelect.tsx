"use client";

import { Gender } from "@/lib/characters";

interface Props {
  onSelect: (gender: Gender) => void;
}

export default function GenderSelect({ onSelect }: Props) {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center min-h-screen px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-block bg-pink-100 text-pink-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
          나는 솔로 캐릭터 테스트
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          <span className="gradient-text">나는 솔로</span>에서<br />
          나는 어떤 캐릭터일까?
        </h1>
        <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed">
          7가지 질문을 통해 당신이 나는 솔로에 출연한다면<br />
          어떤 캐릭터와 가장 잘 어울리는지 알아보세요!
        </p>
      </div>

      <div className="glass-card rounded-3xl p-8 w-full max-w-md shadow-xl">
        <p className="text-center text-gray-600 font-medium mb-6 text-lg">
          성별을 선택해주세요
        </p>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onSelect("male")}
            className="group relative overflow-hidden rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 text-center hover:border-blue-400 hover:bg-blue-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-5xl mb-3">👨</div>
            <div className="font-bold text-blue-700 text-xl mb-1">남자</div>
            <div className="text-blue-500 text-sm">
              영수·영호·영식<br />영철·광수·상철
            </div>
          </button>
          <button
            onClick={() => onSelect("female")}
            className="group relative overflow-hidden rounded-2xl border-2 border-pink-200 bg-pink-50 p-6 text-center hover:border-pink-400 hover:bg-pink-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-5xl mb-3">👩</div>
            <div className="font-bold text-pink-700 text-xl mb-1">여자</div>
            <div className="text-pink-500 text-sm">
              영자·옥순·순자<br />영숙·정숙·현숙
            </div>
          </button>
        </div>
      </div>

      <p className="text-gray-400 text-sm mt-8">총 7문항 · 약 2분 소요</p>
    </div>
  );
}
