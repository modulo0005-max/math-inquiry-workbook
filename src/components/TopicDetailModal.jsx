import React, { useState } from 'react';
import { Copy, Check, ExternalLink, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, Sparkles, HelpCircle, FileText, BookOpen } from 'lucide-react';
import { generateStandalonePrompt, commonPrompts, careerQuestions } from '../data';
import { generateCanvasReportPrompt } from '../utils/geminiParser';

export default function TopicDetailModal({ topic, isOpen, onClose, onSelectTopicForReport, isTeacherMode = false }) {
  if (!isOpen || !topic) return null;

  // 70개 전 주제에 선행연구·이론적 배경 질문을 1순위로 전수 자동 확장
  const theorySubQuestion = `[선행연구·이론적 배경] 교과 연계 개념(${topic.mathConcepts})의 엄밀한 정의와 선행 알고리즘/정리의 수학적 보장 원리는 무엇인가?`;

  // 전체 확장된 세부 질문 목록 (0: 선행연구, 1~3: 기존 실행/변형/심화)
  const fullSubQuestions = [
    { type: '📖 선행연구·이론 배경', text: theorySubQuestion },
    { type: '⚙️ 모델링·실행검증', text: topic.subQuestions[0] },
    { type: '🔍 변형조건·비교분석', text: topic.subQuestions[1] },
    { type: '📈 심화·한계규명', text: topic.subQuestions[2] }
  ];

  // 세부 질문 다중 선택 (Multi-selection): 기본값으로 선행연구(0) + 모델링(1) 2개 선택
  const [selectedIndices, setSelectedIndices] = useState([0, 1]);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customText, setCustomText] = useState(() => {
    return `1. ${theorySubQuestion}\n2. ${topic.subQuestions[0]}`;
  });
  const [selectedCareers, setSelectedCareers] = useState([]);
  const [showTeacherInfo, setShowTeacherInfo] = useState(isTeacherMode);
  const [copiedType, setCopiedType] = useState(null);

  // 선택된 질문들의 조합 문자열 생성
  const formattedSelectedQuestions = selectedIndices
    .sort((a, b) => a - b)
    .map((idx, i) => `${i + 1}. ${fullSubQuestions[idx]?.text}`)
    .join('\n');

  // Active question text for prompt
  const activeQuestionText = isCustomMode
    ? customText
    : (selectedIndices.length > 1
      ? `[복합 탐구 과제 - 총 ${selectedIndices.length}개 세부 질문 융합]\n${formattedSelectedQuestions}`
      : (fullSubQuestions[selectedIndices[0]]?.text || topic.coreQuestion));

  // 체크박스 토글 핸들러 (최소 1개 선택 유지)
  const handleToggleSub = (idx) => {
    let newIndices;
    if (selectedIndices.includes(idx)) {
      if (selectedIndices.length === 1) {
        alert('최소 1개 이상의 탐구 세부 질문을 선택해야 합니다.');
        return;
      }
      newIndices = selectedIndices.filter(i => i !== idx);
    } else {
      newIndices = [...selectedIndices, idx].sort((a, b) => a - b);
    }
    setSelectedIndices(newIndices);
    setIsCustomMode(false);

    // 텍스트영역에도 동기화
    const syncdText = newIndices
      .map((i, num) => `${num + 1}. ${fullSubQuestions[i]?.text}`)
      .join('\n');
    setCustomText(syncdText);
  };

  const toggleCareer = (cq) => {
    if (selectedCareers.some(c => c.id === cq.id)) {
      setSelectedCareers(selectedCareers.filter(c => c.id !== cq.id));
    } else {
      setSelectedCareers([...selectedCareers, cq]);
    }
  };

  // Copy helper
  const copyToClipboard = async (text, typeKey) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(typeKey);
      setTimeout(() => setCopiedType(null), 2500);
    } catch (e) {
      console.error(e);
    }
  };

  // 1. Standalone start prompt
  const standaloneStartPrompt = generateStandalonePrompt(topic, {
    studentQuestion: activeQuestionText,
    selectedCareers
  });

  // 2. Canvas report generation prompt (EduTutor Master Prompt)
  const canvasReportPrompt = generateCanvasReportPrompt(topic, activeQuestionText, selectedCareers);

  // 2.5 Prior Theory & Literature Research Prompt (신설!)
  const priorTheoryPrompt = commonPrompts.priorTheoryResearch({
    title: topic.title,
    studentQuestion: activeQuestionText,
    mathConcepts: topic.mathConcepts,
    limitations: topic.limitations
  });

  // 3. Concept help prompt
  const conceptHelpPrompt = commonPrompts.conceptHelp({
    title: topic.title,
    studentQuestion: activeQuestionText,
    difficulty: '기본 개념의 정의 및 적용 조건',
    mathConcepts: topic.mathConcepts,
    limitations: topic.limitations
  });

  // 4. Review result prompt
  const reviewResultPrompt = commonPrompts.reviewResult({
    title: topic.title,
    studentQuestion: activeQuestionText,
    limitations: topic.limitations,
    actualWork: '직접 계산하거나 측정한 결과 (작성 필요)',
    evidence: '도식, 수식 전개, 표, 코드 (작성 필요)',
    verificationQuestion: topic.verificationQuestion
  });

  // 5. Emergency Course Correction Prompt (튜터가 개념 설명 없이 퀴즈부터 낼 때 즉시 교정)
  const explainRulesFirstPrompt = `잠깐! 퀴즈나 질문을 던지기 전에, 방금 언급한 핵심 변형 규칙 및 학술 정리(${topic.mathConcepts})의 구체적인 내용(정의, 3가지 규칙/공리, 시각적 직관 비유)을 네가 먼저 완벽하게 가르쳐줘. 나는 아직 이 개념의 엄밀한 수학적 규칙들을 배우지 않았으니, 먼저 충분히 소개해 준 뒤에 적용 질문을 던져줘.`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#21110e52] backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 no-print animate-fade-in">
      <div className="bg-[#fffdf7] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-paper-lg border border-[rgba(47,45,45,0.16)] flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#fffdf7ed] backdrop-blur-md border-b border-[rgba(47,45,45,0.12)] px-6 py-4 flex items-start justify-between z-10">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-full bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40">
                {topic.id}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white text-[#2f2d2d] border border-[rgba(47,45,45,0.14)]">
                {topic.activity}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#fdf2f2] text-[#d02e2e] border border-[#d02e2e]/30">
                {topic.level}
              </span>
              <span className="text-xs text-[#2f2d2db8]">
                {topic.duration} 권장
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-[#2f2d2d]">
              {topic.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-[rgba(47,45,45,0.14)] flex items-center justify-center text-[#2f2d2d] hover:bg-[#f6eed2] transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 flex-1 text-[#2f2d2d]">
          {/* 중심질문 & 세부 질문 선택기 */}
          <div className="bg-white border border-[rgba(47,45,45,0.12)] rounded-2xl p-5 space-y-4 shadow-paper-sm">
            <div className="flex items-center space-x-2 text-[#8a5a12] font-black text-sm">
              <HelpCircle className="w-4 h-4 text-[#e0a951]" />
              <span>원래 중심질문</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-[#2f2d2d] pl-6 border-l-2 border-[#e0a951]/50">
              "{topic.coreQuestion}"
            </p>

            {/* 1분 사전 배경지식 & 선행연구 요약 카드 (학생 사전 학습용) */}
            <div className="p-4 bg-[#fffdf7] border border-[#e0a951]/40 rounded-xl space-y-2">
              <div className="flex items-center space-x-1.5 text-xs font-black text-[#8a5a12]">
                <BookOpen className="w-4 h-4 text-[#e0a951]" />
                <span>📖 탐구 시작 전 1분 선행 배경지식 요약 (먼저 읽어보세요)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#2f2d2d] pt-1">
                <div className="bg-white p-2.5 rounded-lg border border-[rgba(47,45,45,0.08)]">
                  <strong className="text-[#8a5a12] block mb-0.5">핵심 개념 및 선행 원리:</strong>
                  <span>{topic.mathConcepts}</span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[rgba(47,45,45,0.08)]">
                  <strong className="text-[#d02e2e] block mb-0.5">선행 이론의 전제조건 및 한계:</strong>
                  <span>{topic.limitations}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[rgba(47,45,45,0.08)] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <label className="text-xs font-black text-[#2f2d2d] block">
                    탐구 세부 질문 선택 (원하는 질문을 2개 이상 복수 선택하여 전체 프롬프트에 융합 반영)
                  </label>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#fdf2f2] text-[#d02e2e] border border-[#d02e2e]/30">
                    {selectedIndices.length}개 융합 선택됨
                  </span>
                </div>
                <span className="font-pen text-base text-[#d02e2e] -rotate-1 hidden sm:inline">
                  여러 개를 체크하면 종합 프롬프트로 자동 합성돼요 ✎
                </span>
              </div>

              <div className="space-y-2">
                {fullSubQuestions.map((item, idx) => {
                  const isChecked = selectedIndices.includes(idx);
                  return (
                    <label
                      key={idx}
                      className={`flex items-start space-x-3 p-3.5 rounded-xl text-xs sm:text-sm cursor-pointer transition-all border ${isChecked
                        ? 'bg-[#fdf8ea] border-[#e0a951] text-[#2f2d2d] font-bold shadow-paper-sm ring-1 ring-[#e0a951]/60'
                        : 'bg-white border-[rgba(47,45,45,0.1)] hover:bg-[#fffdf7] text-[#2f2d2db8]'
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleSub(idx)}
                        className="mt-0.5 rounded text-[#d02e2e] focus:ring-[#d02e2e] w-4 h-4 cursor-pointer"
                      />
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${idx === 0
                            ? 'bg-[#fdf2f2] text-[#d02e2e] border border-[#d02e2e]/30'
                            : 'bg-[#f4ede1] text-[#8a5a12]'
                            }`}>
                            {item.type}
                          </span>
                          {isChecked && (
                            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                              ✓ 프롬프트 반영 중
                            </span>
                          )}
                        </div>
                        <span className="leading-snug block text-[#2f2d2d]">{item.text}</span>
                      </div>
                    </label>
                  );
                })}

                {/* 직접 수정 옵션 (여러 질문 융합 지원 textarea) */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-[#2f2d2db8] block">
                      질문 직접 수정 (선택된 복수 질문들을 내 연구 목적에 맞게 자유롭게 편집)
                    </label>
                    {isCustomMode && (
                      <span className="text-[10px] font-bold text-[#d02e2e] bg-[#fdf2f2] px-2 py-0.5 rounded-full border border-[#d02e2e]/30">
                        직접 수정 모드 활성화됨
                      </span>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={customText}
                    onChange={(e) => {
                      setCustomText(e.target.value);
                      setIsCustomMode(true);
                    }}
                    placeholder="선택한 질문들이 여기에 결합되어 표시됩니다. 필요시 직접 문구를 다듬어 보세요."
                    className="w-full text-xs sm:text-sm p-3 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] font-sans leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 핵심 액션: 1. 탐구 시작 프롬프트 & 2. 캔버스 보고서 프롬프트 (EduTutor 듀얼 액션) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* 1단계 탐구 시작 버튼 */}
            <div className="paper-card p-5 space-y-3 border-2 border-[#d02e2e]/40 bg-white shadow-paper-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#d02e2e] bg-[#fdf2f2] px-2.5 py-0.5 rounded-full border border-[#d02e2e]/30">
                  1단계: 탐구 시작용
                </span>
                <span className="font-pen text-base text-[#d02e2e]">제미나이에 첫 질문 ✎</span>
              </div>
              <h4 className="font-black text-[#2f2d2d] text-sm">
                [P-{topic.id}] 1:1 탐구 시작 가이드 질문
              </h4>
              <p className="text-xs text-[#2f2d2db8] leading-relaxed">
                선행 연구 및 배경이론 탐색부터 오개념 방지선, 질문, 손계산 유도 지침이 포함된 시작 질문입니다.
              </p>
              <button
                onClick={() => copyToClipboard(standaloneStartPrompt, 'start')}
                className="w-full py-2.5 px-4 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-white text-xs font-bold shadow-paper-sm transition-all flex items-center justify-center space-x-2"
              >
                {copiedType === 'start' ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>복사 완료! 대화창에 붙여넣기(Ctrl+V)</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>1:1 탐구 시작 질문 복사</span>
                  </>
                )}
              </button>
            </div>

            {/* 2단계 보고서 생성 마스터 버튼 */}
            <div className="paper-card p-5 space-y-3 border-2 border-[#e0a951]/60 bg-[#fffdf5] shadow-paper-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#8a5a12] bg-[#fdf8ea] px-2.5 py-0.5 rounded-full border border-[#e0a951]/40">
                  2단계: 대화 종료 후
                </span>
                <span className="font-pen text-base text-[#8a5a12]">대화를 보고서로 변환 ✎</span>
              </div>
              <h4 className="font-black text-[#2f2d2d] text-sm">
                🎨 A4 보고서 양식 질문 복사
              </h4>
              <p className="text-xs text-[#2f2d2db8] leading-relaxed">
                튜터와의 대화 끝에 붙여넣으면, 지금까지 나눈 탐구 내용을 <strong>선행 연구와 1~6 필수 목차</strong> 마크다운으로 정리해 줍니다.
              </p>
              <button
                onClick={() => copyToClipboard(canvasReportPrompt, 'canvas')}
                className="w-full py-2.5 px-4 rounded-full bg-[#8a5a12] hover:bg-[#6d460d] text-white text-xs font-bold shadow-paper-sm transition-all flex items-center justify-center space-x-2"
              >
                {copiedType === 'canvas' ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>복사 완료! 대화창에 붙여넣기(Ctrl+V)</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>A4 보고서 양식 질문 복사</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 진로 탐색 질문 (C01~C08) 선택 섹션 */}
          <div className="border border-[rgba(47,45,45,0.14)] bg-white rounded-2xl p-5 space-y-3 shadow-paper-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-[#e0a951]" />
                <span className="text-xs font-black text-[#2f2d2d]">
                  희망 진로 연계 질문 (선택 1~2개 추천, 순수수학은 건너뛰기 가능)
                </span>
              </div>
              <span className="text-xs text-[#8a5a12] font-bold bg-[#fdf8ea] px-2 py-0.5 rounded-full border border-[#e0a951]/40">
                {selectedCareers.length}개 선택됨
              </span>
            </div>
            <p className="text-xs text-[#2f2d2db8] leading-relaxed">
              관심 분야의 실제 제약과 수학적 판단 기준을 프롬프트 뒤에 자동으로 덧붙여줍니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {careerQuestions.map((cq) => {
                const isChecked = selectedCareers.some(c => c.id === cq.id);
                return (
                  <label
                    key={cq.id}
                    className={`flex items-start space-x-2.5 p-2.5 rounded-xl text-xs cursor-pointer border transition-all ${isChecked
                      ? 'bg-[#fdf8ea] border-[#e0a951] text-[#2f2d2d] font-bold shadow-paper-sm'
                      : 'bg-[#fffdf7] border-[rgba(47,45,45,0.1)] hover:bg-[#f6eed2]/50 text-[#2f2d2db8]'
                      }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleCareer(cq)}
                      className="mt-0.5 rounded text-[#d02e2e] focus:ring-[#d02e2e]"
                    />
                    <div>
                      <span className="font-mono font-bold text-[#d02e2e] mr-1">[{cq.id}]</span>
                      <span>{cq.question}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 수학적 기초 & 3단계 절차 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-[rgba(47,45,45,0.12)] rounded-2xl p-4 space-y-1.5 shadow-paper-sm">
              <h4 className="text-[11px] font-black uppercase tracking-wider text-[#8a5a12]">
                필요한 수학 개념
              </h4>
              <p className="text-sm font-bold text-[#2f2d2d]">
                {topic.mathConcepts}
              </p>
            </div>
            <div className="bg-white border border-[rgba(47,45,45,0.12)] rounded-2xl p-4 space-y-1.5 shadow-paper-sm">
              <h4 className="text-[11px] font-black uppercase tracking-wider text-[#8a5a12]">
                기대 결과물 형태
              </h4>
              <p className="text-xs sm:text-sm text-[#2f2d2db8] font-medium">
                {topic.expectedOutputs}
              </p>
            </div>
          </div>

          {/* 보조 프롬프트 (선행연구, 개념 도움, 결과 검토) */}
          <div className="border border-[rgba(47,45,45,0.12)] rounded-2xl p-4 bg-white space-y-2.5 shadow-paper-sm">
            <span className="text-xs font-black text-[#2f2d2d] block">
              보조 가이드 질문 (대화 도중 단계별로 필요할 때 사용)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {/* 1. 선행 연구 & 이론적 배경 프롬프트 */}
              <button
                onClick={() => copyToClipboard(priorTheoryPrompt, 'theory')}
                className="p-3 rounded-xl bg-[#fffdf7] hover:bg-[#fdf2f2] border border-[rgba(208,46,46,0.2)] text-left flex justify-between items-center transition-colors group"
              >
                <div>
                  <div className="font-bold text-[#d02e2e] group-hover:underline">📖 선행연구·이론 배경 질문</div>
                  <div className="text-[10px] text-slate-500">교과 연계, 창시자 맥락, 공리적 조건</div>
                </div>
                {copiedType === 'theory' ? <Check className="w-4 h-4 text-emerald-600 shrink-0" /> : <Copy className="w-4 h-4 text-[#d02e2e] shrink-0" />}
              </button>

              {/* 2. 개념 도움 프롬프트 */}
              <button
                onClick={() => copyToClipboard(conceptHelpPrompt, 'concept')}
                className="p-3 rounded-xl bg-[#fffdf7] hover:bg-[#fdf8ea] border border-[rgba(47,45,45,0.1)] text-left flex justify-between items-center transition-colors"
              >
                <div>
                  <div className="font-bold text-[#8a5a12]">💡 핵심 개념 보충 질문</div>
                  <div className="text-[10px] text-slate-500">이해 확인 및 작은 예시 설명 요청</div>
                </div>
                {copiedType === 'concept' ? <Check className="w-4 h-4 text-emerald-600 shrink-0" /> : <Copy className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>

              {/* 3. 결과 검토 프롬프트 */}
              <button
                onClick={() => copyToClipboard(reviewResultPrompt, 'review')}
                className="p-3 rounded-xl bg-[#fffdf7] hover:bg-[#fdf8ea] border border-[rgba(47,45,45,0.1)] text-left flex justify-between items-center transition-colors"
              >
                <div>
                  <div className="font-bold text-[#8a5a12]">🔍 결과 검토 질문</div>
                  <div className="text-[10px] text-slate-500">내 손계산 결과와 가설 오류 검증</div>
                </div>
                {copiedType === 'review' ? <Check className="w-4 h-4 text-emerald-600 shrink-0" /> : <Copy className="w-4 h-4 text-slate-400 shrink-0" />}
              </button>
            </div>

            {/* AI 튜터 긴급 교정 원클릭 칩 (개념 설명 없이 퀴즈부터 낼 때 즉시 전송용) */}
            <div className="mt-2.5 p-3 rounded-xl bg-[#fdf8ea] border border-[#e0a951]/60 flex items-center justify-between text-xs gap-2">
              <div className="space-y-0.5">
                <span className="font-bold text-[#8a5a12] flex items-center gap-1.5">
                  <span>💡</span>
                  <span>튜터가 설명 없이 질문부터 할 때:</span>
                </span>
                <p className="text-[11px] text-[#2f2d2db8]">
                  "변형 규칙·개념에 대해 먼저 소개해줘" 대화창 전송용 문구 복사
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(explainRulesFirstPrompt, 'explainFirst')}
                className="px-3 py-1.5 rounded-lg bg-[#8a5a12] hover:bg-[#724a0d] text-white font-bold text-xs flex items-center space-x-1 shadow-sm transition-all shrink-0"
              >
                {copiedType === 'explainFirst' ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedType === 'explainFirst' ? '복사됨!' : '원클릭 복사'}</span>
              </button>
            </div>
          </div>

          {/* 교사용 상세 정보 접기/펼치기 */}
          <div className="border border-[rgba(47,45,45,0.12)] rounded-2xl overflow-hidden bg-white shadow-paper-sm">
            <button
              onClick={() => setShowTeacherInfo(!showTeacherInfo)}
              className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-[#2f2d2d] hover:bg-[#f6eed2]/50 transition-colors"
            >
              <span className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#8a5a12]" />
                <span>교사용 중심 역량 및 관찰 근거 보기 (평가 관점)</span>
              </span>
              {showTeacherInfo ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {showTeacherInfo && (
              <div className="p-4 bg-[#fffdf7] border-t border-[rgba(47,45,45,0.1)] text-xs space-y-2 text-[#2f2d2d]">
                <div>
                  <strong className="text-[#8a5a12]">중심 역량:</strong> {topic.teacherCompetencies}
                </div>
                <div>
                  <strong className="text-[#8a5a12]">관찰할 실제 근거:</strong> {topic.teacherEvidences}
                </div>
                <div>
                  <strong className="text-[#8a5a12]">참고 문헌 ID:</strong> {topic.refIds.join(', ')}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-[#fffdf7ed] backdrop-blur-md border-t border-[rgba(47,45,45,0.12)] px-6 py-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold text-[#2f2d2db8] hover:text-[#2f2d2d] rounded-full hover:bg-[#f6eed2] transition-colors"
          >
            닫기
          </button>
          <div className="flex items-center space-x-2">
            <a
              href="https://gemini.google.com/app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.16)] text-xs font-bold text-[#2f2d2d] shadow-paper-sm transition-all"
            >
              <span>제미나이 열기</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#d02e2e]" />
            </a>
            <button
              onClick={() => {
                onSelectTopicForReport(topic, activeQuestionText, selectedCareers);
                onClose();
              }}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-xs sm:text-sm font-bold text-white shadow-paper-sm transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>A4 보고서 작성하러 가기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
