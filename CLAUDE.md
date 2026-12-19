# teddy-career-site 작업 규칙

이 폴더에서 일할 때 지킬 규칙이다. 사용법은 `README.md`, 프로젝트 상태는 `~/AI Project/CLAUDE.md` §6에 있다.

- 화면 문구의 출처는 `src/data/`의 데이터 파일뿐이다(`content`·`certifications`·`training`의 `.ko.ts`·`.en.ts`, `contact.ts`). 컴포넌트·페이지에 문구를 직접 쓰지 않는다.
- AI 프로젝트 서술의 정본은 `Career_Managing/ai-projects/PROJECTS.md`다. 이 사이트는 파생 채널이라 `Career_Managing`의 `verify-channels.sh`가 대조한다.
- **`main`에 push하면 Vercel이 바로 배포한다.** push 전에 사용자 확인을 받는다.
