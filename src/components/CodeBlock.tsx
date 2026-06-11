import { useState, useCallback } from 'react';
import { Copy, Check, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CodeExample } from '@/types';

interface CodeBlockProps {
  code: CodeExample;
  showExplanation?: boolean;
}

function highlightCode(code: string): string {
  return code
    .replace(/\b(int|char|double|float|bool|string|void|return|if|else|for|while|do|switch|case|break|default|class|public|private|protected|using|namespace|include|cout|cin|endl|sizeof|true|false|const|struct|new|delete|this)\b/g, '<span class="keyword">$1</span>')
    .replace(/("[^"]*")/g, '<span class="string">$1</span>')
    .replace(/('[^']*')/g, '<span class="string">$1</span>')
    .replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>')
    .replace(/\b([a-zA-Z_]\w*)\s*\(/g, '<span class="function">$1</span>(')
    .replace(/(<<|>>|==|!=|<=|>=|\+\+|--|\+|-|\*|\/|%|=)/g, '<span class="operator">$1</span>');
}

export default function CodeBlock({ code, showExplanation = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [showLines, setShowLines] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [code.code]);

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-slate-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-xs text-slate-400 ml-3 font-code">{code.language || 'cpp'}</span>
        </div>
        <div className="flex gap-1">
          {code.lineByLine && showExplanation && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowLines(!showLines)}
              className="text-slate-400 hover:text-white text-xs h-7 px-2"
            >
              <Info className="h-3.5 w-3.5 ml-1" />
              شرح سطر بسطر
              {showLines ? <ChevronUp className="h-3 w-3 mr-1" /> : <ChevronDown className="h-3 w-3 mr-1" />}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="text-slate-400 hover:text-white text-xs h-7 px-2"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 ml-1 text-green-400" />
                <span className="text-green-400">تم النسخ</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 ml-1" />
                نسخ
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Code */}
<div className="bg-slate-900 p-4 overflow-x-auto text-sm leading-7 text-white">
        <pre>
        <code
  dir="ltr"
  className="text-left block"
>
{code.code}
</code>
        </pre>
      </div>

      {/* Explanation */}
      {showExplanation && code.explanation && (
        <div className="bg-blue-950/30 dark:bg-blue-950/50 px-4 py-3 border-t border-slate-700">
          <p className="text-blue-300 dark:text-blue-200 text-sm flex items-start gap-2">
            <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>{code.explanation}</span>
          </p>
        </div>
      )}

      {/* Line by line explanation */}
      {showLines && code.lineByLine && (
        <div className="bg-slate-800/50 px-4 py-3 border-t border-slate-700 space-y-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">شرح سطر بسطر:</h4>
          {code.lineByLine.map((line, idx) => (
            <div key={idx} className="flex gap-3 text-sm items-start">
              <span className="text-slate-500 font-code text-xs mt-0.5 flex-shrink-0 w-6 text-right">{line.line}</span>
              <span className="text-slate-300">{line.explanation}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
