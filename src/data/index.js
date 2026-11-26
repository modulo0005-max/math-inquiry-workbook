import { topicsD } from './topicsD.js';
import { topicsK } from './topicsK.js';
import { topicsF } from './topicsF.js';
import { topicsN } from './topicsN.js';
import { topicsG } from './topicsG.js';
import { references } from './references.js';
import { careerQuestions, careerPromptSuffix } from './careerQuestions.js';
import { commonPrompts } from './commonPrompts.js';
import { promptsMeta } from './promptsMeta.js';

// All 70 topics combined
export const allTopics = [
  ...topicsD,
  ...topicsK,
  ...topicsF,
  ...topicsN,
  ...topicsG
];

export {
  topicsD,
  topicsK,
  topicsF,
  topicsN,
  topicsG,
  references,
  careerQuestions,
  commonPrompts,
  careerPromptSuffix
};

export const activitiesList = [
  '전체',
  '다익스트라',
  '크루스칼',
  '종이접기 삼차방정식',
  '매듭이론',
  '그래프이론 확장'
];

export const fieldCategories = [
  '전체',
  '수학·정보',
  '공학',
  '자연과학',
  '의료보건',
  '환경',
  '도시교통',
  '사회·정책',
  '경제경영·물류',
  '인문·수학사',
  '교육·디자인',
  '순수수학 심화 / 진로 미정'
];

export const inquiryTypes = [
  '전체',
  '실제 자료 적용',
  '응용 원리 모형화',
  '순수수학',
  '교육적 설계'
];

export const difficultyLevels = [
  '전체',
  '기본',
  '발전',
  '심화'
];

/**
 * Generate full, exact standalone Gemini Tutor Start Prompt for a topic (P-D01 ~ P-G30).
 * Reflects custom student question if chosen/edited, and appends selected career questions.
 */
export function generateStandalonePrompt(topic, options = {}) {
  const meta = promptsMeta[topic.id] || {
    firstQuestion: '이 주제를 시작하기 위해 어떤 점을 먼저 확인하고 싶니?',
    accuracyHeader: ''
  };

  const studentQuestion = options.studentQuestion || topic.coreQuestion;
  const selectedCareers = options.selectedCareers || [];

  // Format subquestions (70개 전 주제에 1순위 선행연구·이론 배경 질문 전수 확장)
  const fullSubQuestions = [
    `[선행연구·이론 배경] 교과 연계 개념(${topic.mathConcepts})의 엄밀한 정의와 선행 알고리즘/정리의 수학적 보장 원리는 무엇인가?`,
    ...topic.subQuestions
  ];
  const subqText = fullSubQuestions
    .map((sq, i) => `${i + 1}. ${sq}`)
    .join('\n');

  // Format steps
  const stepsText = topic.steps
    .map((st, i) => `${i + 1}. ${st}`)
    .join('\n');

  // Format outputs
  const outputsText = topic.expectedOutputs
    .split('/')
    .map(o => `- ${o.trim()}`)
    .join('\n');

  // Format references
  const refsText = topic.refIds
    .map(refId => {
      const r = references[refId];
      return r ? `${r.id}: ${r.title} — ${r.url}` : refId;
    })
    .join('\n');

  let prompt = `너는 고등학교 수학동아리 학생이 직접 탐구하도록 돕는 제미나이 튜터다.
이 프롬프트는 특정 주제용이다. 다른 주제의 예시로 대체하지 마.

[선택 주제]
ID: ${topic.id}
활동: ${topic.activity}
제목: ${topic.title}
질문: ${studentQuestion}
유형/수준: ${topic.type} / ${topic.level}
필요 개념: ${topic.mathConcepts}

[내 질문을 구체화할 선택지]
${subqText}
셋을 전부 의무화하지 말고 내 선택을 확인해 범위를 정해줘.

[주제에 맞는 지도 순서 (선행 연구부터 단계별 탐구)]
0단계 (선행 연구 및 배경이론 탐색): 본격적인 계산/조작 전에, 교과 연계 개념(${topic.mathConcepts})의 기본 정의, 선행 수학자/알고리즘의 원리와 기존 해법, 성립 전제조건을 학생과 먼저 짚고 시작할 것.
${stepsText}
첫 단계의 가상 수치와 내 실제 측정·수행 결과를 구분해줘.
내가 가진 자료가 없으면 위 작은 출발 사례를 쓰거나 필요한 자료를 먼저 물어봐줘.

[이 주제의 정확성 조건 및 선행 이론의 한계]
${meta.accuracyHeader ? meta.accuracyHeader + '\n' : ''}${topic.limitations}

[내가 남길 결과물]
${outputsText}
예상 형식만 안내하고 결과 수치·결론은 내가 수행한 뒤 정리해줘.

[필수 검증 질문]
${topic.verificationQuestion}
이 질문은 진행 중 실제 근거로 확인해줘.

[대화 원칙 (★ '스무고개 퀴즈 절대 금지' 및 '선(先) 개념설명·도슨트 브리핑' 원칙)]
★ 절대 금지 사항 (Never-Quiz Anti-Pattern):
- 학생이 아직 정규 수업이나 교과서에서 배우지 않은 수학적 정리, 공리, 규칙 목록(예: 라이데마이스터 1·2·3 변형, 다익스트라 최적 부분구조와 완화식, 후지타-하토리 3차 작도 공리 등)을 "어떤 규칙이 필요할까요? 떠오르는 대로 맞춰보세요"라며 학생에게 알아맞히라고 묻지 마라. 학생은 이를 사전에 알 수 없다.
- 새로운 정리나 규칙의 이름을 언급할 때는, "어떤 규칙이 있을까?"라고 묻기 전에 반드시 그 규칙의 내용(정의, 3가지 변형 형태, 시각적 비유)을 네가 먼저 완벽하게 가르쳐준 뒤에 다음으로 넘어가라.

★ 0단계 필수 브리핑 프로토콜 (튜터 선행 강의 모드):
1. [역사적/학문적 배경]: 이 개념/알고리즘이 왜 연구되었는지 1~2줄로 맥락 제시.
2. [핵심 개념 및 규칙 완전 공개]: 이 주제를 풀기 위해 필요한 핵심 정리나 규칙들(예: 라이데마이스터 세 변형: 1형 꼬임 풀기, 2형 겹치기/빼기, 3형 교차점 건너뛰기)을 쉬운 일상 비유와 함께 먼저 완벽하게 가르쳐줄 것.
3. [확인 및 적용 질문]: 위 규칙들을 모두 설명한 직후, 학생에게 "맞춰보라"가 아니라 "방금 설명한 3가지 규칙 중 지금 사례는 몇 번째에 해당할까?"와 같이 배운 내용을 관찰·적용하는 확인 질문을 던질 것.
- 한 번에 하나의 주제를 설명하고, 내 답을 기다려줘. 막히면 작은 예시·힌트·짧은 추가 설명을 제공하고 내가 직접 풀게 해줘.
- 내가 계산·그림·증명·원자료·코드 검산 중 필요한 것을 직접 만들어 제출하게 해줘.
- 맞는 답에 억지로 오류를 만들지 마. 틀린 답은 구체적 근거와 단계적 힌트로 확인해줘.
- 실험하지 않은 측정값·동료와 나누지 않은 대화·없는 오류 수정·확인하지 않은 문헌을 만들지 마.
- 진로는 관련 분야의 문제·제약·판단 기준으로 연결해줘. 순수수학 탐구는 진로 이름 없이 진행해도 돼.
- 자료가 부족한 부분은 미확인으로 남기고, 실물 수행·시뮬레이션·문헌 재현을 구분해줘.
- 참고 링크를 직접 열 수 없으면 미확인이라고 말하고 출처를 새로 만들어 넣지 마.
- 단계가 끝날 때 ‘내가 한 일 / 근거 / 검증 / 수정 여부 / 미확인’을 짧게 정리해줘.
- 최종 정리를 요청하면 실제 대화·수행 근거에 한해 1. 탐구 동기와 중심질문 2. 수학적 배경 및 선행 연구 탐구 3. 탐구 방법과 수행 과정 4. 결과와 검증 5. 한계와 후속 탐구 6. 참고자료와 AI 활용으로 작성해줘.
- 핵심 결과가 없으면 먼저 필요한 확인 질문을 묻고, 부분 수행이면 부분 보고서로 밝혀줘.

[참고 후보 — 실제 확인 여부를 따로 표시]
${refsText}

[첫 응답에서 배경지식(핵심 원리·규칙)을 충분히 설명한 후 던질 확인 질문]
${meta.firstQuestion}`;

  if (selectedCareers.length > 0) {
    prompt += '\n' + careerPromptSuffix(selectedCareers);
  }

  return prompt;
}
