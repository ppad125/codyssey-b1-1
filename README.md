# 박재원 포트폴리오

HTML, CSS, JavaScript만으로 만든 반응형 자기소개 웹페이지입니다.

- 배포 주소: https://ppad125.github.io/codyssey-b1-1/
- 저장소: https://github.com/ppad125/codyssey-b1-1

## 화면

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](docs/screenshots/desktop.png) | ![모바일 화면](docs/screenshots/mobile.png) | ![다크 모드 화면](docs/screenshots/dark.png) |

## 사용 기술

- HTML5, CSS3, JavaScript(ES6+)
- GitHub REST API
- Git, GitHub Pages
- 외부 라이브러리와 프레임워크는 사용하지 않았습니다.

## 폴더 구조

```text
├── index.html
├── css/style.css
├── js/main.js
├── images/profile.svg
└── docs/screenshots/
```

## 실행 방법

VS Code에서 폴더를 열고 `index.html`을 Live Server로 실행합니다.

## 주요 기능과 기준값

| 기능 | 기준값 |
|---|---|
| 태블릿 레이아웃 | 768px 이상 |
| 데스크톱 레이아웃 | 1024px 이상 |
| 헤더 배경색 변경 | 60px 이상 스크롤 |
| 맨 위로 버튼 표시 | 300px 이상 스크롤 |
| 섹션 등장 효과 | 섹션의 20%가 보일 때 (`threshold: 0.2`) |

- 모바일 햄버거 메뉴
- 다크 모드 (`localStorage`에 저장해 새로고침해도 유지)
- 폼 필수 입력과 이메일 형식 검사 (실제 메일 전송은 하지 않음)
- 직접 만든 GitHub 저장소를 최근 수정한 순서로 최대 6개 표시

## 설계 이유

### 시맨틱 태그
`header`, `nav`, `main`, `section`, `article`, `footer`로 각 영역의 역할을 나타냈습니다. 화면 낭독기와 검색 엔진이 구조를 이해하기 쉽고, 코드를 읽기도 쉽습니다. 프로젝트 카드는 하나만 떼어 놓아도 뜻이 통하므로 `article`을 썼습니다.

### Flexbox와 Grid
- 메뉴는 한 줄로 놓는 1차원 배치라서 Flexbox를 썼습니다.
- 카드는 행과 열이 있는 2차원 배치라서 Grid를 썼습니다. `auto-fit`과 `minmax`로 화면 폭에 따라 열 수가 자동으로 바뀝니다.

### 모바일 우선
좁은 화면을 기본으로 만들고 `min-width` 미디어 쿼리로 넓은 화면의 스타일을 더했습니다. 휴대폰은 기본 스타일만 적용하고 넓은 화면용 규칙은 덮어쓰지 않아도 되므로, 성능이 낮은 기기에서 스타일 계산이 단순해져 첫 화면을 그리는 부담이 줄어듭니다.

### CSS 변수
색, 글꼴, 간격을 `:root`에 모았습니다. 다크 모드에서는 `[data-theme="dark"]`가 색 변수만 바꾸므로 요소마다 스타일을 다시 쓰지 않아도 됩니다.

### IntersectionObserver
`scroll` 이벤트는 스크롤하는 동안 계속 실행됩니다. IntersectionObserver는 기준을 넘을 때만 알려주므로 더 가볍습니다.

### addEventListener
- HTML의 `onclick` 대신 써서 구조(HTML)와 동작(JS)을 분리했습니다. 동작을 고칠 때 `main.js`만 보면 됩니다.
- 한 요소에 여러 이벤트를 등록할 수 있습니다.
- 다시 시도 버튼은 실패했을 때만 생기므로, 항상 있는 부모 요소가 클릭을 대신 받는 이벤트 위임을 썼습니다.

### 상태 객체
프로젝트 영역은 `state` 객체에 `status`와 `repos`를 모아 관리합니다. `setState`가 상태를 바꾸면 `renderProjects`가 화면을 다시 그립니다. 화면이 `state` 하나만 기준으로 그려지므로 로딩 문구와 카드가 함께 보이는 식으로 어긋나지 않습니다.

### map, filter, forEach
- `filter`: fork한 저장소를 빼고 직접 만든 저장소만 남깁니다.
- `map`: 저장소 목록을 카드 HTML로 바꿉니다.
- `forEach`: 메뉴 링크, 섹션, 입력칸마다 이벤트나 관찰을 등록합니다.

## 이벤트 → 상태 → 렌더링

| 기능 | 이벤트 | 상태 | 렌더링 |
|---|---|---|---|
| 햄버거 메뉴 | ☰ 클릭 | `active` 클래스 유무 | 메뉴 열림/닫힘 |
| 다크 모드 | 🌙 클릭 | `theme` 값(light/dark) | 전체 색과 아이콘 변경 |
| 폼 검사 | 입력, 제출 | 입력값이 올바른지 여부 | 오류 또는 확인 메시지 |
| 프로젝트 | 페이지 열기, 다시 시도 클릭 | `state.status`(loading/success/empty/error) | 안내 문구 또는 카드 |

## API 오류 처리

`fetch`는 403이나 404 응답을 오류로 처리하지 않으므로 `response.ok`를 직접 확인합니다. 실패하면 안내 문구와 다시 시도 버튼을 보여줍니다. GitHub API는 로그인 없이 1시간에 60번까지 요청할 수 있고, 이를 넘겨도 같은 방식으로 처리합니다.

## 문제 해결 기록

- **메뉴와 맨 위로 버튼이 동작하지 않음**: `querySelector`에 쓴 클래스 이름이 HTML과 달라 `null`이 나왔습니다. 이름을 HTML과 똑같이 맞춰 해결했습니다.
- **배포 후 이미지가 크게 보임**: 브라우저가 예전 CSS를 캐시에 저장하고 있었습니다. 강력 새로고침(`Cmd + Shift + R`)으로 해결했습니다.