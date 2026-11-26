import React, { useState, useEffect } from 'react';
import { Printer, Download, Upload, RefreshCw, Eye, Edit3, CheckCircle2, Copy, Check, FileText, Sparkles } from 'lucide-react';
import { loadStudentInfo, saveStudentInfo, loadReportContent, saveReportContent } from '../utils/storage';
import { parseGeminiTextToReport, generateCanvasReportPrompt } from '../utils/geminiParser';
import MarkdownRenderer from './MarkdownRenderer';

export default function ReportTab({ currentTopic, studentInfo, onOpenStudentModal, activeSubQuestion }) {
  const [markdown, setMarkdown] = useState(() => loadReportContent(currentTopic.id));
  const [viewMode, setViewMode] = useState('split'); // 'split' | 'edit' | 'preview'
  const [saveStatus, setSaveStatus] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [isPasteModalOpen, setIsPasteModalOpen] = useState(false);
  const [rawPasteText, setRawPasteText] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // When currentTopic or activeSubQuestion changes, reload report content
  useEffect(() => {
    const saved = loadReportContent(currentTopic.id);
    if (saved) {
      setMarkdown(saved);
    } else {
      setMarkdown(generateDefaultReportTemplate(currentTopic, activeSubQuestion));
    }
  }, [currentTopic.id, activeSubQuestion]);

  const handleMarkdownChange = (text) => {
    setMarkdown(text);
    saveReportContent(currentTopic.id, text);
  };

  const handleSave = () => {
    saveReportContent(currentTopic.id, markdown);
    setSaveStatus('보고서가 안전하게 저장되었습니다!');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  // 1. Copy Canvas / Report Master Prompt
  const handleCopyMasterPrompt = async () => {
    const prompt = generateCanvasReportPrompt(currentTopic, activeSubQuestion || currentTopic.subQuestions[0]);
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    } catch (e) {
      console.error(e);
    }
  };

  // 2. Autofill default template
  const handleAutofill = () => {
    if (markdown.trim().length > 100) {
      if (!window.confirm('현재 작성 중인 내용이 있습니다. 기본 템플릿 예시로 덮어쓸까요?')) {
        return;
      }
    }
    const template = generateDefaultReportTemplate(currentTopic, activeSubQuestion);
    handleMarkdownChange(template);
    setSaveStatus('기본 예시 보고서가 생성되었습니다!');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  // 3. Export Markdown
  const handleExportMarkdown = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `동아리탐구보고서_${currentTopic.id}_${currentTopic.title}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // 4. File Upload (MD / TXT)
  const handleFileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      if (!text) return;
      const parsed = parseGeminiTextToReport(text, currentTopic, studentInfo);
      handleMarkdownChange(parsed);
      setSaveStatus('파일을 성공적으로 분석하여 보고서에 적용했습니다!');
      setTimeout(() => setSaveStatus(''), 2500);
    };
    reader.readAsText(file, 'utf-8');
  };

  // 5. Paste Modal Submit
  const handleApplyPastedText = () => {
    if (!rawPasteText.trim()) return;
    const parsed = parseGeminiTextToReport(rawPasteText, currentTopic, studentInfo);
    handleMarkdownChange(parsed);
    setIsPasteModalOpen(false);
    setRawPasteText('');
    setSaveStatus('탐구 내용이 표준 6대 보고서 목차에 맞게 반영되었습니다!');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-screen-2xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6 flex flex-col">
      {/* EduTutor Signature Toolbar (No Print) */}
      <div className="paper-card p-6 space-y-4 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[rgba(47,45,45,0.08)] pb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-full bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40">
                {currentTopic.id}
              </span>
              <span className="text-xs font-bold text-[#d02e2e]">📝 A4 탐구보고서 작성·출력</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-[#2f2d2d] mt-1">
              {currentTopic.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSave}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold text-[#2f2d2d] transition-all shadow-paper-sm active:scale-95"
            >
              <span>저장</span>
            </button>
            <button
              onClick={handleExportMarkdown}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold text-[#2f2d2d] transition-all shadow-paper-sm active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>MD 저장</span>
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center space-x-2 px-6 py-2 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-white text-xs font-black shadow-paper-sm transition-all hover:scale-[1.02] active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>🖨️ A4 인쇄 / PDF 저장</span>
            </button>
          </div>
        </div>

        {/* 4대 액션 툴바 */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* 1. Canvas MD Upload */}
          <label className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-[#d02e2e] text-white text-xs font-black cursor-pointer shadow-paper-sm hover:bg-[#b32323] transition-all active:scale-95">
            <Upload className="w-3.5 h-3.5" />
            <span>📂 보고서 초안 .md 불러오기</span>
            <input
              type="file"
              accept=".md,.markdown,.txt"
              className="hidden"
              onChange={(e) => handleFileUpload(e.target.files?.[0])}
            />
          </label>

          {/* 2. Copy Canvas Master Prompt */}
          <button
            onClick={handleCopyMasterPrompt}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-[#fdf8ea] hover:bg-[#f6eed2] border border-[#e0a951]/50 text-xs font-bold text-[#8a5a12] transition-all shadow-paper-sm active:scale-95"
            title="대화창에 복사해서 붙여넣으면 탐구 내용 전체를 1~6 보고서 양식으로 정리해 줍니다"
          >
            {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#e0a951]" />}
            <span>🎨 A4 보고서 구성 질문 복사</span>
          </button>

          {/* 3. Text Paste Parser */}
          <button
            onClick={() => setIsPasteModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold text-[#2f2d2d] transition-all shadow-paper-sm active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-[#d02e2e]" />
            <span>📥 텍스트 내용 반영</span>
          </button>

          {/* 4. Autofill Default Example */}
          <button
            onClick={handleAutofill}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold text-[#2f2d2d] transition-all shadow-paper-sm active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>✨ 기본 예시 채우기</span>
          </button>

          {/* Student profile shortcut */}
          <button
            onClick={onOpenStudentModal}
            className="ml-auto text-xs text-[#8a5a12] font-bold hover:underline flex items-center space-x-1"
          >
            <span>🏫 {studentInfo?.school} {studentInfo?.grade}학년 {studentInfo?.classNum}반 {studentInfo?.name || '정보입력'}</span>
            <span className="text-[10px]">✏️</span>
          </button>
        </div>

        {/* EduTutor Signature Drag-and-Drop Dropzone Notice Banner */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('canvas-drop-input').click()}
          className={`p-4 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex items-center space-x-3 text-xs leading-relaxed ${isDragging
              ? 'border-[#d02e2e] bg-[#fdf2f2]'
              : 'border-[#e0a951]/60 bg-[#fffdf5] hover:border-[#d02e2e] hover:bg-[#fffcf0]'
            }`}
        >
          <span className="text-2xl shrink-0">💡</span>
          <div>
            <strong className="text-[#8a5a12] font-black">보고서 작성 팁:</strong>{' '}
            <span className="text-[#2f2d2d]">
              작성한 초안 <strong>.md 파일</strong>을 여기에 <strong>드래그 앤 드롭</strong>하거나 업로드하면,
              동기·이론·과정·결과·한계·참고자료 <strong>6개 목차가 학교 공식 A4 양식에 맞추어 깔끔하게 정돈</strong>됩니다.
            </span>
          </div>
          <input
            id="canvas-drop-input"
            type="file"
            accept=".md,.markdown,.txt"
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files?.[0])}
          />
        </div>

        {saveStatus && (
          <div className="p-3 bg-emerald-50 text-emerald-900 text-xs font-bold rounded-2xl border border-emerald-300 flex items-center space-x-2 shadow-paper-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{saveStatus}</span>
          </div>
        )}

        {/* View Mode Toggle Switch */}
        <div className="flex items-center justify-between text-xs text-[#2f2d2db8] pt-2 border-t border-[rgba(47,45,45,0.08)]">
          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => setViewMode('split')}
              className={`px-3 py-1.5 rounded-full font-bold transition-all ${viewMode === 'split' ? 'bg-[#2f2d2d] text-white shadow-paper-sm' : 'hover:bg-[#f6eed2] text-[#2f2d2d]'
                }`}
            >
              분할 보기 (에디터 + 미리보기)
            </button>
            <button
              onClick={() => setViewMode('edit')}
              className={`px-3 py-1.5 rounded-full font-bold transition-all ${viewMode === 'edit' ? 'bg-[#2f2d2d] text-white shadow-paper-sm' : 'hover:bg-[#f6eed2] text-[#2f2d2d]'
                }`}
            >
              <Edit3 className="w-3.5 h-3.5 inline mr-1" />
              편집기만
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1.5 rounded-full font-bold transition-all ${viewMode === 'preview' ? 'bg-[#2f2d2d] text-white shadow-paper-sm' : 'hover:bg-[#f6eed2] text-[#2f2d2d]'
                }`}
            >
              <Eye className="w-3.5 h-3.5 inline mr-1" />
              미리보기만
            </button>
          </div>
          <span className="font-pen text-base text-[#8a5a12] hidden sm:inline -rotate-1">
            Ctrl+P를 누르면 상단 메뉴 없이 깔끔한 A4 규격으로 출력돼요 ✎
          </span>
        </div>
      </div>

      {/* Editor & Preview Split Container */}
      <div className={`grid gap-6 flex-1 ${viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Left: Editor (No Print) */}
        {viewMode !== 'preview' && (
          <div className="paper-card overflow-hidden flex flex-col no-print">
            <div className="bg-[#fdf8ea] px-5 py-3 border-b border-[rgba(47,45,45,0.1)] flex items-center justify-between">
              <span className="text-xs font-black text-[#8a5a12] flex items-center space-x-1.5">
                <Edit3 className="w-3.5 h-3.5" />
                <span>마크다운 보고서 편집 (1~6 필수 목차 준수)</span>
              </span>
              <span className="text-[11px] text-[#8a5a12] font-mono font-bold">
                {markdown.length} 자
              </span>
            </div>
            <textarea
              value={markdown}
              onChange={(e) => handleMarkdownChange(e.target.value)}
              rows={30}
              placeholder="여기에 마크다운 보고서 내용을 작성하거나 붙여넣으세요..."
              className="w-full p-5 text-xs sm:text-sm font-mono leading-relaxed text-[#2f2d2d] bg-[#fffdf7] focus:outline-none resize-y min-h-[calc(100dvh-360px)]"
            />
          </div>
        )}

        {/* Right: Printable A4 Sheet (Report Preview) */}
        {viewMode !== 'edit' && (
          <div className="bg-white rounded-3xl border border-[rgba(47,45,45,0.16)] shadow-paper-md p-6 sm:p-10 report-sheet">
            {/* Print Header */}
            <div className="border-b-2 border-[#2f2d2d] pb-4 mb-6">
              <div className="flex justify-between items-start text-xs text-[#2f2d2db8] mb-2 font-medium">
                <span>{studentInfo?.school || '비아고등학교'} 수학동아리</span>
                <span>활동명: {currentTopic.activity}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="text-xs font-mono font-bold text-[#d02e2e] block mb-0.5">
                    [{currentTopic.id}] 동아리 심화 주제탐구 보고서
                  </span>
                  <h1 className="text-xl sm:text-3xl font-black text-[#2f2d2d] leading-tight">
                    {currentTopic.title}
                  </h1>
                </div>
                <div
                  onClick={onOpenStudentModal}
                  className="text-xs text-right text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] rounded-xl p-2.5 bg-[#fdf8ea] shrink-0 cursor-pointer hover:border-[#e0a951] transition-colors"
                  title="클릭하여 학생 정보 수정"
                >
                  <div>
                    {studentInfo?.grade || '2'}학년 {studentInfo?.classNum || '3'}반 {studentInfo?.studentNum ? `${studentInfo.studentNum}번` : ''}
                  </div>
                  <div className="font-bold text-[#2f2d2d]">
                    성명: {studentInfo?.name || '(학생 정보 입력)'}
                  </div>
                </div>
              </div>
            </div>

            {/* Rendered Body with KaTeX & Tables */}
            <div className="min-h-[500px]">
              <MarkdownRenderer content={markdown} />
            </div>

            {/* Print Footer */}
            <div className="mt-12 pt-4 border-t border-[rgba(47,45,45,0.12)] flex justify-between items-center text-[11px] text-[#2f2d2db8]">
              <span>비아고등학교 동아리 수학 탐구 산출물 (EduTutor 아키텍처)</span>
              <span>출력일자: {new Date().toISOString().split('T')[0]}</span>
            </div>
          </div>
        )}
      </div>

      {/* 텍스트 붙여넣기 파싱 모달 (EduTutor Signature Feature) */}
      {isPasteModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#21110e66] backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in no-print">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-paper-lg border border-[rgba(47,45,45,0.16)] flex flex-col">
            <div className="bg-[#2f2d2d] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xl">📥</span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">대화 텍스트 내용 반영</h3>
                  <p className="text-[11px] text-slate-300">복사한 탐구 대화 내용을 여기에 붙여넣으면 1~6 필수 목차에 맞추어 정리되어 반영됩니다.</p>
                </div>
              </div>
              <button
                onClick={() => setIsPasteModalOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <textarea
                value={rawPasteText}
                onChange={(e) => setRawPasteText(e.target.value)}
                rows={12}
                placeholder="복사한 대화 내용이나 보고서 마크다운을 여기에 붙여넣으세요 (Ctrl + V)..."
                className="w-full p-4 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-2xl text-xs sm:text-sm font-mono focus:border-[#d02e2e] focus:outline-none"
              />

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPasteModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold transition-colors"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleApplyPastedText}
                  className="px-6 py-2.5 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-white text-xs font-black shadow-paper-sm transition-all"
                >
                  ✨ 1~6 필수 목차로 정리하여 반영하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Generate default template
function generateDefaultReportTemplate(topic, activeSubQuestion = '') {
  const chosenSubQ = activeSubQuestion
    ? (activeSubQuestion.includes('\n') ? `\n${activeSubQuestion}` : activeSubQuestion)
    : topic.subQuestions[0];

  return `# ${topic.title}

## 1. 탐구 동기와 중심질문
- **동아리 출발 경험:** ${topic.activity} 활동 중 제기된 실제 소요 시간과 수학적 거리/불변량의 차이에 호기심을 갖고 탐구를 시작함.
- **원래 중심질문:** ${topic.coreQuestion}
- **이번에 직접 탐구한 세부 질문 (선택/융합):** ${chosenSubQ}
- **조건 및 범위:** ${topic.activity} 활동에서 다룬 ${topic.mathConcepts}의 적용 조건을 만족하는 소규모 네트워크/모델을 연구 대상으로 설정함.

## 2. 수학적 배경 및 선행 연구 탐구
- **선행 연구 및 교과 연계 맥락:**
  본 탐구는 교과서 및 선행 연구에서 다루는 ${topic.activity}의 기본 원리를 바탕으로 출발함. 기존 연구에서는 이상적인 조건(예: 일정한 가중치, 단순화된 평면 기하)을 전제하여 해를 도출하였으나, 실제 현실이나 변형 제약 조건에서는 기존 해법의 적용 한계가 존재함을 확인함.
- **핵심 수학 개념 및 공리:** ${topic.mathConcepts}
- **성립 및 적용 전제조건:** ${topic.limitations}
- **직접 유도 및 선행 이론과 대조한 내용:**
  선행 알고리즘 및 정리의 보장 조건을 수학적으로 엄밀히 분석하고, 이번 탐구 모델에 적용하기 위한 핵심 수식을 전개함.
  $$f(x) = ax^3 + bx^2 + cx + d$$

## 3. 탐구 방법과 수행 과정
- **선택한 방법 및 도구:** 제미나이 AI 튜터 소크라테스식 문답, 손계산 단계별 갱신표, Geogebra 기하 작도
- **세운 가설:** 특정 가중치나 기하학적 조건이 변화할 때, 최적 해의 경로 또는 접선이 불연속적으로 전환될 것이다.
- **실제 수행 내용:**
  1. ${topic.steps[0]}
  2. ${topic.steps[1]}
  3. ${topic.steps[2]}
- **확인된 핵심 증거:**
  - [E01] ${topic.title} 단계별 수치 계산표 (손작성)

## 4. 결과와 검증
- **중심질문에 대한 답:**
  작은 수치 예시를 통해 직접 계산하고 제미나이 튜터와 검산한 결과, 가설이 수학적으로 타당함을 검증함.
- **검증 데이터 및 대조표:**
| 구분 | 측정/계산값 | 검증 기준값 | 일치 여부 |
|---|---|---|---|
| 사례 1 | 기본 조건 모델 | 기준치 | 일치 |
| 사례 2 | 변형 조건 모델 | 대안치 | 일치 |

## 5. 한계와 후속 탐구
- **자료 및 모형의 한계:** ${topic.limitations}
- **결론의 유효 범위:** 이번 소규모 모형에서 확인된 성질이며, 일반적인 조건으로 무리하게 확대 해석하지 않는다.
- **후속 탐구 과제:** 본 탐구에서 확인된 원리를 바탕으로 대규모 데이터셋 또는 일반 다항식으로 확장하여 후속 탐구를 진행하고자 함.

## 6. 참고자료와 AI 활용
- **직접 확인한 자료:**
  - ${topic.refIds.map(id => `[${id}] 공식 자료 및 관련 문헌`).join('\n  - ')}
- **AI 도구 활용 명세:**
  - 활용 도구: Google Gemini
  - 활용 목적: 개념 심화 이해, 알고리즘 단계별 검산 및 반례 검토
  - 학생 직접 수행: 가중치 수치 대입 손계산, 갱신표 작성, 결과 해석 및 보고서 최종 작성
`;
}
