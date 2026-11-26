import React, { useState, useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import StudentInfoModal from './components/StudentInfoModal';
import TeacherAuthModal from './components/TeacherAuthModal';

// 동적 import로 각 탭 컴포넌트를 코드 스플릿 (초기 로딩 최적화)
const IntroTab = lazy(() => import('./components/IntroTab'));
const ExploreTab = lazy(() => import('./components/ExploreTab'));
const CurriculumTab = lazy(() => import('./components/CurriculumTab'));
const ReportTab = lazy(() => import('./components/ReportTab'));
const TeacherGuideTab = lazy(() => import('./components/TeacherGuideTab'));
import { allTopics } from './data';
import { curriculumQuestions, convertCurriculumToTopic } from './data/curriculumQuestions';
import { loadCurrentTopicId, saveCurrentTopicId, loadStudentInfo, saveStudentInfo, saveReportContent } from './utils/storage';
import { generateCanvasReportPrompt } from './utils/geminiParser';

export default function App() {
  const [activeTab, setActiveTab] = useState('explore');
  const [currentTopicId, setCurrentTopicId] = useState(loadCurrentTopicId);
  const [currentTopic, setCurrentTopic] = useState(() => {
    const id = loadCurrentTopicId();
    const club = allTopics.find(t => t.id === id);
    if (club) return club;
    const curr = curriculumQuestions.find(q => q.id === id);
    if (curr) return convertCurriculumToTopic(curr);
    return allTopics[0];
  });
  const [activeSubQuestion, setActiveSubQuestion] = useState('');
  const [studentInfo, setStudentInfo] = useState(loadStudentInfo);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isTeacherAuthModalOpen, setIsTeacherAuthModalOpen] = useState(false);

  // 교사 모드 분리 (sessionStorage 기반)
  const [isTeacherMode, setIsTeacherMode] = useState(() => {
    try {
      return sessionStorage.getItem('bia_teacher_mode') === 'true';
    } catch {
      return false;
    }
  });

  // 지마켓 + 프리텐다드 하이브리드를 기본값으로 확정!
  const [fontTheme, setFontTheme] = useState(() => {
    try {
      return localStorage.getItem('bia_font_theme') || 'hybrid';
    } catch {
      return 'hybrid';
    }
  });

  const handleFontChange = (newTheme) => {
    setFontTheme(newTheme);
    try {
      localStorage.setItem('bia_font_theme', newTheme);
    } catch (e) {
      console.error(e);
    }
  };

  const handleTeacherAuthSuccess = () => {
    setIsTeacherMode(true);
    try {
      sessionStorage.setItem('bia_teacher_mode', 'true');
    } catch (e) {
      console.error(e);
    }
    setActiveTab('teacher');
  };

  const handleTeacherLogout = () => {
    setIsTeacherMode(false);
    try {
      sessionStorage.removeItem('bia_teacher_mode');
    } catch (e) {
      console.error(e);
    }
    if (activeTab === 'teacher') {
      setActiveTab('explore');
    }
  };

  const handleTabChange = (tabId) => {
    if (tabId === 'teacher' && !isTeacherMode) {
      setIsTeacherAuthModalOpen(true);
      return;
    }
    setActiveTab(tabId);
  };

  // Sync currentTopic when currentTopicId changes
  useEffect(() => {
    if (currentTopic && currentTopic.id === currentTopicId) return;
    const club = allTopics.find(item => item.id === currentTopicId);
    if (club) {
      setCurrentTopic(club);
      saveCurrentTopicId(club.id);
      return;
    }
    const curr = curriculumQuestions.find(q => q.id === currentTopicId);
    if (curr) {
      const topicObj = convertCurriculumToTopic(curr);
      setCurrentTopic(topicObj);
      saveCurrentTopicId(topicObj.id);
      return;
    }
  }, [currentTopicId]);

  // Handle selecting a topic from modal/cards to start report directly
  const handleSelectTopicForReport = (topic, activeQuestionText, selectedCareers) => {
    setCurrentTopicId(topic.id);
    setCurrentTopic(topic);
    saveCurrentTopicId(topic.id);
    if (activeQuestionText) {
      setActiveSubQuestion(activeQuestionText);
    }

    // Switch straight to A4 Report Tab
    setActiveTab('report');
  };

  const handleSaveStudentInfo = (newInfo) => {
    setStudentInfo(newInfo);
    saveStudentInfo(newInfo);
  };

  return (
    <div className={`min-h-[100dvh] flex flex-col bg-[#fffae7] text-[#2f2d2d] font-theme-${fontTheme}`}>
      {/* Top Navigation Bar with Student Profile Badge */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        currentTopic={currentTopic}
        studentInfo={studentInfo}
        onOpenStudentModal={() => setIsStudentModalOpen(true)}
        fontTheme={fontTheme}
        onFontChange={handleFontChange}
        isTeacherMode={isTeacherMode}
        onOpenTeacherAuth={() => setIsTeacherAuthModalOpen(true)}
        onTeacherLogout={handleTeacherLogout}
      />

      <main className="flex-1 pb-8 overflow-y-auto">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="text-center space-y-3">
              <div className="w-10 h-10 mx-auto rounded-xl bg-white border border-[rgba(47,45,45,0.14)] shadow-paper-sm flex items-center justify-center text-[#d02e2e] font-black text-xl animate-pulse">∑</div>
              <p className="text-xs text-[#2f2d2db8] font-bold">로딩 중...</p>
            </div>
          </div>
        }>
          {activeTab === 'intro' && (
            <IntroTab onStartExplore={() => handleTabChange('explore')} />
          )}
          {activeTab === 'explore' && (
            <ExploreTab
              currentTopic={currentTopic}
              onSelectTopicForReport={handleSelectTopicForReport}
              isTeacherMode={isTeacherMode}
            />
          )}
          {activeTab === 'curriculum' && (
            <CurriculumTab
              onSelectCurriculumTopicForReport={handleSelectTopicForReport}
            />
          )}
          {activeTab === 'report' && (
            <ReportTab
              currentTopic={currentTopic}
              studentInfo={studentInfo}
              activeSubQuestion={activeSubQuestion}
              onOpenStudentModal={() => setIsStudentModalOpen(true)}
            />
          )}
          {activeTab === 'teacher' && (
            <TeacherGuideTab onTeacherLogout={handleTeacherLogout} />
          )}
        </Suspense>
      </main>

      <footer className="bg-[#fffae7] border-t border-[rgba(47,45,45,0.12)] py-8 text-center text-xs text-[#2f2d2db8] no-print">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="font-bold text-[#2f2d2d] text-sm">
            비아고등학교 수학동아리 탐구 멘토 시스템 <span className="text-[#d02e2e]">.</span>
          </p>
          <p>
            다익스트라 · 크루스칼 · 종이접기 삼차방정식 · 매듭이론 · 그래프이론 확장 총 70개 주제 수록
          </p>
          <div className="flex items-center justify-center space-x-3 pt-1">
            <span className="text-[11px] text-[#2f2d2d80]">
              본 시스템은 엄밀한 수학적 모델링과 수치 검증을 바탕으로 완성도 높은 표준 A4 탐구보고서 작성을 지원합니다.
            </span>
            <span className="text-slate-300">|</span>
            {isTeacherMode ? (
              <button
                onClick={handleTeacherLogout}
                className="text-[11px] text-[#d02e2e] font-bold hover:underline flex items-center space-x-1"
              >
                <span>🔓 교사 모드 켜짐 (로그아웃)</span>
              </button>
            ) : (
              <button
                onClick={() => setIsTeacherAuthModalOpen(true)}
                className="text-[11px] text-slate-500 hover:text-[#d02e2e] font-bold hover:underline flex items-center space-x-1"
              >
                <span>🔒 교사 전용 로그인</span>
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Student Info Modal */}
      <StudentInfoModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        studentInfo={studentInfo}
        onSave={handleSaveStudentInfo}
      />

      {/* Teacher PIN Auth Modal */}
      <TeacherAuthModal
        isOpen={isTeacherAuthModalOpen}
        onClose={() => setIsTeacherAuthModalOpen(false)}
        onSuccess={handleTeacherAuthSuccess}
      />
    </div>
  );
}
