import React from 'react';
import katex from 'katex';

/**
 * Lightweight safe Markdown & Math renderer styled in Paperlogy editorial format.
 * Handles headings, bold, italic, tables, lists, blockquotes, and KaTeX math ($...$ or $$...$$).
 */
export default function MarkdownRenderer({ content = '' }) {
  if (!content) {
    return <div className="text-slate-400 italic">내용이 비어 있습니다.</div>;
  }

  // Pre-process math
  const renderMathInline = (text) => {
    // Replace $$...$$ with display math, $...$ with inline math
    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g);
    return parts.map((part, index) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const math = part.slice(2, -2);
        try {
          const html = katex.renderToString(math, { displayMode: true, throwOnError: false });
          return <span key={index} dangerouslySetInnerHTML={{ __html: html }} className="my-3 block overflow-x-auto text-center" />;
        } catch (e) {
          return <code key={index} className="text-[#d02e2e] bg-[#fdf2f2] px-1 rounded">{part}</code>;
        }
      } else if (part.startsWith('$') && part.endsWith('$')) {
        const math = part.slice(1, -1);
        try {
          const html = katex.renderToString(math, { displayMode: false, throwOnError: false });
          return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />;
        } catch (e) {
          return <code key={index} className="text-[#d02e2e] bg-[#fdf2f2] px-1 rounded">{part}</code>;
        }
      }

      // Inline markdown formats: bold, code, links
      let formatted = part;
      const codeSplit = formatted.split(/(`[^`]+`)/g);
      return (
        <span key={index}>
          {codeSplit.map((cPart, cIdx) => {
            if (cPart.startsWith('`') && cPart.endsWith('`')) {
              return (
                <code key={cIdx} className="bg-[#f6eed2] text-[#8a5a12] text-xs px-1.5 py-0.5 rounded font-mono border border-[#e0a951]/40">
                  {cPart.slice(1, -1)}
                </code>
              );
            }
            // bold **text**
            const boldSplit = cPart.split(/(\*\*[^*]+\*\*)/g);
            return boldSplit.map((bPart, bIdx) => {
              if (bPart.startsWith('**') && bPart.endsWith('**')) {
                return <strong key={bIdx} className="font-bold text-[#2f2d2d]">{bPart.slice(2, -2)}</strong>;
              }
              return bPart;
            });
          })}
        </span>
      );
    });
  };

  const lines = content.split('\n');
  const elements = [];
  let inTable = false;
  let tableHeader = [];
  let tableRows = [];

  const flushTable = () => {
    if (inTable && tableHeader.length > 0) {
      elements.push(
        <div key={`table-${elements.length}`} className="my-4 overflow-x-auto print-break-inside-avoid rounded-xl border border-[rgba(47,45,45,0.14)]">
          <table className="min-w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-[#fdf8ea] text-[#8a5a12]">
                {tableHeader.map((th, i) => (
                  <th key={i} className="border-b border-[rgba(47,45,45,0.12)] px-3.5 py-2 font-black">
                    {renderMathInline(th.trim())}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#fffdf7]'}>
                  {row.map((td, cIdx) => (
                    <td key={cIdx} className="border-b border-[rgba(47,45,45,0.06)] px-3.5 py-2 text-[#2f2d2d]">
                      {renderMathInline(td.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      inTable = false;
      tableHeader = [];
      tableRows = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    // Check for Markdown table row
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed.split('|').slice(1, -1);
      if (!inTable) {
        inTable = true;
        tableHeader = cells;
      } else if (trimmed.includes('---')) {
        // Divider row, skip
      } else {
        tableRows.push(cells);
      }
      return;
    } else {
      flushTable();
    }

    if (!trimmed) {
      elements.push(<div key={idx} className="h-2" />);
      return;
    }

    if (trimmed.startsWith('# ')) {
      elements.push(
        <h1 key={idx} className="text-xl sm:text-2xl font-black text-[#2f2d2d] border-b-2 border-[#2f2d2d] pb-2 mt-6 mb-3 print-break-inside-avoid">
          {renderMathInline(trimmed.replace(/^#\s+/, ''))}
        </h1>
      );
    } else if (trimmed.startsWith('## ')) {
      elements.push(
        <h2 key={idx} className="text-base sm:text-lg font-black text-[#2f2d2d] bg-[#fdf8ea] px-3.5 py-2 rounded-xl border-l-4 border-[#d02e2e] mt-6 mb-2.5 print-break-inside-avoid shadow-paper-sm">
          {renderMathInline(trimmed.replace(/^##\s+/, ''))}
        </h2>
      );
    } else if (trimmed.startsWith('### ')) {
      elements.push(
        <h3 key={idx} className="text-sm sm:text-base font-bold text-[#2f2d2d] mt-4 mb-2 print-break-inside-avoid">
          {renderMathInline(trimmed.replace(/^###\s+/, ''))}
        </h3>
      );
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      elements.push(
        <li key={idx} className="text-xs sm:text-sm text-[#2f2d2d] ml-5 list-disc leading-relaxed my-0.5">
          {renderMathInline(trimmed.replace(/^[-*]\s+/, ''))}
        </li>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      elements.push(
        <li key={idx} className="text-xs sm:text-sm text-[#2f2d2d] ml-5 list-decimal leading-relaxed my-0.5">
          {renderMathInline(trimmed.replace(/^\d+\.\s+/, ''))}
        </li>
      );
    } else if (trimmed.startsWith('> ')) {
      elements.push(
        <blockquote key={idx} className="border-l-4 border-[#e0a951] bg-[#fdf8ea] px-4 py-2 text-xs sm:text-sm text-[#8a5a12] my-2.5 rounded-r-xl italic print-break-inside-avoid">
          {renderMathInline(trimmed.replace(/^>\s+/, ''))}
        </blockquote>
      );
    } else {
      elements.push(
        <p key={idx} className="text-xs sm:text-sm text-[#2f2d2d] leading-relaxed my-1.5 break-words">
          {renderMathInline(trimmed)}
        </p>
      );
    }
  });

  flushTable();

  return <div className="markdown-body space-y-1">{elements}</div>;
}
