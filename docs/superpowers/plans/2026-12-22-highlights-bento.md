# Highlights 벤토 그리드 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Highlights 섹션의 대표 카드 3장과 영역 칩 6개를 하나의 6열 벤토 격자로 합친다.

**Architecture:** `Highlights.astro`의 `.cards`·`.areas` 두 컨테이너를 `.bento` 하나로 합치고, 크기는 `nth-child`로 배정한다. 스타일은 `global.css`의 "전문 영역" 자리에, hover는 `motion.css`의 기존 자리에 둔다. 새 애니메이션은 없다.

**Tech Stack:** Astro 5, 순수 CSS(Tailwind는 리셋 용도만), vitest.

**Spec:** `docs/superpowers/specs/2026-12-22-highlights-bento-design.md`

## Global Constraints

- 화면 문구는 `src/data/`에서만 온다. 데이터 파일은 바꾸지 않는다.
- 색·그림자·곡률은 기존 토큰(`--shell`, `--surface`, `--lift-*`, `--r-in` 등)만 쓴다. 데모 색·글꼴을 들이지 않는다.
- `main`에 push하지 않는다(push하면 Vercel이 바로 배포한다). 커밋은 로컬에만 한다.
- 커밋 메시지는 저장소 관례 `type(scope): 한국어 한 문장`을 따른다.
- 브레이크포인트는 모바일 `<640px` 1열, 태블릿 `640–979px`, 데스크톱 `≥980px`다.
- DOM 순서는 카드 3장 → 칩 6개로 유지한다(스크린리더 읽기 순서 보존).

## Review Focus

1. 영어 칩 'Standard-essential patents'가 980px 폭에서 칸(약 90px 내용 폭)을 넘칠 수 있다. 넘치지 않고 줄바꿈되어야 한다. Task 2 Step 3에서 측정한다.
2. 카드2·3 설명이 길어 행 높이가 늘면 카드1도 같이 늘어나 두 행을 꽉 채워야 한다. 사진이 찌그러지면 안 된다. Task 2 Step 2 화면 확인에서 본다.
3. 다크 모드에서 새 규칙이 별도 색을 갖지 않으므로 라이트와 같은 위계로 보여야 한다. Task 2 Step 2에서 본다.
4. `.logs`·`.steps`의 `height:100%` 규칙은 `.cards` 규칙과 한 줄에 묶여 있다. `.cards`를 지울 때 함께 지워지면 다른 섹션이 깨진다. Task 1 테스트 `logs·steps 높이 규칙이 남아 있다`가 고정한다.
5. reduced-motion 설정에서도 hover 전환이 즉시 끝나야 한다. 기존 가드가 전역 `transition-duration`을 덮으므로 새 규칙을 가드보다 앞에 두기만 하면 된다. Task 1 테스트가 위치를 고정한다.

---

### Task 1: 벤토 마크업과 스타일

**Files:**
- Modify: `src/components/Highlights.astro:20-38`
- Modify: `src/styles/global.css:214-216, 272-276, 377-381`
- Modify: `src/styles/motion.css:51-54`
- Create: `tests/highlights-bento.test.ts`

**Interfaces:**
- Produces: 클래스 `.bento`(컨테이너), `.bento-card`(카드 래퍼 `.rv`), `.bento-chip`(칩 래퍼 `.rv`). Task 2가 이 선택자로 측정한다.

- [ ] **Step 1: 실패하는 테스트 작성** — `tests/highlights-bento.test.ts`. 첫 줄은 한국어 역할 주석이다. 파일 읽기는 `tests/motion.test.ts`의 `readFileSync(fileURLToPath(new URL(...)))` 방식을 따른다. 주석은 `/\/\*[\s\S]*?\*\//g`로 지운 뒤 검사한다.

```ts
describe('Highlights 벤토', () => {
  it('컴포넌트가 컨테이너 하나에 카드와 칩을 담는다', () => {
    // src = Highlights.astro
    expect(src).toContain('class="bento"');
    expect(src).toContain('bento-card');
    expect(src).toContain('bento-chip');
    expect(src).not.toMatch(/\b(cards-3|areas-3)\b/);
    expect(src.indexOf('bento-card')).toBeLessThan(src.indexOf('bento-chip'));
  });
  it('global.css 에 6열 벤토 규칙이 있고 옛 규칙이 없다', () => {
    // g = global.css (주석 제거)
    expect(g).toMatch(/\.bento\{[^}]*display:grid/);
    expect(g).toMatch(/repeat\(6,\s*1fr\)/);
    expect(g).not.toMatch(/\.(cards|areas)(-3)?[\s{>.:,]/);
  });
  it('logs·steps 높이 규칙이 남아 있다', () => {
    expect(g).toMatch(/\.logs>\.rv/);
    expect(g).toMatch(/\.steps>\.rv/);
  });
  it('hover 규칙이 벤토로 옮겨졌고 reduced-motion 가드보다 앞에 있다', () => {
    // m = motion.css (주석 제거)
    expect(m).not.toMatch(/\.(cards|areas) \.shell/);
    expect(m).toMatch(/\.bento-card \.shell:hover/);
    expect(m).toMatch(/\.bento-chip \.shell:hover/);
    expect(m.indexOf('.bento-card')).toBeLessThan(m.lastIndexOf('prefers-reduced-motion'));
  });
});
```

- [ ] **Step 2: 실패 확인** — Run: `npx vitest run tests/highlights-bento.test.ts`. Expected: 4건 중 `logs·steps` 1건만 PASS, 나머지 FAIL.

- [ ] **Step 3: `Highlights.astro` 수정** — 두 컨테이너를 `<div class="bento">` 하나로 합친다. 카드 래퍼는 `<div class="rv bento-card">`, 칩 래퍼는 `<div class="rv bento-chip">`로 바꾸고 안쪽 `.shell > .core.core-pad` 구조와 `<Picture>`·`card-in`·`card-fig`는 그대로 둔다. `<Picture>`의 `sizes`는 `"(min-width: 980px) 40vw, (min-width: 640px) 50vw, 100vw"`로 바꾼다. 파일 머리 주석은 `// 전문 영역: 대표 3건 + 보조 6건을 6열 벤토 하나에 크기를 섞어 배치`로 고친다.

- [ ] **Step 4: `global.css` 수정** — "전문 영역" 자리(214행 부근)에 벤토 규칙을 쓰고, `.cards`·`.areas`·`.cards-3`·`.areas-3` 규칙은 지운다. 216행은 `.logs>.rv,.logs .shell,.steps>.rv,.steps .shell{height:100%}`만 남긴다. `.card-in`·`.card-fig`·`.h3-sm`은 유지한다. 배치 값은 다음과 같다.

| 폭 | `.bento` 열 | 카드1 (`.bento-card:nth-child(1)`) | 카드2·3 | 칩 |
|---|---|---|---|---|
| `<640px` | `1fr` | 1열 | 1열 | 1열 |
| `640–979px` | `repeat(6,1fr)` | `span 6` | `span 3` | `span 2` |
| `≥980px` | `repeat(6,1fr)` | `span 3` × `grid-row: span 2` | `span 3`, 가로형 | `span 1` |

- 간격은 기존 `.cards` 값 `gap:clamp(18px,2.2vw,26px)`을 쓴다.
- `.bento>.rv,.bento .shell{height:100%}`를 둔다.
- 칩 패딩은 기존 `.areas .core-pad` 값 `clamp(20px,2.2vw,28px)`을 `.bento-chip .core-pad`로 옮긴다.
- 데스크톱 카드1의 `.card-fig`는 `flex:1; aspect-ratio:auto; min-height:220px`로 남는 높이를 채운다.
- 데스크톱 카드2·3의 `.card-in`은 `display:grid; grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr); gap:20px; align-items:center`다. 제목·설명은 오른쪽 칸에 오도록 `.card-fig`에 `grid-row:span 2`를 주고 `aspect-ratio:4/3; margin-bottom:0`으로 둔다.

- [ ] **Step 5: `motion.css` 수정** — 51-54행의 `.cards`·`.areas` hover 세 줄을 같은 값으로 `.bento-card .shell`·`.bento-chip .shell`에 옮긴다. 주석은 `/* ── 전문 영역 벤토: 카드와 칩이 hover 시 떠오른다 ── */`로 고친다.

- [ ] **Step 6: 테스트·빌드 통과 확인** — Run: `npx vitest run && npm run build`. Expected: 모든 테스트 PASS, 빌드 `Complete!`.

- [ ] **Step 7: 커밋**

```bash
git add src/components/Highlights.astro src/styles/global.css src/styles/motion.css tests/highlights-bento.test.ts
git commit -m "style(highlights): 대표 카드와 영역 칩을 6열 벤토 하나로 합친다"
```

### Task 2: 화면 검증과 경계 보정

**Files:**
- Modify (조건부): `src/styles/global.css`의 벤토 규칙
- Modify: `checklist.md`, `context-notes.md`

**Interfaces:**
- Consumes: Task 1의 `.bento`, `.bento-card`, `.bento-chip`.

- [ ] **Step 1: dev 서버 실행** — `.claude/launch.json`에 `npm run dev`(포트 4321) 설정을 두고 `preview_start`로 연다.

- [ ] **Step 2: 화면 확인** — `/#cap`과 `/en/#cap`을 375·768·1280px 폭, 라이트·다크로 스크린샷을 찍는다. 통과 기준은 설계의 배치 그림과 일치하는 것, 카드1이 두 행을 꽉 채우는 것, 사진 비율이 깨지지 않는 것이다.

- [ ] **Step 3: 넘침 측정** — 980px와 1280px 폭에서 `/en/`을 열고 다음을 실행한다. Expected: `[]`.

```js
[...document.querySelectorAll('.bento .core')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.trim())
```

- [ ] **Step 4: (넘칠 때만) 보정** — 980px에서 넘치면 데스크톱 브레이크포인트를 `980px`에서 `1100px`로 올린다(그 사이는 태블릿 배치). 설계 문서의 브레이크포인트 줄도 같이 고치고 Step 3을 다시 실행한다.

- [ ] **Step 5: 테스트·빌드 재확인** — Run: `npx vitest run && npm run build`. Expected: PASS, `Complete!`.

- [ ] **Step 6: 기록과 커밋** — `checklist.md` 항목을 체크하고 `context-notes.md`에 Step 4 실행 여부와 이유를 덧붙인다.

```bash
git add checklist.md context-notes.md docs/ src/styles/global.css
git commit -m "docs(highlights): 벤토 적용 설계·계획과 화면 검증 결과를 기록한다"
```
