import React, { useState } from 'react';

export default function StudentInfoModal({ isOpen, onClose, studentInfo, onSave }) {
  if (!isOpen) return null;

  const [form, setForm] = useState(studentInfo || {
    school: '비아고등학교',
    grade: '2',
    classNum: '3',
    studentNum: '',
    name: ''
  });

  const handleChange = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }));
  };

  const handleStudentIdShortcut = (val) => {
    // 5자리 숫자 (예: 20315 -> 2학년 3반 15번)
    if (/^\d{5}$/.test(val)) {
      const g = val[0];
      const c = String(parseInt(val.substring(1, 3), 10));
      const n = String(parseInt(val.substring(3, 5), 10));
      setForm(prev => ({
        ...prev,
        grade: g,
        classNum: c,
        studentNum: n
      }));
    } else {
      handleChange('studentNum', val);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#21110e66] backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in no-print">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-paper-lg border border-[rgba(47,45,45,0.16)]">
        {/* Modal Header */}
        <div className="bg-[#2f2d2d] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl">🏫</span>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">비아고등학교 학생 탐구 프로필</h3>
              <p className="text-[11px] text-slate-300">A4 보고서 및 서식 헤더에 자동으로 연동됩니다.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs"
          >
            ✕
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-medium text-[#2f2d2d]">
          <div>
            <label className="block text-[11px] font-bold text-[#2f2d2db8] mb-1">학교명</label>
            <input
              type="text"
              value={form.school}
              onChange={(e) => handleChange('school', e.target.value)}
              className="w-full px-3 py-2 bg-[#f6eed2]/50 border border-[rgba(47,45,45,0.14)] rounded-xl font-bold"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-[#2f2d2db8] mb-1">학년</label>
              <input
                type="text"
                value={form.grade}
                onChange={(e) => handleChange('grade', e.target.value)}
                placeholder="2"
                className="w-full px-3 py-2 bg-[#fffdf7] border border-[rgba(47,45,45,0.14)] rounded-xl focus:border-[#d02e2e] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#2f2d2db8] mb-1">반</label>
              <input
                type="text"
                value={form.classNum}
                onChange={(e) => handleChange('classNum', e.target.value)}
                placeholder="3"
                className="w-full px-3 py-2 bg-[#fffdf7] border border-[rgba(47,45,45,0.14)] rounded-xl focus:border-[#d02e2e] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#2f2d2db8] mb-1">번호</label>
              <input
                type="text"
                value={form.studentNum}
                onChange={(e) => handleStudentIdShortcut(e.target.value)}
                placeholder="15 (또는 20315)"
                className="w-full px-3 py-2 bg-[#fffdf7] border border-[rgba(47,45,45,0.14)] rounded-xl focus:border-[#d02e2e] focus:outline-none"
              />
            </div>
          </div>
          <p className="text-[10px] text-[#8a5a12]">
            💡 5자리 숫자(예: 20315)를 번호 칸에 입력하면 학년·반·번호로 자동 분리됩니다.
          </p>

          <div>
            <label className="block text-[11px] font-bold text-[#2f2d2db8] mb-1">학생 성명 (이름)</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="예: 홍길동"
              required
              className="w-full px-3 py-2.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.14)] rounded-xl font-bold text-sm focus:border-[#d02e2e] focus:outline-none"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold transition-colors"
            >
              닫기
            </button>
            <button
              type="submit"
              className="flex-2 py-2.5 px-6 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-white text-xs font-black shadow-paper-sm transition-all"
            >
              ✨ 저장하고 보고서에 반영하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
