---
name: saramkim
description: 김사람이 만든 프로젝트와 개발, 언어, AI에 관한 글을 소개하는 개인 사이트
colors:
  canvas: "#fcfaf5"
  surface: "#f5f2ea"
  raised: "#ece9e0"
  ink: "#1a1916"
  body: "#45433f"
  muted: "#6c6962"
  line: "#dedbd2"
  line-strong: "#a6a197"
  accent: "#ff5429"
  on-accent: "#17120f"
  accent-text: "#b43b16"
  focus: "#c33b11"
  canvas-dark: "#201f1d"
  surface-dark: "#292825"
  raised-dark: "#383632"
  ink-dark: "#fff9ee"
  body-dark: "#d5d0c6"
  muted-dark: "#b2ada3"
  line-dark: "#45433e"
  line-strong-dark: "#77736b"
  accent-dark: "#ff784e"
  accent-text-dark: "#ff936e"
  focus-dark: "#ff936e"
  readmos: "#ffe1ac"
  play-plus: "#cddff9"
  websubtitle: "#cce8d6"
typography:
  display:
    fontFamily: "Pretendard Variable, Pretendard, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.65rem)"
    fontWeight: 780
    lineHeight: 1.17
    letterSpacing: "-0.06em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4rem)"
    fontWeight: 760
    lineHeight: 1.18
    letterSpacing: "-0.05em"
  section:
    fontFamily: "Pretendard Variable, Pretendard, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(1.65rem, 2.6vw, 2.125rem)"
    fontWeight: 750
    lineHeight: 1.25
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Pretendard Variable, Pretendard, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.7rem)"
    fontWeight: 660
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Pretendard Variable, Pretendard, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.778
    letterSpacing: "-0.015em"
  ui:
    fontFamily: "Pretendard Variable, Pretendard, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.5
  year:
    fontFamily: "Geist Mono, ui-monospace, Consolas, monospace"
    fontSize: "1.5rem"
    fontWeight: 550
    lineHeight: 1.5
    letterSpacing: "-0.045em"
rounded:
  sm: "0.25rem"
  cover: "1rem"
  cover-mobile: "0.85rem"
  full: "9999px"
spacing:
  container: "70rem"
  article: "47rem"
  gutter-mobile: "1.375rem"
  heading: "1.5rem"
  shelf: "clamp(1rem, 2vw, 1.625rem)"
  shelf-mobile: "2.25rem"
components:
  nav-link:
    textColor: "{colors.ink}"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
    height: "3rem"
  text-link:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    height: "2.75rem"
  project-cover:
    rounded: "{rounded.cover}"
  article-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "1.6rem 0"
---

# saramkim 디자인 가이드

홈에서는 김사람이 어떤 일을 하는지 먼저 소개한다. 왼쪽에는 인사말과 연락처를, 오른쪽에는 주황색 헤드폰을 쓴 고양이 삽화를 둔다. 아래에는 프로젝트 세 개와 최근 글 세 편을 차례로 보여 준다.

## 색과 글자

- [공통 스타일](app/globals.css)의 `--color-*` 변수를 사용한다. [테마 설정](lib/theme.ts)은 저장한 선택을 먼저 적용하고, 선택이 없으면 기기 설정을 따른다. 위의 `-dark` 값은 어두운 테마에서 같은 변수를 덮어쓴다.
- 이름 밑줄, 마침표, 섹션의 별과 현재 메뉴 밑줄에는 `accent`를 쓴다. 주황색 바탕 위의 글자는 `on-accent`, 연도와 링크의 강조 글자는 `accent-text`를 쓴다.
- 한글은 Pretendard Variable로 조판하고 어절 단위로 줄을 바꾼다. 연도에는 Geist Mono를 쓴다. 글 본문은 최대 폭 47rem, 글자 크기 1.125rem, 줄 높이 2rem을 기준으로 삼는다.

## 화면 구성

- `.site-container`의 너비는 화면의 87.5%, 최대 70rem이다. 60rem 이하에서는 90%, 46rem 이하에서는 좌우 여백 1.375rem, 22.5rem 이하에서는 1rem을 적용한다.
- 46rem 이하에서는 인사말과 고양이, 프로젝트, 연도별 글 목록을 한 열로 쌓는다. 32rem 이하에서는 로고가 홈 링크 역할을 맡는다.
- [ProjectCover](components/project-cover.tsx)는 `/illustrations/{slug}.webp`를 가로세로 비율 1.78인 배경에 맞춘다. 두 테마에서 모두 Readmos는 살구색, Play Plus는 하늘색, WebSubtitle은 연두색 배경을 유지한다.
- [PostList](components/post-list.tsx)는 제목과 요약, 발행일을 한 링크로 묶는다. 수정일이 발행일과 다르면 함께 표시한다. 좁은 화면에서는 날짜를 요약 아래로 옮긴다.

## 링크와 조작

프로젝트 목록에서 ‘제작 이야기’는 채운 버튼으로, 서비스로 바로 가는 링크는 글자와 화살표로 표시한다. 현재 메뉴에는 `aria-current`와 밑줄을 함께 둔다. 키보드 초점은 요소에서 4px 떨어진 2px 윤곽선으로 표시한다. 동작 줄이기를 선택하면 전환 시간을 줄이고 부드러운 스크롤을 끈다.
