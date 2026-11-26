import React, { useState } from 'react';
import { 
  Copy, Check, BookOpen, ExternalLink, ArrowRight, ShieldCheck, 
  HelpCircle, ChevronDown, ChevronUp, Sparkles, BookMarked 
} from 'lucide-react';
import { generateStandalonePrompt } from '../data';
import { commonPrompts } from '../data/commonPrompts';
import { generateCanvasReportPrompt } from '../utils/geminiParser';
import { convertCurriculumToTopic } from '../data/curriculumQuestions';
import MarkdownRenderer from './MarkdownRenderer';

export default function CurriculumDetailModal({ item, onClose, onSelectForReport }) {
  const [copiedType, setCopiedType] = useState(null);
  const [customQuestion, setCustomQuestion] = useState(item.question);
  const [showTeacherInfo, setShowTeacherInfo] = useState(false);

  if (!item) return null;

  // Convert to full compatible topic object
  const topic = convertCurriculumToTopic(item);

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
    studentQuestion: customQuestion
  });

  // 2. Prior Theory Prompt
  const priorTheoryPrompt = commonPrompts.priorTheoryResearch({
    title: topic.title,
    studentQuestion: customQuestion,
    mathConcepts: topic.mathConcepts,
    limitations: topic.limitations
  });

  // 3. Concept help prompt
  const conceptHelpPrompt = commonPrompts.conceptHelp({
    title: topic.title,
    studentQuestion: customQuestion,
    difficulty: `${item.subject} ${item.unit} 기본 개념 및 공식`,
    mathConcepts: topic.mathConcepts,
    limitations: topic.limitations
  });

  // 4. Review result prompt
  const reviewResultPrompt = commonPrompts.reviewResult({
    title: topic.title,
    studentQuestion: customQuestion,
    limitations: topic.limitations,
    actualWork: '직접 계산하거나 측정한 결과 (작성 필요)',
    evidence: '도식, 수식 전개, 표, 코드 (작성 필요)',
    verificationQuestion: topic.verificationQuestion
  });

  // 5. Emergency Course Correction Prompt
  const explainRulesFirstPrompt = `잠깐! 퀴즈나 질문을 던지기 전에, 방금 언급한 핵심 수학 개념과 공식(${item.mathConcepts})의 구체적인 내용(정의, 기본 공식, 직관적 비유)을 네가 먼저 완벽하게 가르쳐줘. 나는 ${item.subject} 교과서의 이 단원을 배우는 고등학생이니, 먼저 친절하게 설명해 준 뒤에 적용 질문을 던져줘.`;

  // 6. Teacher Observation Record snippet
  const teacherRecordText = `[${item.subject} 세부능력 및 특기사항 관찰 기록 예시]\n${item.teacherObservation}\n(탐구 질문: ${customQuestion})`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#21110e52] backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 no-print animate-fade-in">
      <div className="bg-[#fffdf7] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-paper-lg border border-[rgba(47,45,45,0.16)] flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#fffdf7ed] backdrop-blur-md border-b border-[rgba(47,45,45,0.12)] px-6 py-4 flex items-start justify-between z-10">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-full bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40">
                {item.id}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white text-[#2f2d2d] border border-[rgba(47,45,45,0.14)]">
                2022 {item.subject}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#f6eed2] text-[#8a5a12]">
                {item.unit}
              </span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                item.track === 'advanced' 
                  ? 'bg-[#fdf2f2] text-[#d02e2e] border-[#d02e2e]/30' 
                  : 'bg-emerald-50 text-emerald-800 border-emerald-300'
              }`}>
                {item.track === 'advanced' ? '🔥 심화 탐구' : '🟢 표준 탐구'}
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-[#2f2d2d]">
              {item.title}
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
          {/* 교과 세특 중심질문 */}
          <div className="bg-white border border-[rgba(47,45,45,0.12)] rounded-2xl p-5 space-y-4 shadow-paper-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#8a5a12] font-black text-sm">
                <BookMarked className="w-4 h-4 text-[#e0a951]" />
                <span>교과 세특 탐구 질문</span>
              </div>
              <span className="text-xs text-[#2f2d2db8] bg-[#fffdf7] px-2.5 py-0.5 rounded-full border border-[rgba(47,45,45,0.1)]">
                연계 동아리 활동: <strong>{item.refClubTopicTitle}</strong>
              </span>
            </div>

            <div className="p-4 bg-[#fffdf7] rounded-xl border border-[rgba(47,45,45,0.1)] text-sm sm:text-base font-bold text-[#2f2d2d] leading-relaxed">
              <MarkdownRenderer content={item.question} />
            </div>

            {/* 1분 사전 배경지식 요약 카드 */}
            <div className="p-4 bg-[#fffdf7] border border-[#e0a951]/40 rounded-xl space-y-2">
              <div className="flex items-center space-x-1.5 text-xs font-black text-[#8a5a12]">
                <BookOpen className="w-4 h-4 text-[#e0a951]" />
                <span>📖 탐구 시작 전 교과 핵심 개념 요약 (먼저 읽어보세요)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#2f2d2d] pt-1">
                <div className="bg-white p-2.5 rounded-lg border border-[rgba(47,45,45,0.08)]">
                  <strong className="text-[#8a5a12] block mb-0.5">교과 핵심 개념:</strong>
                  <div className="text-xs text-[#2f2d2d] font-medium"><MarkdownRenderer content={item.mathConcepts} /></div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-[rgba(47,45,45,0.08)]">
                  <strong className="text-[#d02e2e] block mb-0.5">성립 전제조건 및 한계:</strong>
                  <div className="text-xs text-[#2f2d2d] font-medium"><MarkdownRenderer content={item.limitations} /></div>
                </div>
              </div>
            </div>

            {/* 질문 직접 수정 입력창 */}
            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-bold text-[#2f2d2d] flex items-center justify-between">
                <span>질문 직접 수정 (선택한 질문을 내 연구 목적이나 학교 상황에 맞게 다듬기)</span>
                <span className="text-[10px] text-[#8a5a12] font-normal">수정 시 프롬프트에 실시간 반영</span>
              </label>
              <textarea
                rows={2}
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                className="w-full text-xs p-3 bg-[#fffdf7] border border-[#d02e2e]/40 rounded-xl focus:outline-none focus:border-[#d02e2e] focus:ring-1 focus:ring-[#d02e2e] resize-y font-medium text-[#2f2d2d]"
                placeholder="질문을 내 연구 목적에 맞게 수정해 보세요..."
              />
            </div>
          </div>

          {/* 메인 액션 카드: 튜터 시작 프롬프트 복사 */}
          <div className="bg-[#fffdf7] border-2 border-[#d02e2e] rounded-2xl p-5 space-y-3 shadow-paper-sm">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="text-base font-black text-[#d02e2e]">
                    1단계: 1:1 탐구 시작 질문 복사
                  </span>
                  <span className="text-[10px] bg-[#d02e2e] text-white px-2 py-0.5 rounded-full font-bold">
                    필수 시작
                  </span>
                </div>
                <p className="text-xs text-[#2f2d2db8]">
                  복사 버튼을 누른 뒤 대화창에 붙여넣어 탐구를 시작하세요.
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(standaloneStartPrompt, 'main')}
                className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-white text-xs font-bold shadow-paper-sm transition-all hover:scale-[1.02] active:scale-95 shrink-0"
              >
                {copiedType === 'main' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedType === 'main' ? '복사 완료!' : '🚀 1:1 탐구 시작 질문 복사'}</span>
              </button>
            </div>
          </div>

          {/* ★ 보너스 킬러 기능: 교사용 세특 관찰 문구 복사 */}
          <div className="bg-white border-2 border-[#10b981]/50 rounded-2xl p-4 space-y-2.5 shadow-paper-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <span className="text-sm font-black text-emerald-800 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>선생님 전용: 학생부 세부능력 및 특기사항(세특) 기재 문구</span>
                </span>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-300 inline-block">
                  ✓ 나이스(NEIS) 입력 규격 100% 준수 (특수기호·LaTeX 수식 배제 완성형)
                </span>
              </div>
              <button
                onClick={() => copyToClipboard(teacherRecordText, 'record')}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-all shrink-0 self-start sm:self-center"
              >
                {copiedType === 'record' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedType === 'record' ? '세특 문구 복사됨!' : '📋 세특 문구 복사'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 bg-[#f0fdf4] p-3.5 rounded-xl border border-emerald-200 leading-relaxed font-medium">
              "{item.teacherObservation}"
            </p>
          </div>

          {/* 보조 질문 구역 */}
          <div className="border border-[rgba(47,45,45,0.12)] rounded-2xl p-4 bg-white space-y-2.5 shadow-paper-sm">
            <span className="text-xs font-black text-[#2f2d2d] block">
              보조 가이드 질문 (대화 도중 단계별로 필요할 때 사용)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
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

            {/* AI 튜터 긴급 교정 원클릭 칩 */}
            <div className="mt-2.5 p-3 rounded-xl bg-[#fdf8ea] border border-[#e0a951]/60 flex items-center justify-between text-xs gap-2">
              <div className="space-y-0.5">
                <span className="font-bold text-[#8a5a12] flex items-center gap-1.5">
                  <span>💡</span>
                  <span>튜터가 설명 없이 질문부터 할 때:</span>
                </span>
                <p className="text-[11px] text-[#2f2d2db8]">
                  "{item.subject} 개념과 공식에 대해 먼저 소개해줘" 대화창 전송용 문구 복사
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
                onSelectForReport(topic, customQuestion);
                onClose();
              }}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-xs sm:text-sm font-bold text-white shadow-paper-sm transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>A4 세특 보고서 작성하러 가기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
