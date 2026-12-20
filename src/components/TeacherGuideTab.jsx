import React, { useState } from 'react';
import { GraduationCap, ShieldCheck, Copy, Check, Search, BookOpenCheck } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';
import { curriculumQuestions } from '../data/curriculumQuestions';

export default function TeacherGuideTab({ onTeacherLogout }) {
  const [activeSection, setActiveSection] = useState('competencies'); // 'competencies' | 'universities' | 'origami' | 'pitfalls' | 'curriculum'
  const [curriculumSearch, setCurriculumSearch] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyRecord = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const filteredCurriculum = curriculumQuestions.filter(q => {
    if (!curriculumSearch.trim()) return true;
    const query = curriculumSearch.toLowerCase();
    return (
      q.id.toLowerCase().includes(query) ||
      q.subject.toLowerCase().includes(query) ||
      q.unit.toLowerCase().includes(query) ||
      q.title.toLowerCase().includes(query) ||
      q.teacherObservation.toLowerCase().includes(query)
    );
  });

  const competencies = [
    { name: '문제해결', action: '문제 정의, 방법 선택, 검증, 수정', evidence: '조건표, 해결 절차, 수정 전후, 증거 ID', perspective: 'U01 과제수행·논리적 사고, U02·U03 탐구' },
    { name: '수학적 추론', action: '가정·결론 구분, 증명, 반례, 일반화', evidence: '논증, 반례 카드, 적용 범위', perspective: 'U01 깊이 있는 이해·활용, U02·U03 탐구' },
    { name: '지식정보처리', action: '출처·단위 확인, 자료 정제, 코드와 계산 대조', evidence: '출처표, 원자료, 정제 과정, 검산', perspective: '학업역량·탐구력과 연결하는 설계 해석' },
    { name: '창의융합적 사고', action: '현실 제약을 변수·그래프로 변환, 모형 개선', evidence: '대응표, 모형, 대안 비교', perspective: '지식 활용·진로 탐색과 연결하는 설계 해석' },
    { name: '의사소통', action: '선택 이유 설명, 질문에 근거로 답변, 설명 수정', evidence: '발표 자료, 실제 질의응답, 수정본', perspective: 'U02·U03 협업·소통' },
    { name: '협업·공동체', action: '구체적 역할 이행, 자료 공유, 의견 조정', evidence: '개인 기여, 공동 결정, 선택적 동료 확인', perspective: 'U01 학업 외 소양, U02·U03 공동체역량' },
    { name: '자기주도·성찰', action: '이해 부족 발견, 추가 학습, 결론 범위 조정', evidence: '질문 변화, 학습 기록, 한계 분석', perspective: 'U01 학업태도, U02·U03 학업태도·탐구' },
    { name: '진로 탐색', action: '분야의 실제 문제·제약·필요 지식 이해', evidence: '탐구 전후 인식 변화, 적용 한계, 다음 학습 계획', perspective: 'U02·U03 진로 탐색' },
  ];

  const origamiMathMarkdown = `
### 10.1 목표
실계수 삼차방정식 $m^3 + qm + p = 0$의 실근을 종이접기 접힌 선의 기울기로 표현한다.

- **점 A**: $(0, 1)$, **목표 직선 $l_1$**: $y = -1$
- **점 B**: $(p, q)$, **목표 직선 $l_2$**: $x = -p$
- **접기선 $\\ell$**: $y = mx + n$ (A를 $l_1$ 위로, B를 $l_2$ 위로 동시에 보내는 접힌 선)

### 10.2 대수적 유도 과정
직선 $-mx + y - n = 0$에 대한 점 $(u, v)$의 대칭점 $(u', v')$는 다음과 같다:
$$u' = u + \\frac{2m(-mu + v - n)}{1 + m^2}$$
$$v' = v - \\frac{2(-mu + v - n)}{1 + m^2}$$

1. 점 A$(0, 1)$의 대칭점이 $y = -1$ 위에 있어야 하므로:
$$1 - \\frac{2(1 - n)}{1 + m^2} = -1 \\implies n = -m^2$$

2. 점 B$(p, q)$의 대칭점이 $x = -p$ 위에 있어야 하므로:
$$p + \\frac{2m(-mp + q + m^2)}{1 + m^2} = -p$$
정리하면:
$$p(1 + m^2) + m(-mp + q + m^2) = 0$$
$$p + pm^2 - pm^2 + qm + m^3 = 0$$
$$\\therefore m^3 + qm + p = 0$$

역으로 실근 $m$에 대해 $\\ell: y = mx - m^2$를 접으면 두 대칭 조건이 정확히 성립한다.

### 10.3 중근과 서로 다른 접기선의 수
$S=4q^3+27p^2$로 두면 판별식은 $\\Delta=-S$이다.

| 조건 | 근의 구조 | 서로 다른 접기선 수 |
| --- | --- | --- |
| $S>0$ | 실근 1개, 비실근 2개 | 1개 |
| $S<0$ | 서로 다른 실근 3개 | 3개 |
| $S=0$, $(p,q)\\ne(0,0)$ | 이중근과 단순근 | 2개 |
| $p=q=0$ | 0이 삼중근 | 1개 |

중복도는 서로 다른 해의 수가 아니다. 예를 들어 $m^3-3m+2=(m-1)^2(m+2)$의 서로 다른 실근은 1, -2이고, 대응하는 접기선은 $y=x-1$, $y=-2x-4$ 두 개이다.
$p=q=0$은 B가 목표 직선 위에 있는 특수 배치이므로 두 비퇴화 포물선의 공통접선 설명과 구분한다.

실제 종이의 경계와 가시성 때문에 찾지 못한 선이 있을 수 있다. 두 점이 선의 반대쪽에 있으면 반투명 종이나 빛을 이용하여 각 점과 목표 직선의 겹침을 확인한다. 측정값과 이론값을 별도로 기록한다.

### 10.4 일반 삼차방정식의 치환
일반식 $ax^3 + bx^2 + cx + d = 0$ ($a \\neq 0$)은 $x = t - \\frac{b}{3a}$로 치환하여 $t^3 + qt + p = 0$으로 변환한다:
- $q = \\frac{3ac - b^2}{3a^2}$
- $p = \\frac{2b^3 - 9abc + 27a^2d}{27a^3}$
접힌 선의 기울기가 $t$이며, 원래 방정식의 근은 $x = t - \\frac{b}{3a}$로 복원한다.
`;

  return (
    <div className="max-w-screen-xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Teacher Guide Hero */}
      <div className="paper-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#8a5a12] mb-1">
            <GraduationCap className="w-4 h-4 text-[#e0a951]" />
            <span>지도교사용 평가 관점 및 수학 부록</span>
            <span className="text-[10px] bg-[#fdf2f2] text-[#d02e2e] border border-[#d02e2e]/30 px-2 py-0.5 rounded-full font-bold">
              인증 완료 (Teacher Access)
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2f2d2d]">
            교사용 지도 안내 & 대학 공식 평가 관점
          </h2>
          <p className="text-xs sm:text-sm text-[#2f2d2db8] mt-1 font-medium">
            공식 입학 가이드북(서울대·연세대·경희대)의 학생부종합 평가 관점과 8대 역량 매트릭스를 정리하였습니다.
          </p>
        </div>

        {onTeacherLogout && (
          <button
            onClick={onTeacherLogout}
            className="self-start sm:self-center px-4 py-2 rounded-full bg-white hover:bg-[#f6eed2] border border-[rgba(47,45,45,0.16)] text-xs font-bold text-[#d02e2e] shadow-paper-sm transition-all active:scale-95 whitespace-nowrap"
          >
            🔒 교사 모드 종료 (학생 화면으로)
          </button>
        )}
      </div>

      {/* Navigation Sub-Tabs (Paper Pills) */}
      <div className="flex flex-wrap gap-2 pb-1">
        <button
          onClick={() => setActiveSection('competencies')}
          className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 ${activeSection === 'competencies'
            ? 'bg-[#d02e2e] text-white'
            : 'bg-white text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] hover:bg-[#f6eed2]'
            }`}
        >
          8대 역량과 관찰 근거 표
        </button>
        <button
          onClick={() => setActiveSection('universities')}
          className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 ${activeSection === 'universities'
            ? 'bg-[#d02e2e] text-white'
            : 'bg-white text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] hover:bg-[#f6eed2]'
            }`}
        >
          대학별 공식 평가 관점 (S·Y·K)
        </button>
        <button
          onClick={() => setActiveSection('origami')}
          className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 ${activeSection === 'origami'
            ? 'bg-[#d02e2e] text-white'
            : 'bg-white text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] hover:bg-[#f6eed2]'
            }`}
        >
          종이접기 표준 대수 유도 (10장)
        </button>
        <button
          onClick={() => setActiveSection('pitfalls')}
          className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 ${activeSection === 'pitfalls'
            ? 'bg-[#d02e2e] text-white'
            : 'bg-white text-[#2f2d2d] border border-[rgba(47,45,45,0.14)] hover:bg-[#f6eed2]'
            }`}
        >
          반드시 피할 오류 요약 (12장)
        </button>
        <button
          onClick={() => setActiveSection('curriculum')}
          className={`px-4 py-2 text-xs font-bold rounded-full transition-all shadow-paper-sm active:scale-95 flex items-center gap-1.5 ${activeSection === 'curriculum'
            ? 'bg-[#8a5a12] text-white'
            : 'bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40 hover:bg-[#f6eed2]'
            }`}
        >
          <BookOpenCheck className="w-3.5 h-3.5" />
          <span>교과 세특 예시 문구 전수 검색 (56선)</span>
        </button>
      </div>

      {/* 1. 8대 역량 표 */}
      {activeSection === 'competencies' && (
        <section className="paper-card p-6 space-y-4">
          <div>
            <h3 className="text-base font-black text-[#2f2d2d]">
              대학 자료를 반영한 교사용 역량·결과물 연결
            </h3>
            <p className="text-xs text-[#2f2d2db8] mt-1">
              단순히 어떤 주제를 선택했는지가 아니라, 탐구 과정에서 구체적으로 어떤 행동과 결과물이 관찰되었는지를 확인합니다.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[rgba(47,45,45,0.12)]">
            <table className="min-w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#fdf8ea] text-[#8a5a12] font-black">
                  <th className="p-2.5 border-b border-[rgba(47,45,45,0.1)] w-24">관찰하려는 역량</th>
                  <th className="p-2.5 border-b border-[rgba(47,45,45,0.1)]">학생의 구체적 행동</th>
                  <th className="p-2.5 border-b border-[rgba(47,45,45,0.1)]">확인할 결과물·근거</th>
                  <th className="p-2.5 border-b border-[rgba(47,45,45,0.1)]">참고 평가 관점</th>
                </tr>
              </thead>
              <tbody>
                {competencies.map((c, i) => (
                  <tr key={i} className="hover:bg-[#fffdf7] border-b border-[rgba(47,45,45,0.06)]">
                    <td className="p-2.5 font-bold text-[#2f2d2d] bg-[#fdf8ea]/30">
                      {c.name}
                    </td>
                    <td className="p-2.5 text-[#2f2d2db8]">
                      {c.action}
                    </td>
                    <td className="p-2.5 text-[#d02e2e] font-bold">
                      {c.evidence}
                    </td>
                    <td className="p-2.5 text-[#2f2d2db8]">
                      {c.perspective}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 2. 대학별 공식 평가 관점 */}
      {activeSection === 'universities' && (
        <section className="paper-card p-6 space-y-6">
          <div>
            <h3 className="text-base font-black text-[#2f2d2d]">
              공식 입학 가이드북에서 확인한 핵심 설계 시사점
            </h3>
            <p className="text-xs text-[#2f2d2db8] mt-1">
              서울대(U01), 연세대(U02), 경희대(U03) 2027 가이드북 분석 결과입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-[#fffdf7] rounded-2xl border border-[rgba(47,45,45,0.12)] space-y-2 shadow-paper-sm">
              <span className="text-xs font-bold text-[#8a5a12] bg-[#fdf8ea] px-2.5 py-0.5 rounded-full border border-[#e0a951]/40">
                서울대학교 (U01)
              </span>
              <h4 className="text-sm font-bold text-[#2f2d2d]">학업역량·학업태도·학업 외 소양</h4>
              <p className="text-xs text-[#2f2d2db8] leading-relaxed">
                단순 암기가 아닌 교과 개념을 깊이 이해하고 새로운 문제에 활용하는지,
                자기주도적으로 깊이 있게 탐구하려는 지적 호기심과 공동체 기여 태도를 종합 평가합니다.
              </p>
            </div>

            <div className="p-5 bg-[#fffdf7] rounded-2xl border border-[rgba(47,45,45,0.12)] space-y-2 shadow-paper-sm">
              <span className="text-xs font-bold text-[#8a5a12] bg-[#fdf8ea] px-2.5 py-0.5 rounded-full border border-[#e0a951]/40">
                연세대학교 (U02)
              </span>
              <h4 className="text-sm font-bold text-[#2f2d2d]">학업·진로·공동체역량</h4>
              <p className="text-xs text-[#2f2d2db8] leading-relaxed">
                학업태도와 탐구력, 자신의 진로에 대한 진지한 탐색 과정, 그리고 동료와의 협업과 소통 능력을
                실제 산출물과 교사의 관찰 기록을 통해 다각도로 살핍니다.
              </p>
            </div>

            <div className="p-5 bg-[#fffdf7] rounded-2xl border border-[rgba(47,45,45,0.12)] space-y-2 shadow-paper-sm">
              <span className="text-xs font-bold text-[#d02e2e] bg-[#fdf2f2] px-2.5 py-0.5 rounded-full border border-[#d02e2e]/30">
                경희대학교 (U03)
              </span>
              <h4 className="text-sm font-bold text-[#2f2d2d]">가설 기각과 실패의 가치</h4>
              <p className="text-xs text-[#2f2d2db8] leading-relaxed">
                실험이나 가설이 기각되었을 때, 이를 숨기거나 왜곡하지 않고
                <strong>‘한계와 후속 분석을 논리적으로 검토한 사례’</strong>를 뛰어난 탐구력의 대표적 증거로 설명합니다.
              </p>
            </div>
          </div>

          <div className="bg-[#fdf8ea] border border-[#e0a951]/40 rounded-2xl p-5 text-xs text-[#8a5a12] space-y-1.5 shadow-paper-sm">
            <strong className="text-sm font-black text-[#2f2d2d] block">💡 교사 지도 시 핵심 안내:</strong>
            <p className="leading-relaxed">
              모든 학생이 성공적인 제작이나 가설 일치로 보고서를 마칠 필요가 없습니다.
              수학적 반례를 발견하거나, 모형의 한계 때문에 가설이 빗나갔음을 정당한 데이터로 입증한 보고서가
              훨씬 높은 탐구적 진정성을 인정받습니다.
            </p>
          </div>
        </section>
      )}

      {/* 3. 종이접기 표준 구성 대수 유도 */}
      {activeSection === 'origami' && (
        <section className="paper-card p-6 space-y-4">
          <div>
            <h3 className="text-base font-black text-[#2f2d2d]">
              종이접기 삼차방정식 표준 구성 — 구현용 수학 부록 (10장)
            </h3>
            <p className="text-xs text-[#2f2d2db8] mt-1">
              동아리에서 임의의 도안을 사용할 때 발생할 수 있는 좌표계 및 부호 혼선을 방지하기 위한 자체 완결 표준 좌표계 유도입니다.
            </p>
          </div>
          <div className="bg-[#fffdf7] p-5 rounded-2xl border border-[rgba(47,45,45,0.12)] shadow-paper-sm">
            <MarkdownRenderer content={origamiMathMarkdown} />
            <div className="flex flex-wrap gap-3 mt-5 text-sm font-bold">
              <a href="./origami-20261222/student.html" target="_blank" rel="noreferrer" className="underline text-[#254f4a]">12월 22일 학생용 인쇄 체험지</a>
              <a href="./origami-20261222/teacher.html" target="_blank" rel="noreferrer" className="underline text-[#254f4a]">교사용 해설과 운영안</a>
            </div>
          </div>
        </section>
      )}

      {/* 4. 반드시 피할 오류 요약 */}
      {activeSection === 'pitfalls' && (
        <section className="paper-card p-6 space-y-4">
          <div>
            <h3 className="text-base font-black text-[#2f2d2d]">
              탐구 지도 시 반드시 피해야 할 수학적·제도적 오류 (12장)
            </h3>
            <p className="text-xs text-[#2f2d2db8] mt-1">
              보고서 작성과 지도 과정에서 흔히 발생하는 오개념 체크리스트입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div className="p-4 bg-[#fdf2f2] border border-[#d02e2e]/25 rounded-2xl space-y-1 shadow-paper-sm">
              <span className="font-bold text-[#d02e2e] block">다익스트라 vs 크루스칼 혼동 금지</span>
              <p className="text-[#2f2d2d] leading-relaxed">
                다익스트라의 비음수 가중치 조건을 MST에 잘못 적용하지 마세요. MST(크루스칼)는 음수 가중치 간선도 정상적으로 처리합니다.
              </p>
            </div>
            <div className="p-4 bg-[#fdf2f2] border border-[#d02e2e]/25 rounded-2xl space-y-1 shadow-paper-sm">
              <span className="font-bold text-[#d02e2e] block">최단 경로 vs MST vs TSP 구분</span>
              <p className="text-[#2f2d2d] leading-relaxed">
                두 지점 최단 경로(다익스트라), 전체 최소비용 연결망(MST), 모든 지점 순회(TSP)는 완전히 다른 문제입니다.
              </p>
            </div>
            <div className="p-4 bg-[#fdf2f2] border border-[#d02e2e]/25 rounded-2xl space-y-1 shadow-paper-sm">
              <span className="font-bold text-[#d02e2e] block">매듭이론 삼색칠 판정의 한계</span>
              <p className="text-[#2f2d2d] leading-relaxed">
                삼색칠이 불가능하다고 해서 자명매듭인 것은 아닙니다 (예: 8자매듭은 자명매듭이 아니지만 삼색칠 불가).
              </p>
            </div>
            <div className="p-4 bg-[#fdf2f2] border border-[#d02e2e]/25 rounded-2xl space-y-1 shadow-paper-sm">
              <span className="font-bold text-[#d02e2e] block">닫힌 매듭 vs 열린 실제 끈</span>
              <p className="text-[#2f2d2d] leading-relaxed">
                수학적 매듭은 양 끝이 연결된 폐곡선입니다. 실제 끈의 마찰력이나 미끄러짐은 기하학·물리적 성질이며 위상적 성질만으로 결정되지 않습니다.
              </p>
            </div>
            <div className="p-4 bg-[#fdf2f2] border border-[#d02e2e]/25 rounded-2xl space-y-1 shadow-paper-sm">
              <span className="font-bold text-[#d02e2e] block">종이접기 치환근의 원상 복원</span>
              <p className="text-[#2f2d2d] leading-relaxed">
                접힌 선의 기울기로 구한 값은 $t$이며, 원래 3차식의 근 $x = t - b/(3a)$로 복원해야 합니다.
              </p>
            </div>
            <div className="p-4 bg-[#fdf2f2] border border-[#d02e2e]/25 rounded-2xl space-y-1 shadow-paper-sm">
              <span className="font-bold text-[#d02e2e] block">특기사항 자동 확정 금지</span>
              <p className="text-[#2f2d2d] leading-relaxed">
                보고서 출력이 학생부 기재 문구로 자동 확정된다고 오인시키지 마세요. 본 앱은 탐구 지원 워크북입니다.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. 2022 교과 세특 예시 문구 전수 검색 (56선) */}
      {activeSection === 'curriculum' && (
        <section className="paper-card p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-[#2f2d2d] flex items-center gap-1.5">
                <BookOpenCheck className="w-4 h-4 text-[#d02e2e]" />
                <span>2022 개정 8대 교과 세특 관찰 평가 문구 전수 검색실 (56선)</span>
              </h3>
              <p className="text-xs text-[#2f2d2db8] mt-1">
                학생이 제출한 보고서의 질문 번호나 과목, 단원명을 검색하여 학생부 기재용 관찰 문구를 1클릭 복사하세요.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={curriculumSearch}
                onChange={(e) => setCurriculumSearch(e.target.value)}
                placeholder="과목, 단원, ID, 질문 검색..."
                className="w-full text-xs pl-8 pr-3 py-1.5 bg-[#fffdf7] border border-[rgba(47,45,45,0.16)] rounded-xl focus:outline-none focus:border-[#d02e2e]"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {filteredCurriculum.map(q => (
              <div key={q.id} className="p-4 rounded-2xl bg-[#fffdf7] border border-[rgba(47,45,45,0.12)] space-y-2 text-xs shadow-paper-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black px-2 py-0.5 rounded bg-[#fdf8ea] text-[#8a5a12] border border-[#e0a951]/40 text-[11px]">
                      {q.id}
                    </span>
                    <span className="font-bold text-[#2f2d2d] bg-white px-2 py-0.5 rounded-full border border-[rgba(47,45,45,0.1)]">
                      {q.subject}
                    </span>
                    <span className="text-[#8a5a12] font-medium">
                      [{q.unit}] {q.title}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${q.track === 'advanced' ? 'bg-[#fdf2f2] text-[#d02e2e] border-[#d02e2e]/30' : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      }`}>
                      {q.track === 'advanced' ? '🔥 심화' : '🟢 표준'}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyRecord(`[${q.subject} 세특 관찰 문구]\n${q.teacherObservation}`, q.id)}
                    className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1 shrink-0 shadow-sm transition-all"
                  >
                    {copiedId === q.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === q.id ? '복사됨!' : '문구 복사'}</span>
                  </button>
                </div>

                <div className="p-2.5 bg-[#f0fdf4] rounded-xl border border-emerald-200 text-slate-700 font-medium leading-relaxed">
                  "{q.teacherObservation}"
                </div>

                <div className="text-[11px] text-slate-500 flex items-center justify-between">
                  <span>탐구 질문: {q.question.slice(0, 60)}...</span>
                  <span className="text-slate-400">연계 동아리 활동: {q.refClubTopicId}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
