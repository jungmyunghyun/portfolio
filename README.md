# 포트폴리오 사이트 사용 안내

흑백 톤에 스크롤 인터랙션이 들어간 포트폴리오 사이트입니다.
HTML·CSS·JavaScript로만 되어 있어서 무료 호스팅에 그대로 올릴 수 있어요.

## 폴더 구성

```
index.html      홈 (로딩 화면, 히어로, 카테고리 목록, 대표 작업)
works.html      전체 작업 (카테고리 필터, Grid/List 보기)
project.html    작업 상세 (project.html?id=작업id)
about.html      소개
contact.html    연락처 + 문의 폼
assets/js/data.js   ← 이름·소개·연락처·작업물은 여기서만 고치면 됩니다
assets/css/style.css
assets/js/app.js    인터랙션 코드
assets/vendor/      GSAP, ScrollTrigger, Lenis (무료 라이브러리)
assets/images/      내 이미지 파일을 넣는 곳
```

## 1. 내용 바꾸기 (data.js)

- `name`, `email`, `phone`, `instagram`, `behance`, `intro`, `about`, `experience`를 내 정보로 바꾸세요.
- 작업물 하나는 이렇게 생겼어요:

```js
{ id: "nesina-tea-story", title: "Nesina Tea Story", cat: "package", year: 2024,
  cover: "assets/images/nesina-cover.jpg",
  images: ["assets/images/nesina-1.jpg", "assets/images/nesina-2.jpg"] },
```

  - `id`: 주소에 쓰이는 영문 이름 (겹치지 않게)
  - `cat`: `symposium` / `keyvisual` / `editorial` / `package` 중 하나
  - `cover`: 목록에 보이는 대표 이미지
  - `images`: 상세 페이지에 차례로 보이는 이미지

### 이미지는 꼭 내 폴더로 옮겨 주세요
지금은 pentaworks.co.kr에 올라간 이미지 주소를 그대로 쓰고 있어요.
그 사이트에서 파일을 바꾸거나 외부 사이트에서 이미지를 못 쓰게 막으면 내 사이트 이미지도 깨집니다.
원본 파일을 `assets/images/` 폴더에 넣고 주소를 바꿔 주세요.
가로 2000px 이하의 WebP나 JPG(한 장에 500KB 이하)로 저장하면 사이트가 빨라요.

## 2. 내 컴퓨터에서 미리 보기

`index.html`을 더블클릭해도 열리긴 해요.
제대로 보려면 VS Code의 **Live Server** 확장을 설치한 뒤 `index.html`에서 우클릭 → *Open with Live Server*를 누르세요.

## 3. 무료로 배포하기

### 방법 A. GitHub Pages
1. github.com에 가입하고 새 저장소(Repository)를 만듭니다.
   저장소 이름을 `아이디.github.io`로 하면 주소가 `https://아이디.github.io`가 돼요.
2. 저장소 화면에서 **Add file → Upload files**를 누르고, 이 폴더 안의 파일을 **전부** 끌어다 놓은 다음 Commit 합니다.
   `.nojekyll` 파일도 같이 올려 주세요.
3. **Settings → Pages**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 지정하고 저장합니다.
4. 1~2분 뒤 `https://아이디.github.io`에서 사이트가 열립니다.

### 방법 B. Netlify / Cloudflare Pages (가장 간단)
- **Netlify**: app.netlify.com/drop에 이 폴더를 통째로 끌어다 놓으면 바로 주소가 생깁니다.
- **Cloudflare Pages**: Workers & Pages → Create → Pages → *Upload assets*에서 폴더를 올립니다.

### 내 도메인 연결 (선택)
가비아나 Cloudflare 같은 곳에서 도메인을 산 다음(보통 1년에 1~2만 원),
각 호스팅의 *Custom domain* 메뉴에 입력하고 안내에 나오는 DNS 값을 등록하면 됩니다.

## 4. 문의 폼
지금은 보내기를 누르면 방문자의 메일 앱이 열리면서 내용이 채워지는 방식이에요.
메일 앱 없이 바로 받으려면 Formspree(무료 플랜) 같은 서비스에 가입하고,
`app.js`의 폼 처리 부분을 그 서비스 주소로 보내도록 바꾸면 됩니다.

## 들어간 인터랙션
- 첫 방문 로딩 화면 (0 → 100 카운터)
- Lenis 부드러운 스크롤
- 큰 제목이 단어 단위로 아래에서 올라오는 효과
- 이미지가 마스크 안에서 열리고 스크롤에 따라 천천히 움직이는 패럴랙스
- 카테고리에 마우스를 올리면 따라다니는 미리보기 이미지
- 스크롤 방향과 속도에 반응하는 흐르는 텍스트(마퀴)
- 작업물 위에서 커지는 "View" 커서, 글자가 굴러가는 메뉴 호버, 끌려오는 마그네틱 버튼
- 페이지를 옮길 때 검은 화면이 덮였다 걷히는 전환
- 스크롤하면 단어가 하나씩 채워지는 About 문장
- 기기에서 '동작 줄이기'를 켜면 애니메이션 없이 보여줍니다
