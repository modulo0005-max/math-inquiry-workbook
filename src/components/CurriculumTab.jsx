import React, { useState, useMemo } from 'react';
import { Search, BookOpenCheck, ChevronRight, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { curriculumQuestions, curriculumSubjects } from '../data/curriculumQuestions';
import CurriculumDetailModal from './CurriculumDetailModal';
import MarkdownRenderer from './MarkdownRenderer';

export default function CurriculumTab({ onSelectCurriculumTopicForReport }) {
  const [selectedTrack, setSelectedTrack] = useState('standard'); // 'standard' (24) | 'advanced' (32)
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState(null);

  // Filtered list
  const filteredQuestions = useMemo(() => {
    return curriculumQuestions.filter(q => {
      // 1. Track filter
      if (q.track !== selectedTrack) return false;

      // 2. Subject filter
      if (selectedSubject !== 'all' && q.subjectKey !== selectedSubject) return false;

      // 3. Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inId = q.id.toLowerCase().includes(query);
        const inSubject = q.subject.toLowerCase().includes(query);
        const inUnit = q.unit.toLowerCase().includes(query);
        const inTitle = q.title.toLowerCase().includes(query);
        const inQuestion = q.question.toLowerCase().includes(query);
        const inConcepts = q.mathConcepts.toLowerCase().includes(query);
        if (!inId && !inSubject && !inUnit && !inTitle && !inQuestion && !inConcepts) {
          return false;
        }
      }

      return true;
    });
  }, [selectedTrack, selectedSubject, searchQuery]);

  const standardCount = curriculumQuestions.filter(q => q.track === 'standard').length;
  const advancedCount = curriculumQuestions.filter(q => q.track === 'advanced').length;

  return (
    <div className="max-w-screen-2xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      {/* 1. Hero Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-[rgba(47,45,45,0.14)] shadow-paper-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-black text-[#8a5a12] bg-[#fdf8ea] px-3 py-1 rounded-full border border-[#e0a951]/40 flex items-center gap-1.5">
              <BookOpenCheck className="w-3.5 h-3.5 text-[#d02e2e]" />
              <span>2022 개정 교육과정 8대 과목 성취기준 연계</span>
            </span>
            <span className="text-[10px] font-bold bg-[#fdf2f2] text-[#d02e2e] px-2.5 py-0.5 rounded-full border border-[#d02e2e]/30">
              전체 56개 엄선 질문
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2f2d2d] tracking-tight">
            수학 교과 교육과정 연계 탐구실
          </h2>
          <p className="text-xs sm:text-sm text-[#2f2d2db8] leading-relaxed">
            정규 수학 수업의 단원 성취기준과 동아리 심화 수리 모델을 융합하여, 과목별 세부능력 및 특기사항(세특)으로 이어지는 나만의 독창적인 수리 탐구 보고서를 완성합니다.
          </p>
        </div>

        {/* 🟢 표준 탐구 vs 🔥 심화 탐구 트랙 스위처 */}
        <div className="bg-[#f6eed2]/60 p-1.5 rounded-2xl border border-[#e0a951]/40 flex items-center gap-1.5 shrink-0 self-start lg:self-center shadow-inner">
          <button
            onClick={() => setSelectedTrack('standard')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              selectedTrack === 'standard'
                ? 'bg-[#10b981] text-white shadow-paper-sm scale-100'
                : 'text-[#2f2d2db8] hover:text-[#2f2d2d] hover:bg-white/50'
            }`}
          >
            <span>🟢 표준 탐구 트랙</span>
            <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-black">
              {standardCount}문항
            </span>
          </button>
          <button
            onClick={() => setSelectedTrack('advanced')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              selectedTrack === 'advanced'
                ? 'bg-[#d02e2e] text-white shadow-paper-sm scale-100'
                : 'text-[#2f2d2db8] hover:text-[#2f2d2d] hover:bg-white/50'
            }`}
          >
            <span>🔥 심화 탐구 트랙</span>
            <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-black">
              {advancedCount}문항
            </span>
          </button>
        </div>
      </div>

      {/* 2. Controls Bar: 8-Subject Pills & Search */}
      <div className="bg-white rounded-3xl p-5 border border-[rgba(47,45,45,0.14)] shadow-paper-sm space-y-4">
        {/* Subject Filter Pills */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-[#2f2d2d] block uppercase tracking-wider">
            교과목 선택 (2022 개정 8대 과목)
          </span>
          <span className="text-xs text-[#8a5a12] font-medium hidden sm:inline font-pen">
            배우고 있는 과목을 누르면 관련 질문만 모아볼 수 있어요 ✎
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {curriculumSubjects.map(sub => {
            const count = sub.id === 'all' 
              ? curriculumQuestions.filter(q => q.track === selectedTrack).length
              : curriculumQuestions.filter(q => q.track === selectedTrack && q.subjectKey === sub.id).length;
            const isSelected = selectedSubject === sub.id;

            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSubject(sub.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 ${
                  isSelected
                    ? selectedTrack === 'standard' ? 'bg-[#10b981] text-white' : 'bg-[#d02e2e] text-white'
                    : 'bg-[#fffdf7] text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] hover:bg-[#f6eed2]'
                }`}
              >
                {sub.name} <span className="text-[11px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="pt-2 border-t border-[rgba(47,45,45,0.08)]">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="단원명(행렬, 미분, 수열 등), 핵심 개념, 질문 내용 검색..."
              className="w-full text-xs pl-10 pr-3 py-2.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] focus:ring-1 focus:ring-[#d02e2e]"
            />
          </div>
        </div>
      </div>

      {/* 3. Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredQuestions.map(item => (
          <div
            key={item.id}
            onClick={() => setActiveModalItem(item)}
            className="paper-card p-5 cursor-pointer flex flex-col justify-between group hover:border-[#d02e2e] transition-all hover:-translate-y-0.5"
          >
            <div className="space-y-3">
              {/* Meta Top */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5">
                  <span className="font-mono font-black px-2 py-0.5 rounded-md bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40 text-xs">
                    {item.id}
                  </span>
                  <span className="text-[#2f2d2d] font-bold text-xs bg-white px-2 py-0.5 rounded-full border border-[rgba(47,45,45,0.1)]">
                    {item.subject}
                  </span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  item.track === 'advanced'
                    ? 'bg-[#fdf2f2] text-[#d02e2e] border-[#d02e2e]/30'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                }`}>
                  {item.track === 'advanced' ? '🔥 심화' : '🟢 표준'}
                </span>
              </div>

              {/* Title & Unit */}
              <div>
                <span className="text-[11px] font-bold text-[#8a5a12] block mb-0.5">
                  [{item.unit}]
                </span>
                <h3 className="text-base font-bold text-[#2f2d2d] group-hover:text-[#d02e2e] transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>

              {/* Question preview */}
              <div className="text-xs text-[#2f2d2d] leading-relaxed bg-[#fffdf7] p-3 rounded-xl border border-[rgba(47,45,45,0.08)] line-clamp-3 font-normal">
                <MarkdownRenderer content={item.question} />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="text-[10px] px-2 py-0.5 bg-[#f6eed2] text-[#8a5a12] rounded-full border border-[rgba(47,45,45,0.08)] font-medium">
                  #{item.mathConcepts.split(',')[0]}
                </span>
                <span className="text-[10px] px-2 py-0.5 bg-white text-slate-600 rounded-full border border-[rgba(47,45,45,0.1)] font-medium">
                  동아리 {item.refClubTopicId} 연계
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-3.5 mt-3 border-t border-[rgba(47,45,45,0.08)] flex items-center justify-between text-xs text-[#d02e2e] font-bold">
              <span className="group-hover:underline">세특 질문 선택 & 프롬프트 발급</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredQuestions.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-[rgba(47,45,45,0.12)] p-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#fdf8ea] text-[#8a5a12] flex items-center justify-center mx-auto text-xl font-bold">
            ?
          </div>
          <h4 className="text-base font-bold text-[#2f2d2d]">검색 조건에 맞는 교과 질문이 없습니다.</h4>
          <p className="text-xs text-slate-500">다른 과목을 선택하거나 검색어를 변경해 보세요.</p>
        </div>
      )}

      {/* Detail Modal */}
      {activeModalItem && (
        <CurriculumDetailModal
          item={activeModalItem}
          onClose={() => setActiveModalItem(null)}
          onSelectForReport={onSelectCurriculumTopicForReport}
        />
      )}
    </div>
  );
}
