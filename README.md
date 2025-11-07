# Todo List (React + Vite + TypeScript)

간단한 Todo 앱입니다. 추가/완료 토글/삭제 기능과 GitHub Pages 자동 배포(액션)를 포함합니다.

## 로컬 실행
```bash
npm i
npm run dev
```

## 프로덕션 빌드
```bash
npm run build
npm run preview
```

## GitHub Pages 배포 (GitHub Actions)
1. 새 GitHub 저장소를 만들고(예: `todo-react-vite`) 이 코드를 푸시합니다.
2. 저장소 **Settings → Pages**에서 Build & deployment의 Source를 **GitHub Actions**로 설정합니다.
3. `vite.config.ts`의 `repoName`을 저장소명과 일치하도록 설정하거나, Actions에서 `REPO_NAME` 환경변수를 설정하세요.
4. `main` 브랜치에 push하면 자동으로 빌드 및 배포됩니다.
5. URL: `https://{USER}.github.io/{REPO}/`

### 수동으로 `base`를 지정하고 싶다면
`vite.config.ts`에서 `base: '/{REPO}/'` 형태로 고정해도 됩니다.

---

## 폴더 구조
```
.github/workflows/deploy.yml
src/
  components/
    TodoInsert.tsx
    TodoItem.tsx
    TodoList.tsx
    TodoTemplate.tsx
  App.tsx
  main.tsx
  types.ts
  styles.css
index.html
tsconfig.json
vite.config.ts
package.json
```
