import React, { useState } from 'react';
import { Lock, KeyRound, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function TeacherAuthModal({ isOpen, onClose, onSuccess }) {
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // 기본 교사 PIN: '1234' (사용자 편의를 위해 모달 하단에 안내)
  const CORRECT_PIN = '1234';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin.trim() === CORRECT_PIN) {
      setErrorMsg('');
      setPin('');
      onSuccess();
      onClose();
    } else {
      setErrorMsg('비밀번호(PIN)가 일치하지 않습니다. (기본 PIN: 1234)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#21110e66] backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in no-print">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-paper-lg border border-[rgba(47,45,45,0.16)] flex flex-col">
        {/* Header */}
        <div className="bg-[#2f2d2d] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">교사 인증 (Teacher Mode)</h3>
              <p className="text-[11px] text-slate-300">지도교사용 평가 관점 및 관찰 기준 보호</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-3.5 bg-[#fdf8ea] border border-[#e0a951]/40 rounded-2xl text-xs text-[#8a5a12] space-y-1">
            <div className="font-bold flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-[#e0a951]" />
              <span>학생 화면과의 분리 목적:</span>
            </div>
            <p className="leading-relaxed text-[#2f2d2d]">
              교사용 평가 관점(생기부 관찰 기준, 대학별 평가 잣대)이 학생에게 노출되어 억지 맞춤형 서사가 작성되는 것을 방지합니다.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-[#2f2d2d] flex items-center space-x-1">
              <KeyRound className="w-3.5 h-3.5 text-[#d02e2e]" />
              <span>교사 인증 PIN (4자리 번호)</span>
            </label>
            <input
              type="password"
              maxLength={8}
              autoFocus
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setErrorMsg('');
              }}
              placeholder="PIN 번호를 입력하세요 (기본: 1234)"
              className="w-full text-center tracking-[0.5em] text-lg font-mono px-4 py-3 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e] focus:ring-1 focus:ring-[#d02e2e]"
            />
          </div>

          {errorMsg && (
            <div className="p-2.5 bg-red-50 text-red-700 text-xs font-bold rounded-xl border border-red-200 flex items-center space-x-1.5">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium">
              💡 초기 기본 PIN 번호: <strong className="text-[#d02e2e] font-mono">1234</strong>
            </span>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.14)] text-xs font-bold text-[#2f2d2d]"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#d02e2e] hover:bg-[#b32323] text-white text-xs font-bold shadow-paper-sm transition-all"
              >
                교사 모드 접속
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
