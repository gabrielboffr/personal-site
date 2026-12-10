import { useEffect, useMemo, useState } from "react";

type Token = {
  text: string;
  className: string;
};

type CodeLine = Token[];

export type TerminalCommand = {
  command: string;
  href: string;
  download?: boolean;
};

type Props = {
  code: CodeLine[];
  commands?: TerminalCommand[];
};

export function CodeTyping({ code, commands = [] }: Props) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  const lineTexts = useMemo(
    () => code.map((line) => line.map((token) => token.text).join("")),
    [code],
  );

  useEffect(() => {
    if (!code.length) return;

    const currentLineText = lineTexts[visibleLines] || "";

    if (visibleLines >= code.length) return;

    if (visibleChars < currentLineText.length) {
      const timeout = setTimeout(() => {
        setVisibleChars((prev) => prev + 1);
      }, 22);

      return () => clearTimeout(timeout);
    }

    const nextLineTimeout = setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
      setVisibleChars(0);
    }, 180);

    return () => clearTimeout(nextLineTimeout);
  }, [visibleChars, visibleLines, code.length, lineTexts]);

  const isDone = visibleLines >= code.length;

  function renderTypedLine(line: CodeLine, charsToShow: number) {
    let remaining = charsToShow;

    return line.map((token, index) => {
      if (remaining <= 0) return null;

      const visibleText = token.text.slice(0, remaining);
      remaining -= visibleText.length;

      return (
        <span key={index} className={token.className}>
          {visibleText}
        </span>
      );
    });
  }

  return (
    <div className="group relative w-full overflow-hidden rounded-3xl border border-white/10 bg-[#050505]/80 shadow-2xl min-h-54.5 lg:min-h-0">
      <div className="flex justify-between h-8 bg-surface p-6">
        <div className="flex gap-2 items-center">
          <div className="rounded-full h-3 w-3 bg-red-400"></div>
          <div className="rounded-full h-3 w-3 bg-yellow-400"></div>
          <div className="rounded-full h-3 w-3 bg-green-400"></div>
        </div>

        <div className="flex items-center gap-2">
          <div className="rounded-full h-3 w-3 bg-gray-800"></div>
          <code className="text-xs text-code-props">gabriel.ts</code>
        </div>
      </div>

      <code className="block max-w-full overflow-hidden">
        <div className="w-full bg-background p-5 font-mono text-xs sm:p-8 sm:text-base">
          {code.map((line, i) => {
            const isPastLine = i < visibleLines;
            const isCurrentLine = i === visibleLines;

            if (!isPastLine && !isCurrentLine) return null;

            return (
              <div key={i} className="flex items-start">
                <div className="text-right mr-6 line-number select-none italic opacity-20 sm:w-10 sm:pl-4">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 flex-1 whitespace-pre-wrap wrap-break-word">
                  {isPastLine &&
                    line.map((token, j) => (
                      <span key={j} className={token.className}>
                        {token.text}
                      </span>
                    ))}

                  {isCurrentLine && (
                    <>
                      {renderTypedLine(line, visibleChars)}
                      <span className="inline-block h-[1.1em] w-2 translate-y-0.5 ml-0.5 bg-blue-400 animate-pulse" />
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {commands.length > 0 && (
            <div
              className={`mt-5 border-t border-white/10 pt-4 transition-opacity duration-500 sm:mt-6 ${
                isDone ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-hidden={!isDone}
            >
              <p className="mb-2 select-none text-[11px] text-zinc-500 sm:text-xs">
                {"// clique em um comando"}
              </p>
              <nav
                aria-label="Atalhos do terminal"
                className="flex flex-col gap-1.5"
              >
                {commands.map((item) => (
                  <a
                    key={item.command}
                    href={item.href}
                    download={item.download ? "" : undefined}
                    tabIndex={isDone ? 0 : -1}
                    className="group/cmd flex w-fit items-center gap-2 rounded-md px-1 -mx-1 text-code-props transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <span className="select-none text-emerald-400">❯</span>
                    <span>{item.command}</span>
                    <span className="hidden h-[1.1em] w-2 translate-y-0.5 bg-blue-400 group-hover/cmd:inline-block" />
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>
      </code>
    </div>
  );
}
