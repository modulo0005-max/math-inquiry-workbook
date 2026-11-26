import React from 'react';
import { ShieldCheck, Sparkles, ArrowRight, BookOpen, AlertTriangle, ExternalLink } from 'lucide-react';

export default function IntroTab({ onStartExplore }) {
  const principles = [
    { num: 1, title: '동아리 실제 경험에서 확장', desc: '네 활동을 무리하게 한 보고서에 다 넣지 않고, 직접 경험한 하나의 활동·조작·의문에서 깊이 확장합니다.' },
    { num: 2, title: '실제 수학 사용', desc: '진로 분야 이름만 바꾸는 형식적 융합을 지양하고, 수학적 정의·계산·도식·증명을 실제로 사용하여 답합니다.' },
    { num: 3, title: '순수수학 독립 경로 인정', desc: '진로 미정이거나 수학 자체에 대한 관심도 훌륭한 탐구입니다. 억지 진로 연결 없이 학문적 호기심을 인정합니다.' },
    { num: 4, title: '실제 자료와 가상 모형 구분', desc: '실제 공식 데이터, 가상 수치, 단순화한 모형을 명확히 구분하고 모형 결과를 현장 효과로 과장하지 않습니다.' },
    { num: 5, title: '직접 계산·작도·증명·검증', desc: 'AI와 대화했다는 사실만으로 탐구가 끝나지 않습니다. 계산, 표, 도식, 코드 검증 등 핵심 증거를 학생이 직접 만듭니다.' },
    { num: 6, title: '가설 기각과 실패의 가치', desc: '예상과 다른 결과나 검증 실패도 정당한 근거가 있으면 소중한 학문적 성과입니다. 억지 성공 서사를 꾸미지 않습니다.' },
    { num: 7, title: '중심 역량 2~3개 집중', desc: '모든 역량을 다 넣으려 하지 않고, 이번 탐구에서 구체적으로 발휘된 2~3개 역량과 실제 행동 근거를 제시합니다.' },
    { num: 8, title: '교사 평가와 학생 질문의 구분', desc: '보고서 본문은 학생이 자신의 활동을 설명하는 글입니다. 교사 평가문처럼 "탁월한 역량을 보임"으로 쓰지 않습니다.' },
    { num: 9, title: '고정 비율 강제 금지', desc: '‘교과 70% : 진로 30%’ 같은 임의의 고정 비율은 대학의 공식 기준이 아니며 본 워크북에서도 강제하지 않습니다.' },
    { num: 10, title: '출처의 정직성', desc: '장식용 참고문헌을 넣지 않으며, 실제로 열어 읽고 확인한 자료와 AI가 제안했으나 미확인한 후보를 엄격히 분리합니다.' },
    { num: 11, title: '보고서와 특기사항의 구분', desc: '본 웹앱의 산출물은 학생의 탐구보고서입니다. 학생부 특기사항 문구를 기계적으로 자동 생성하지 않습니다.' },
    { num: 12, title: '규정과 확인 범위 준수', desc: '본 문서는 기재 여부를 판정하는 규정집이 아니며, 최종 교육적 확인과 평가는 교사의 관찰 기록을 바탕으로 합니다.' },
  ];

  const steps = [
    { step: '01', title: '🧭 주제 탐색 & 가이드 질문 도출', desc: '70개 주제 중 내 경험과 맞는 주제를 선택하고 세부 질문과 진로 연계를 결합한 맞춤형 탐구 가이드 질문을 원클릭 복사합니다.' },
    { step: '02', title: '💬 인공지능 튜터와 단계별 심화 탐구', desc: '인공지능 튜터와 단계별 문답을 나누며 작은 수치 손계산과 반례 검증을 거친 후, 대화 끝에 [A4 보고서 양식 질문]을 복사해 전송합니다.' },
    { step: '03', title: '📝 A4 보고서 작성 & PDF 출력', desc: '정리된 탐구 내용을 [A4 보고서 작성·출력] 탭에 불러오거나 붙여넣으면, 1~6 필수 목차에 맞추어 즉시 A4 PDF로 출력됩니다.' },
  ];

  return (
    <div className="max-w-screen-xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Hero Editorial Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white border border-[rgba(47,45,45,0.14)] p-8 sm:p-12 shadow-paper-md">
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#fdf8ea] border border-[#e0a951]/40 text-[#8a5a12] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#e0a951]" />
              <span>비아고등학교 수학동아리 탐구 가이드</span>
            </span>
            <span className="font-pen text-xl text-[#d02e2e] -rotate-2">
              ✎ 수리 탐구로 완성하는 A4 보고서
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-[#2f2d2d] tracking-tight leading-snug">
            동아리 수학 활동 경험에서 시작하는<br />
            <span className="text-[#d02e2e] underline decoration-[#d02e2e30] decoration-wavy underline-offset-8">
              수학적 탐구와 A4 정규 보고서
            </span>
          </h2>

          <p className="text-[#2f2d2db8] text-sm sm:text-base leading-relaxed">
            다익스트라, 크루스칼, 종이접기 삼차방정식, 매듭이론의 4대 활동과 30개 그래프 확장 주제(총 70개)를 기반으로,
            복잡한 웹 서식 작성 대신 <strong>인공지능 튜터와의 단계별 문답과 손계산 검증을 거쳐 학교 공식 A4 탐구보고서를 체계적으로 완성</strong>할 수 있도록 지원합니다.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onStartExplore}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#d02e2e] hover:bg-[#b32323] font-bold text-sm text-white shadow-paper-sm transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>70개 탐구 주제 둘러보기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://gemini.google.com/app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-[#fdf8ea] hover:bg-[#f6eed2] border border-[#e0a951]/40 font-bold text-sm text-[#8a5a12] transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>Gemini 대화창 열기</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Decorative corner element */}
        <div className="absolute top-4 right-6 hidden lg:block opacity-10 select-none pointer-events-none">
          <span className="text-9xl font-black text-[#2f2d2d]">∫</span>
        </div>
      </div>

      {/* 학습 흐름 안내 (EduTutor 3단계 패스트트랙) */}
      <div className="space-y-5">
        <div className="flex items-baseline justify-between">
          <div>
            <h3 className="text-xl font-black text-[#2f2d2d] flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-[#d02e2e]" />
              <span>탐구보고서 작성 3단계 프로세스</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#2f2d2db8] mt-1">
              ‘주제 탐색 및 가이드 질문 선택 → 튜터 대화 및 손계산 검증 → A4 보고서 작성 및 인쇄’의 3단계를 거칩니다.
            </p>
          </div>
          <span className="font-pen text-xl text-[#8a5a12] hidden sm:inline rotate-1">
            복잡한 입력 없이 3단계로 끝내요 ✎
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((st, idx) => (
            <div key={st.step} className="paper-card p-5 relative flex flex-col justify-between shadow-paper-sm">
              <div>
                <span className="text-xs font-mono font-black text-[#8a5a12] bg-[#fdf8ea] border border-[#e0a951]/40 px-2.5 py-0.5 rounded-full inline-block mb-2">
                  단계 {st.step}
                </span>
                <h4 className="text-sm font-bold text-[#2f2d2d] mb-1.5 leading-snug">{st.title}</h4>
                <p className="text-xs text-[#2f2d2db8] leading-relaxed">{st.desc}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10">
                  <div className="w-7 h-7 rounded-full bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] flex items-center justify-center text-[#8a5a12] text-xs font-bold shadow-paper-sm">
                    ➔
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI 활용과 학생 직접 수행의 구분 원칙 */}
      <div className="bg-[#fffdf5] border border-[rgba(47,45,45,0.14)] rounded-3xl p-6 sm:p-8 space-y-5 shadow-paper-sm">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-[#fdf8ea] border border-[#e0a951]/40 text-[#8a5a12] rounded-2xl shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base sm:text-lg font-black text-[#2f2d2d]">
                중요 원칙: AI 활용과 학생 직접 수행의 정직한 구분
              </h3>
              <span className="font-pen text-lg text-[#d02e2e] -rotate-1 hidden sm:inline">
                꼭 지켜주세요!
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#2f2d2db8] mt-1 leading-relaxed">
              대학 학생부종합전형 및 동아리 평가에서 가장 중요한 것은 <strong>‘학생이 실제로 무엇을 이해하고 직접 행했는가’</strong>입니다.
              AI에게 정답 보고서를 써달라고 요구하지 마세요. 본 시스템의 프롬프트는 학생의 자발적 계산과 논증을 유도하도록 정교하게 설계되었습니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="bg-white rounded-2xl p-5 border border-[rgba(47,45,45,0.12)] shadow-paper-sm">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-300 inline-block mb-3">
              ✓ 학생이 직접 해야 하는 일
            </span>
            <ul className="text-xs text-[#2f2d2d] space-y-2 list-disc pl-4 leading-relaxed">
              <li>실제 수치 대입 및 단계별 표 손계산 / 그래프 작도</li>
              <li>공식 자료(기관, URL, 기준일) 직접 확인 및 단위 검토</li>
              <li>작은 반례 찾기 및 가설 검증 결과의 한계 서술</li>
              <li>자신이 실제로 이해한 언어로 개념을 설명하기</li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[rgba(47,45,45,0.12)] shadow-paper-sm">
            <span className="text-xs font-bold text-[#d02e2e] bg-[#fdf2f2] px-2.5 py-1 rounded-full border border-[#d02e2e]/30 inline-block mb-3">
              ✕ 절대 하지 말아야 할 일
            </span>
            <ul className="text-xs text-[#2f2d2d] space-y-2 list-disc pl-4 leading-relaxed">
              <li>하지도 않은 가상 실험이나 측정값을 실제처럼 쓰기</li>
              <li>실제 없었던 동료 토의나 오류 극복 서사를 조작하기</li>
              <li>확인하지 않은 허위 논문/도서 출처를 AI로부터 복사해 넣기</li>
              <li>단순 진로 키워드만 나열한 억지 융합 시도</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 12대 교육적 고정 원칙 카드 그리드 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-[#2f2d2d] flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-[#d02e2e]" />
            <span>동아리 수학 탐구 12대 원칙</span>
          </h3>
          <span className="text-xs font-bold text-[#8a5a12] bg-[#fdf8ea] px-2.5 py-0.5 rounded-full border border-[#e0a951]/40">
            본 지시서 1장 확정 원칙
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {principles.map((p) => (
            <div key={p.num} className="paper-card p-4 hover:-translate-y-0.5 transition-transform">
              <div className="flex items-center space-x-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                  {p.num}
                </span>
                <h4 className="text-sm font-bold text-[#2f2d2d]">{p.title}</h4>
              </div>
              <p className="text-xs text-[#2f2d2db8] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
