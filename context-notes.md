# 작업 결정 기록

## 2026-12-22 Highlights 벤토 그리드

- 출처는 사용자가 받은 데모 `experience-design-v1.zip`(Apple 스타일 벤토 소개 페이지 단일 HTML)이다. 문구는 가짜 영어라 구조만 참고한다.
- 데모의 카운트업·순차 등장·진행선·기울기·hover는 이 사이트에 이미 있다(`src/scripts/motion.ts`, `PageScript.astro`, `motion.css`). 그래서 새로 가져오는 것은 크기가 섞인 벤토 배치 하나다.
- 사용자는 범위를 "Highlights 배치만"으로 정했고, 세 안 중 A안(카드 3장 + 칩 6개를 한 격자에 통합)을 골랐다. 강조 타일(C안)은 결과를 본 뒤 재검토한다.
- 큰 타일은 데이터 순서상 첫 카드('표준특허 권리화·거래')다. 현재 주력 업무라 위계와 맞고, 데이터를 바꾸지 않아도 된다.
- `.cards`·`.areas`·`.cards-3`·`.areas-3`는 Highlights에서만 쓰여(grep 확인) 고아가 되므로 지운다. `.logs`·`.steps` 높이 규칙은 같은 줄에 묶여 있어 남긴다.
- 영어 칩 'Standard-essential patents'가 980px에서 좁을 수 있다. 넘치면 데스크톱 브레이크포인트를 1100px로 올리는 것을 미리 정한 보정 규칙으로 둔다.
