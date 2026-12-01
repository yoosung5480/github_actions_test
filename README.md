# github_actions_test

# 레포 목적
깃허브 정적 웹페이지를 깃허브 actions으로 배포하고
그 템플릿을 남기고자 한다.

https://github.com/marketplace/actions/deploy-github-pages-site?

# 깃허브 액션이란?
리눅스 명령어의 집합!
- 공식 링크 : https://docs.github.com/en/actions/get-started/quickstart
- 공부하기 좋은 링크 : https://hackjsp.tistory.com/72
- 공식 workflow 모음 링크 : https://github.com/marketplace/actions/

## 디렉토리 구조 상세

```text
github_actions_test/
├── .github/
│   └── workflows/
├── imgs/
├── test_web/
│   ├── public/
│   │   ├── assets/
│   │   │   ├── fonts/
│   │   │   ├── landis/
│   │   │   ├── myth/
│   │   │   └── science/
│   │   ├── network.css
│   │   ├── science.css
│   │   └── styles.css
│   ├── src/
│   │   ├── App.jsx
│   │   ├── ScienceStudy.jsx
│   │   ├── SocialNetwork.jsx
│   │   ├── main.jsx
│   │   └── presentation.js
│   ├── README.md
│   ├── index.html
│   ├── server.mjs
│   └── vite.config.js
├── CI_CD.md
└── README.md
```

## `root/dist/index.html`과, `root/index.html`과,  

| 파일 | 실제로 불러오는 코드 | 역할 |
|---|---|---|
| `test_web/index.html` | `/src/main.jsx` | Vite가 개발 서버를 띄우거나 빌드를 시작할 때 읽는 원본 |
| `test_web/dist/index.html` | `./assets/index-BjWNguXu.js` | 방문자의 브라우저가 빌드된 JavaScript를 불러오는 배포용 HTML |

`npm run build`를 하면 Vite가 원본 HTML을 읽고, JSX를 브라우저용 JS로 변환한 뒤, **그 JS를 가리키도록 바꾼 HTML**을 `dist/index.html`에 쓴다



```yaml
with:
  path: ./test_web/dist
```

| 러너에서 만든 파일 | 방문자가 요청하는 주소 |
|---|---|
| `test_web/dist/index.html` | `/github_actions_test/` |
| `test_web/dist/assets/index-BjWNguXu.js` | `/github_actions_test/assets/index-BjWNguXu.js` |

---

## 깃허브 액션 구성요소
- Event : 어떤일이 발생하는지에 대해서 "지정" (워크플로우 동작 조건 이벤트 설정)
- Workflows : Event발생시에 어떤 일을 할지에 대해서 지정, 내부에 1개 이상의 jobs를 수행
  - Jobs : 기본적으로 job들은 병렬로 실행되며, 쉘스크립트를 통해서 step을 정의, 병렬이나, 순차로 지정할수 있음
    - action  : 재사용 가능한 공개 엑션들이 있다. `action check out` 등등 - 마치 라이브러리라고 생각.
    - step    : 배시스크립트 기반 수행할 코드
    - 각 Job은 각각의 Runner에서 실행된다. Docker container또는 VM이라고 볼 수 있다.


---

# 간단한 워크플로우 생성

## 디렉토리생성
`root/.github/workflow`에 아래 파일 생성

### workflow이름.yml

#### Workflow syntax for GitHub Actions
https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax

```yml
name : work1                # 워크플로우 이름
on:
  push:
    branches:               # 브랜치 설정
      - main
jobs:                       # job선언
  hello1:                   # job중, hello1 실행.
    runs-on : ubuntu-latest # 우분투 환경 설정
    steps:
      - name : sayHi        # 실행기능 이름
        run: echo "Hi"      # 실행기능 내용
      - name: Wait for 10 sec
        run : sleep 10
      - name: sayMyName
        run : echo "${{github.actor}}"
  hello2:
    runs-on : ubuntu-latest
    steps:
      - name : sayHi
        run: echo "Hi"
      - name: Wait for 20 sec
        run : sleep 20
      - name: sayMyName
        run : echo "${{github.actor}}"
```

> 위 워크플로우는 20+10초 총, 30초가 걸려서 실행됏을까? 정답은 아니요.
> 워크플로우의 jobs는 병렬로 실행된다. sequential한 작업은 jub내에서 name-run 의 시퀀스로 표현해야한다.

### 현재 워크플로우
```yaml
name: Deploy test_web                # GitHub Actions 탭에 보일 워크플로우 이름

on:                                  # 언제 실행할지 지정
  push:                              # GitHub에 push가 들어왔을 때
    branches: [main]                 # 대상 브랜치가 main이면 실행

permissions:                         # 이 워크플로우에 부여할 권한
  contents: read                     # 저장소 코드를 읽을 수 있음
  pages: write                       # GitHub Pages에 배포할 수 있음
  id-token: write                    # 배포 주체를 증명할 OIDC 토큰을 요청할 수 있음

jobs:                                # 실행할 job 목록
  deploy:                            # 이 job의 ID. 이름은 직접 정할 수 있음
    runs-on: ubuntu-latest           # GitHub가 준비한 임시 Ubuntu 러너에서 실행
    environment:                     # 이 job의 배포 환경 설정
      name: github-pages             # GitHub의 github-pages 환경에 배포 기록을 남김
      url: ${{ steps.deployment.outputs.page_url }}  # 배포 결과 URL을 GitHub 화면에 표시

    steps:                           # 아래 단계들을 같은 러너에서 위에서부터 실행
      - name: 저장소 코드 가져오기
        uses: actions/checkout@v7    # 이번 커밋의 저장소 파일을 러너 작업 폴더에 받음

      - name: Node.js 준비
        uses: actions/setup-node@v7  # Node.js 실행 환경을 준비하는 액션
        with:                        # 바로 위 액션에 전달할 입력값
          node-version: 'lts/*'      # LTS 버전 사용. 프로젝트 지정 버전이 있으면 그 값 사용

      - name: 의존성 설치
        working-directory: ./test_web  # 이 step의 명령을 test_web/ 안에서 실행
        run: npm ci                    # package-lock.json에 맞춰 의존성 설치

      - name: 정적 사이트 빌드
        working-directory: ./test_web  # 각 run step의 작업 폴더는 따로 지정
        run: npm run build             # package.json의 build 스크립트 실행

      - name: 빌드 결과 업로드
        uses: actions/upload-pages-artifact@v5
        with:
          path: ./test_web/dist      # 이 폴더의 내용이 배포될 사이트의 루트가 됨

      - name: GitHub Pages에 배포
        id: deployment               # 위의 steps.deployment가 참조하는 step ID
        uses: actions/deploy-pages@v5  # 업로드한 artifact를 실제 사이트에 게시
```

