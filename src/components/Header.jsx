import React from 'react';
import { Compass, FileText, GraduationCap, Info, ExternalLink, Printer, User, Type, Lock, Unlock, BookOpenCheck } from 'lucide-react';

export default function Header({
  activeTab,
  setActiveTab,
  currentTopic,
  studentInfo,
  onOpenStudentModal,
  fontTheme = 'hybrid',
  onFontChange,
  isTeacherMode = false,
  onOpenTeacherAuth,
  onTeacherLogout
}) {
  const navItems = [
    { id: 'intro', label: '1. 📖 시작 가이드', icon: Info },
    { id: 'explore', label: '2. 🧭 동아리 심화 탐구 (70선)', icon: Compass },
    {
      id: 'curriculum',
      label: '3. 🎓 2022 교육과정 연계 (56선)',
      icon: BookOpenCheck,
    },
    { id: 'report', label: '4. 📝 A4 보고서 작성·출력', icon: FileText },
    {
      id: 'teacher',
      label: isTeacherMode ? '5. 🔓 교사용 지도실' : '5. 🔒 교사용 지도실',
      icon: GraduationCap
    },
  ];

  const fontOptions = [
    { id: 'hybrid', name: '하이브리드 (지마켓 + 프리텐다드)' },
    { id: 'pretendard', name: '프리텐다드 (Pretendard)' },
    { id: 'suit', name: 'SUIT (수트)' },
    { id: 'spoqa', name: '스포카 한 산스 (Spoqa)' },
    { id: 'ridi', name: '리디바탕 (RIDI)' },
    { id: 'maru', name: '마루 부리 (Maru Buri)' },
    { id: 'kopub', name: '코펍바탕 (KoPub)' },
    { id: 'paperlogy', name: '페이퍼로지 (Paperlogy)' },
  ];

  const studentDisplay = studentInfo?.name
    ? `${studentInfo.grade}학년 ${studentInfo.classNum}반 ${studentInfo.name}`
    : '학생 정보 입력';

  return (
    <header className="sticky top-0 z-30 bg-[#fffae7ed] backdrop-blur-md border-b border-[rgba(47,45,45,0.12)] no-print">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo & Editorial Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('explore')}>
            <div className="w-10 h-10 rounded-xl bg-white border border-[rgba(47,45,45,0.14)] shadow-paper-sm flex items-center justify-center text-[#d02e2e] font-black text-xl hover:rotate-3 transition-transform">
              ∑
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40">
                  비아고 수학동아리
                </span>
                <span className="font-pen text-sm text-[#d02e2e] hidden sm:inline -rotate-1">
                  ✎ 수리 탐구로 완성하는 A4 보고서
                </span>
                {isTeacherMode && (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#fdf2f2] text-[#d02e2e] border border-[#d02e2e]/30 animate-pulse">
                    🔓 교사 모드 활성
                  </span>
                )}
              </div>
              <h1 className="text-base sm:text-xl font-black text-[#2f2d2d] tracking-tight leading-tight flex items-center">
                수학 탐구 멘토
                <span className="text-[#d02e2e] font-serif ml-0.5 animate-pulse">.</span>
              </h1>
            </div>
          </div>

          {/* Quick Font Selector & Teacher Mode & Student Profile Badge */}
          <div className="flex items-center space-x-2">
            {/* Real-time Font Selector Dropdown */}
            <div className="relative flex items-center">
              <label htmlFor="font-switcher" className="hidden 2xl:flex items-center space-x-1 text-xs font-bold text-[#8a5a12] mr-1.5">
                <Type className="w-3.5 h-3.5 text-[#d02e2e]" />
                <span>글씨체:</span>
              </label>
              <select
                id="font-switcher"
                value={fontTheme}
                onChange={(e) => onFontChange && onFontChange(e.target.value)}
                className="text-xs font-bold px-2.5 py-1.5 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.16)] text-[#2f2d2d] focus:outline-none focus:border-[#d02e2e] shadow-paper-sm cursor-pointer transition-colors"
                title="글씨체 실시간 변경"
              >
                {fontOptions.map(opt => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Teacher Mode Button (EduTutor Signature) */}
            {isTeacherMode ? (
              <button
                onClick={onTeacherLogout}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-[#fdf2f2] hover:bg-[#fae4e4] border border-[#d02e2e]/40 text-xs text-[#d02e2e] font-bold transition-all shadow-paper-sm active:scale-95"
                title="교사 모드 해제 (학생 모드로 전환)"
              >
                <Unlock className="w-3.5 h-3.5 text-[#d02e2e]" />
                <span>교사모드 ON</span>
              </button>
            ) : (
              <button
                onClick={onOpenTeacherAuth}
                className="flex items-center space-x-1 px-2.5 py-1.5 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.16)] text-xs text-slate-600 font-bold transition-all shadow-paper-sm active:scale-95"
                title="지도교사 전용 모드 로그인 (PIN 1234)"
              >
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">교사 로그인</span>
              </button>
            )}

            <button
              onClick={onOpenStudentModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#fdf8ea] hover:bg-[#f6eed2] border border-[#e0a951]/50 text-xs text-[#8a5a12] font-bold transition-all shadow-paper-sm active:scale-95"
              title="클릭하여 학생 정보 수정"
            >
              <span>🏫 비아고</span>
              <span className="text-[#2f2d2d] font-black">{studentDisplay}</span>
              <span className="text-[10px] text-[#d02e2e]">✏️</span>
            </button>

            {/* External Gemini Link Button */}
            <a
              href="https://gemini.google.com/app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-bold rounded-full text-[#2f2d2d] bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.16)] transition-all shadow-paper-sm hover:scale-[1.02] active:scale-95"
              title="Google Gemini AI 열기"
            >
              <span>제미나이 열기</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#d02e2e]" />
            </a>

            {activeTab === 'report' && (
              <button
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-1.5 text-xs font-bold rounded-full text-white bg-[#d02e2e] hover:bg-[#b32323] transition-all shadow-sm hover:scale-[1.02] active:scale-95"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>A4 인쇄</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation (4 Tabs) */}
        <nav className="flex space-x-6 overflow-x-auto pb-2 scrollbar-none pt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group flex items-center space-x-2 py-2 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors navlink-marker ${isActive ? 'active text-[#d02e2e]' : 'text-[#2f2d2db8] hover:text-[#2f2d2d]'
                  }`}
              >
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-[#d02e2e]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-[#d02e2e] text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
