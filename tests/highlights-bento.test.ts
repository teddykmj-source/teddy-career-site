// 전문 영역(Highlights)이 6열 벤토 하나로 합쳐졌는지와 옛 규칙 제거, 다른 섹션 규칙 보존을 검증한다.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf-8');
const stripComments = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '');

const src = read('../src/components/Highlights.astro');
const g = stripComments(read('../src/styles/global.css'));
const m = stripComments(read('../src/styles/motion.css'));

describe('Highlights 벤토', () => {
  it('컴포넌트가 컨테이너 하나에 카드와 칩을 담는다', () => {
    expect(src).toContain('class="bento"');
    expect(src).toContain('bento-card');
    expect(src).toContain('bento-chip');
    expect(src).not.toMatch(/\b(cards-3|areas-3)\b/);
    expect(src.indexOf('bento-card')).toBeLessThan(src.indexOf('bento-chip'));
  });

  it('카드1 사진은 실제 표시 폭에 맞는 sizes를 따로 받는다', () => {
    // 640–1199px 전폭, 1200px 이상 2:1 사진을 약 290px 높이 칸에 cover로 넣어 약 630px 폭이 필요하다(2026-12-22 실측).
    expect(src).toContain("(min-width: 1200px) 640px, 100vw");
    expect(src).toContain('(min-width: 1200px) 40vw, (min-width: 640px) 50vw, 100vw');
  });

  it('global.css 에 6열 벤토 규칙이 있고 옛 규칙이 없다', () => {
    expect(g).toMatch(/\.bento\{[^}]*display:grid/);
    expect(g).toMatch(/repeat\(6,\s*1fr\)/);
    expect(g).not.toMatch(/\.(cards|areas)(-3)?[\s{>.:,]/);
  });

  it('칩 6열은 한국어 최장 단어(표준특허(SEP))가 쪼개지지 않는 1200px부터 시작한다', () => {
    expect(g).toMatch(/@media \(min-width:1200px\)\{\s*\.bento-card:nth-child\(1\)/);
    expect(g).not.toMatch(/@media \(min-width:(980|1100)px\)\{\s*\.bento-card/);
  });

  it('logs·steps 높이 규칙이 남아 있다', () => {
    expect(g).toMatch(/\.logs>\.rv/);
    expect(g).toMatch(/\.steps>\.rv/);
  });

  it('hover 규칙이 벤토로 옮겨졌고 reduced-motion 가드보다 앞에 있다', () => {
    expect(m).not.toMatch(/\.(cards|areas) \.shell/);
    expect(m).toMatch(/\.bento-card \.shell:hover/);
    expect(m).toMatch(/\.bento-chip \.shell:hover/);
    expect(m.indexOf('.bento-card')).toBeLessThan(m.lastIndexOf('prefers-reduced-motion'));
  });
});
