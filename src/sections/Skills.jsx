"use client";

import "@/lib/i18n";
import { useTranslation } from "react-i18next";
import { skillCategories } from "@/data/content";

const allSkills = skillCategories.flatMap((c) => c.items);

const pieceBySkill = {
  TypeScript: "♗",
  JavaScript: "♖",
  "HTML & CSS": "♘",
  "Tailwind CSS": "♙",
  "Node.js": "♖",
  PostgreSQL: "♗",
  MongoDB: "♘",
  "Git & GitHub": "♙",
  "VS Code": "♗",
  "Linux / CLI": "♖",
  Docker: "♘",
};

const cells = [
  { name: "TypeScript", row: 0, col: 0 },
  { name: "JavaScript", row: 0, col: 1 },
  { name: "HTML & CSS", row: 0, col: 2 },
  { name: "Tailwind CSS", row: 0, col: 3 },
  { name: "Node.js", row: 1, col: 0 },
  { name: "PostgreSQL", row: 1, col: 3 },
  { name: "MongoDB", row: 2, col: 0 },
  { name: "Git & GitHub", row: 2, col: 3 },
  { name: "VS Code", row: 3, col: 0 },
  { name: "Linux / CLI", row: 3, col: 1 },
  { name: "Docker", row: 3, col: 2 },
  { deco: true, piece: "♙", row: 3, col: 3 },
];

const getSkill = (name) => allSkills.find((s) => s.name === name);
const reactSkill = allSkills.find((s) => /react/.test(s.name));

const isLight = (r, c) => (r + c) % 2 === 0;

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section
      id="skills"
      className="px-6 md:px-12 py-24 md:py-32 overflow-hidden"
    >
      <div className="relative group cursor-default mb-10 md:mb-14 text-center">
        <h2 className="font-hand text-3xl md:text-4xl text-center leading-tight inline-block">
          <span className="washi">
            <span className="sketch-underline">Skills</span>
          </span>
        </h2>

        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-y-1 group-hover:translate-y-0">
          <div className="font-hand text-[10px] text-[var(--color-accent)] whitespace-nowrap bg-white px-3 py-1.5 sketch-border text-center">
            {t("hero.seeWork")} →
          </div>
        </div>
      </div>

      <div className="w-full max-w-[480px] mx-auto">
        <div className="relative sketch-border overflow-hidden rounded-sm">
          <div className="grid grid-cols-4">
            {Array.from({ length: 16 }).map((_, i) => {
              const r = Math.floor(i / 4);
              const c = i % 4;
              const cell = cells.find((x) => x.row === r && x.col === c);
              const isKingCell = r >= 1 && r <= 2 && c >= 1 && c <= 2;

              if (isKingCell && r === 1 && c === 1) {
                return (
                  <div
                    key="king"
                    className="col-span-2 row-span-2 relative flex flex-col items-center justify-center p-3 md:p-5"
                    style={{ backgroundColor: "#f0e8d8" }}
                  >
                    <div className="relative flex flex-col items-center justify-center gap-1">
                      <span className="text-lg md:text-2xl leading-none select-none text-ink/30">
                        ♔
                      </span>
                      {reactSkill ? (
                        <img
                          src={reactSkill.icon}
                          alt={reactSkill.name}
                          title={reactSkill.name}
                          className="w-10 h-10 md:w-14 md:h-14 object-contain grayscale"
                        />
                      ) : null}
                      <span className="text-[9px] md:text-xs font-hand text-ink/50 mt-1">
                        {reactSkill?.name}
                      </span>
                    </div>
                  </div>
                );
              }

              if (isKingCell) return null;

              if (!cell) {
                return (
                  <div
                    key={`empty-${r}-${c}`}
                    className="aspect-square"
                    style={{
                      backgroundColor: isLight(r, c)
                        ? "var(--color-paper)"
                        : "#f0e8d8",
                    }}
                  />
                );
              }

              const skill = cell.name ? getSkill(cell.name) : null;
              const piece = cell.piece || pieceBySkill[cell.name] || "♙";

              return (
                <div
                  key={cell.name || `deco-${r}-${c}`}
                  className="aspect-square relative flex flex-col items-center justify-center p-2 md:p-3 transition-colors duration-300"
                  style={{
                    backgroundColor: isLight(r, c)
                      ? "var(--color-paper)"
                      : "#f0e8d8",
                  }}
                >
                  {skill ? (
                    <div className="flex flex-col items-center justify-center gap-0.5">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        title={skill.name}
                        className="w-6 h-6 md:w-8 md:h-8 object-contain grayscale pointer-events-auto relative z-10"
                      />
                      <span className="text-[8px] md:text-[10px] font-hand text-ink/50 mt-0.5 truncate max-w-full">
                        {skill.name}
                      </span>
                    </div>
                  ) : (
                    <span className="text-base md:text-xl select-none text-ink/20">
                      {piece}
                    </span>
                  )}
                  <span className="absolute bottom-1 right-1.5 text-[8px] md:text-[10px] select-none text-ink/15">
                    {piece}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
