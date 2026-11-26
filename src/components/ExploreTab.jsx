import React, { useState, useMemo } from 'react';
import { Search, Compass, ChevronRight, CheckCircle2 } from 'lucide-react';
import { allTopics, activitiesList, fieldCategories, inquiryTypes, difficultyLevels } from '../data';
import TopicDetailModal from './TopicDetailModal';

export default function ExploreTab({ currentTopic, onSelectTopicForReport, isTeacherMode }) {
  const [selectedActivity, setSelectedActivity] = useState('전체');
  const [selectedField, setSelectedField] = useState('전체');
  const [selectedType, setSelectedType] = useState('전체');
  const [selectedLevel, setSelectedLevel] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalTopic, setActiveModalTopic] = useState(null);

  // Filter topics
  const filteredTopics = useMemo(() => {
    return allTopics.filter((t) => {
      // Activity filter
      if (selectedActivity !== '전체' && t.activity !== selectedActivity) {
        return false;
      }
      // Field filter
      if (selectedField !== '전체') {
        if (selectedField === '순수수학 심화 / 진로 미정') {
          if (t.type !== '순수수학' && !t.fields.includes('수학')) return false;
        } else {
          const match = t.fields.some(f => selectedField.includes(f) || f.includes(selectedField));
          if (!match) return false;
        }
      }
      // Type filter
      if (selectedType !== '전체' && t.type !== selectedType) {
        return false;
      }
      // Level filter
      if (selectedLevel !== '전체' && t.level !== selectedLevel) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inId = t.id.toLowerCase().includes(q);
        const inTitle = t.title.toLowerCase().includes(q);
        const inQuestion = t.coreQuestion.toLowerCase().includes(q);
        const inConcepts = t.mathConcepts.toLowerCase().includes(q);
        const inFields = t.fields.some(f => f.toLowerCase().includes(q));
        if (!inId && !inTitle && !inQuestion && !inConcepts && !inFields) {
          return false;
        }
      }
      return true;
    });
  }, [selectedActivity, selectedField, selectedType, selectedLevel, searchQuery]);

  return (
    <div className="max-w-screen-2xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Top Filter & Search Bar (Paper Box) */}
      <div className="bg-white rounded-3xl border border-[rgba(47,45,45,0.14)] p-6 shadow-paper-sm space-y-5">
        {/* Activity Tabs */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-xs font-black text-[#2f2d2d] uppercase tracking-wider block">
              동아리 활동별 분류 (4대 활동 + 그래프 확장 30개)
            </label>
            <span className="font-pen text-base text-[#8a5a12] hidden sm:inline -rotate-1">
              활동을 선택하면 딱 맞는 주제만 모아볼 수 있어요 ✎
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {activitiesList.map((act) => {
              const count = act === '전체' ? allTopics.length : allTopics.filter(t => t.activity === act).length;
              const isSelected = selectedActivity === act;
              return (
                <button
                  key={act}
                  onClick={() => setSelectedActivity(act)}
                  className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 ${
                    isSelected
                      ? 'bg-[#d02e2e] text-white shadow-sm'
                      : 'bg-[#fffdf7] text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] hover:bg-[#f6eed2]'
                  }`}
                >
                  {act} <span className="text-[11px] opacity-80">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Filters & Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[rgba(47,45,45,0.08)]">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="주제 ID, 제목, 질문, 개념 검색..."
              className="w-full text-xs pl-10 pr-3 py-2.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] focus:ring-1 focus:ring-[#d02e2e]"
            />
          </div>

          {/* Field Filter */}
          <div>
            <select
              value={selectedField}
              onChange={(e) => setSelectedField(e.target.value)}
              className="w-full text-xs px-3 py-2.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] text-[#2f2d2d] font-medium"
            >
              <option value="전체">관심 분야: 전체</option>
              {fieldCategories.filter(f => f !== '전체').map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full text-xs px-3 py-2.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] text-[#2f2d2d] font-medium"
            >
              <option value="전체">탐구 유형: 전체</option>
              {inquiryTypes.filter(t => t !== '전체').map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Level Filter */}
          <div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full text-xs px-3 py-2.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] text-[#2f2d2d] font-medium"
            >
              <option value="전체">학습 부담(수준): 전체</option>
              {difficultyLevels.filter(l => l !== '전체').map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Status / Active Count */}
        <div className="flex items-center justify-between text-xs text-[#2f2d2db8] pt-1">
          <div>
            총 <strong className="text-[#2f2d2d] font-black">{allTopics.length}개</strong> 주제 중{' '}
            <strong className="text-[#d02e2e] font-black">{filteredTopics.length}개</strong> 표시 중
          </div>
          {(selectedActivity !== '전체' || selectedField !== '전체' || selectedType !== '전체' || selectedLevel !== '전체' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedActivity('전체');
                setSelectedField('전체');
                setSelectedType('전체');
                setSelectedLevel('전체');
                setSearchQuery('');
              }}
              className="text-xs text-[#d02e2e] hover:underline font-bold"
            >
              필터 초기화 ↺
            </button>
          )}
        </div>
      </div>

      {/* 70 Topics Grid (Paper Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTopics.map((topic) => {
          const isCurrent = currentTopic && currentTopic.id === topic.id;
          const levelBadgeClass =
            topic.level === '기본'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : topic.level === '발전'
              ? 'bg-[#fdf8ea] text-[#8a5a12] border-[#e0a951]/40'
              : 'bg-[#fdf2f2] text-[#d02e2e] border-[#d02e2e]/30';

          return (
            <div
              key={topic.id}
              onClick={() => setActiveModalTopic(topic)}
              className={`paper-card p-5 cursor-pointer flex flex-col justify-between group relative ${
                isCurrent
                  ? 'border-[#d02e2e] ring-2 ring-[#d02e2e]/20'
                  : ''
              }`}
            >
              {isCurrent && (
                <div className="absolute -top-2.5 right-4 bg-[#d02e2e] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-paper-sm flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>현재 선택된 주제</span>
                </div>
              )}

              <div className="space-y-3">
                {/* Meta Tags */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-mono font-black px-2 py-0.5 rounded-md bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40 text-xs">
                      {topic.id}
                    </span>
                    <span className="text-[#2f2d2db8] font-bold text-[11px]">
                      {topic.activity}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${levelBadgeClass}`}>
                      {topic.level}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {topic.duration}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-[#2f2d2d] group-hover:text-[#d02e2e] transition-colors leading-snug">
                  {topic.title}
                </h3>

                {/* Core Question Quote */}
                <p className="text-xs text-[#2f2d2d] leading-relaxed bg-[#fffdf7] p-3 rounded-xl border border-[rgba(47,45,45,0.08)] line-clamp-3 font-normal">
                  "{topic.coreQuestion}"
                </p>

                {/* Fields */}
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] px-2 py-0.5 bg-[#fdf8ea] text-[#8a5a12] rounded-full border border-[#e0a951]/40 font-bold">
                    📖 선행이론
                  </span>
                  {topic.fields.map((f, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 bg-[#f6eed2] text-[#8a5a12] rounded-full border border-[rgba(47,45,45,0.08)] font-medium">
                      #{f}
                    </span>
                  ))}
                  <span className="text-[10px] px-2 py-0.5 bg-[#fdf2f2] text-[#d02e2e] rounded-full font-medium">
                    {topic.type}
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3.5 mt-3 border-t border-[rgba(47,45,45,0.08)] flex items-center justify-between text-xs text-[#d02e2e] font-bold">
                <span className="group-hover:underline">질문 선택 & 프롬프트 발급</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-[rgba(47,45,45,0.14)] p-8 space-y-3 shadow-paper-sm">
          <p className="text-[#2f2d2db8] text-sm font-medium">
            선택한 조건에 부합하는 탐구 주제가 없습니다.
          </p>
          <button
            onClick={() => {
              setSelectedActivity('전체');
              setSelectedField('전체');
              setSelectedType('전체');
              setSelectedLevel('전체');
              setSearchQuery('');
            }}
            className="text-xs text-[#d02e2e] font-bold hover:underline"
          >
            모든 필터 초기화 ↺
          </button>
        </div>
      )}

      {/* Topic Detail Modal */}
      <TopicDetailModal
        topic={activeModalTopic}
        isOpen={!!activeModalTopic}
        onClose={() => setActiveModalTopic(null)}
        onSelectTopicForReport={onSelectTopicForReport}
        isTeacherMode={isTeacherMode}
      />
    </div>
  );
}
