# 바람상점

## 소개

바람상점은 상품 목록, 검색, 장바구니를 연습하는 교육용 쇼핑몰입니다. 실제 결제 기능은 없으며 개인정보를 저장하지 않습니다.

## 파일 역할

| 파일 | 역할 |
|---|---|
| `README.md` | 프로젝트 소개, 실행 방법, 테스트 및 배포 정보를 안내합니다. |
| `.env.example` | 환경 변수 예시를 보여 줍니다. |
| `.github/copilot-instructions.md` | Copilot이 이 프로젝트에서 따를 작업 규칙입니다. |
| `.github/workflows/ci.yml` | GitHub Actions에서 테스트하고, `main` 브랜치의 변경 내용을 GitHub Pages에 배포합니다. |
| `.gitignore` | Git에서 제외할 파일과 폴더를 지정합니다. |
| `app.js` | 상품을 표시하고 검색과 장바구니 화면 동작을 처리합니다. |
| `cart.js` | 장바구니 수량을 검증하고 가격과 배송비를 계산합니다. |
| `docs/비밀값_점검표.md` | 비밀값 점검 결과를 기록합니다. |
| `docs/장애보고서_v2.md` | v2 수량 입력 장애의 증상과 조사 내용을 기록합니다. |
| `images/teal-mug.png` | 머그컵 상품 이미지입니다. |
| `images/teal-notebook.png` | 노트 상품 이미지입니다. |
| `images/teal-pouch.png` | 에코백 상품 이미지입니다. |
| `index.html` | 쇼핑몰 화면의 HTML 구조입니다. |
| `package.json` | 프로젝트 정보와 실행·테스트 명령을 담고 있습니다. |
| `products.json` | 상품 이름, 가격, 이미지 정보를 담고 있습니다. |
| `search.js` | 상품 검색 기능을 처리합니다. |
| `storage.js` | 브라우저 저장소에 장바구니를 저장하고 불러옵니다. |
| `style.css` | 쇼핑몰 화면의 모양과 배치를 정합니다. |
| `t` | Copilot 지침 변경 내용을 담은 diff 텍스트입니다. 사용 목적은 확인되지 않았습니다. |
| `tests/cart.test.mjs` | 장바구니와 가격 계산을 시험합니다. |
| `tests/search.test.mjs` | 상품 검색을 시험합니다. |
| `tests/storage.test.mjs` | 장바구니 저장과 복원을 시험합니다. |

## 준비

- Windows
- Visual Studio Code
- Node.js 22 이상
- Git

## 실행

VS Code Copilot에게 다음과 같이 요청할 수 있습니다.

> 이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘

또는 VS Code 터미널에서 다음 명령을 실행하고, 터미널에 표시된 로컬 서버 주소를 웹 브라우저에서 엽니다.

```powershell
npm start
```

현재 설정에서는 보통 `http://localhost:8080` 주소로 열립니다. `index.html`을 더블클릭해서 열지 마세요.

## 테스트

PowerShell에서 다음 명령을 실행합니다.

```powershell
npm test
```

PowerShell 실행 정책 때문에 명령이 막히면 다음 명령을 사용합니다.

```powershell
npm.cmd test
```

현재 테스트는 총 20개입니다.

## 배포

GitHub Pages를 사용합니다. `.github/workflows/ci.yml`에서 배포 파일 경로는 저장소 맨 위 폴더인 `.`으로 설정되어 있습니다. Azure Static Web Apps의 `app_location`, `output_location`, `skip_app_build` 설정은 이 저장소의 workflow에서 확인되지 않습니다.

배포 주소: <https://vkdl1415.github.io/shop/>

## 장애 사례

[docs/장애보고서_v2.md](docs/장애보고서_v2.md)

## 한계

실제 결제, 회원 기능, 주문 접수 기능은 없습니다. 브라우저에 표시되는 합계는 보여 주기용입니다. 실제 서비스에서는 서버에서 가격과 합계를 다시 계산해야 합니다.
