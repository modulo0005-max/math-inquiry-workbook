# 📐 비아고등학교 수학동아리 탐구 워크북 (Math Inquiry Workbook)

> **2022 개정 교육과정 연계 및 고교 수학동아리 심화 탐구 멘토 시스템**  
> 정규 수업의 성취기준과 동아리 활동을 융합하여, 과목별 세부능력 및 특기사항(세특)과 연결되는 고품질 A4 수리 탐구 보고서를 작성할 수 있도록 지원하는 웹 애플리케이션입니다.

---

## ✨ 주요 기능 (Key Features)

1. **🧭 동아리 심화 탐구 (총 70선):**
   - 다익스트라 최단경로, 크루스칼 MST, 종이접기 삼차방정식 수치해석, 매듭이론, 켈러 추측 등 고교 수학을 넘어서는 70가지 심화 수리 모델 제공.
   - 단계별 소크라테스식 문답 AI 프롬프트 생성 (개념 학습, 오류 정정, 손계산 검증, 반례 분석).

2. **🎓 2022 개정 교육과정 연계 탐구실 (총 56선):**
   - 공통수학1·2, 기본수학1·2, 대수, 미적분I, 확률과 통계 등 8대 정규 과목 성취기준 1:1 연계.
   - 🟢 표준 탐구 트랙 / 🔥 심화 탐구 트랙 스위처 지원.
   - 진로 희망(의약학, IT/인공지능, 공학, 경제경영, 자연과학 등)과 융합한 개별화 질문 설계 지원.

3. **📝 A4 표준 규격 탐구 보고서 렌더링 & 인쇄:**
   - 교육부 학교생활기록부 기재 표준 6대 목차 구조(탐구 동기, 수학적 배경, 수행 과정, 결과와 검증, 한계와 후속, 참고자료).
   - KaTeX 기반 고해상도 수식 렌더링($...$, $$...$$).
   - 브라우저 인쇄(`@media print`) 시 A4 용지 규격에 맞춤 최적화 레이아웃(여백 20mm, 머리글/바닥글, 결재선 포함).

4. **🔤 지능형 폰트 테마 시스템:**
   - 지마켓 산스 + 프리텐다드 하이브리드, SUIT, 스포카 한 산스, 리디바탕, 코펍바탕 등 8종 타이포그래피 프리셋 지원.

---

## 🛠️ 기술 스택 (Tech Stack)

- **Frontend:** React 18, Vite 5
- **Styling:** Tailwind CSS 3, Paper Skeuomorphism Design System
- **Math Engine:** KaTeX (`katex`, LaTeX rendering)
- **Icons:** Lucide React
- **State & Storage:** React Hooks, LocalStorage / SessionStorage Persistence

---

## 🚀 빠른 시작 (Getting Started)

### 1. 패키지 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```
브라우저에서 `http://localhost:3000`으로 접속합니다.

### 3. 프로덕션 빌드
```bash
npm run build
```
빌드된 결과물은 `dist/` 폴더에 생성됩니다.

---

## 📂 프로젝트 구조 (Project Structure)

```
d:\동아리 탐구보고서/
├── src/
│   ├── components/       # UI 컴포넌트 (ExploreTab, CurriculumTab, ReportTab 등)
│   ├── data/             # 탐구 질문 70선 및 2022 교과 연계 56선 데이터베이스
│   ├── utils/            # Gemini 프롬프트 파서, 로컬 스토리지 관리자
│   ├── App.jsx           # 메인 레이아웃 및 탭 라우터
│   ├── main.jsx          # React 엔트리포인트
│   └── index.css         # 전역 테마 및 인쇄(@media print) 스타일시트
├── index.html            # HTML 셸 (웹폰트 및 KaTeX CDN 로드)
├── tailwind.config.js    # 커스텀 폰트 및 페이퍼 섀도우 설정
├── vite.config.js        # 번들러 및 청크 스플릿 최적화 설정
└── package.json
```

---

## 📄 라이선스 (License)

본 프로젝트는 비아고등학교 수학동아리 교육용 목적으로 개발되었습니다.


## 2026년 12월 22일 종이접기 체험

중근의 중복도와 서로 다른 접기선의 수를 구분하도록 교정했습니다. 이중근과 단순근이면 2개, 삼중근만 있으면 1개입니다.

- [종이접기 삼차방정식 체험 웹앱](https://modulo0005-max.github.io/math-inquiry-workbook/origami-20261222/)
- [학생용 체험지와 접기 도안](https://modulo0005-max.github.io/math-inquiry-workbook/origami-20261222/student.html)
- [교사용 해설과 50분 운영안](https://modulo0005-max.github.io/math-inquiry-workbook/origami-20261222/teacher.html)

A4, 실제 크기 100%, 단면 인쇄. 학생용은 2쪽입니다. 반투명 종이를 준비하고 실제 측정값과 이론값을 구분합니다.
