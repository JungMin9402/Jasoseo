# 자소서 번역기

평범한 경험을 적으면 Claude가 자기소개서 문장으로 바꿔 주는 웹앱이에요.
누구나 자기 Vercel 계정에 그대로 배포할 수 있어요.

## 기능

- 경험 입력(최대 200자), 글자 수 표시, Enter로 바로 실행
- 문체 3가지: **담백하게** / **자소서답게** / **과장 최대**
- 지원 직무(선택)를 적으면 그 직무 역량으로 연결
- 결과 복사, 다시 쓰기
- 방문자가 화면에서 자기 Anthropic API 키를 넣어 쓸 수도 있음(선택, 브라우저에만 저장)

## 바로 배포하기 (Vercel)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FJungMin9402%2FJasoseo&env=ANTHROPIC_API_KEY&envDescription=Anthropic%20API%20%ED%82%A4%20(console.anthropic.com)&envLink=https%3A%2F%2Fconsole.anthropic.com%2Fsettings%2Fkeys&project-name=jasoseo&repository-name=jasoseo)


1. 위 **Deploy** 버튼을 누르고 GitHub 계정으로 로그인해요.
2. Vercel이 이 저장소를 내 GitHub에 복사해요.
3. 환경변수 `ANTHROPIC_API_KEY` 에 내 키를 넣어요. ([키 발급](https://console.anthropic.com/settings/keys))
4. **Deploy** 를 누르면 1~2분 뒤 `https://내프로젝트.vercel.app` 주소가 생겨요.

## 환경변수

| 이름 | 필수 | 설명 |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | 권장 | 번역에 쓸 Anthropic API 키. 비워 두면 방문자가 화면에서 자기 키를 넣어야 해요. |
| `ANTHROPIC_MODEL` | 선택 | 쓸 모델. 기본값 `claude-sonnet-5-5` |
| `RATE_LIMIT_PER_MINUTE` | 선택 | IP 하나당 1분에 허용할 번역 횟수(기본 10). 서버 키를 쓸 때만 적용 |

키는 서버(`/api/translate`)에서만 쓰이고 브라우저나 저장소에 들어가지 않아요.
공개로 배포하면 누구나 내 키로 번역할 수 있으니, [Anthropic 콘솔](https://console.anthropic.com)에서 월 사용 한도를 꼭 걸어 두세요.

### 왜 Sonnet 5.5가 기본인가요?

짧은 문장을 다시 쓰는 일이라 최상위 모델(Opus)까지는 필요 없고, Haiku보다 문장이 자연스러워요.
비용을 더 줄이고 싶으면 `ANTHROPIC_MODEL=claude-haiku-5-5` 로 바꾸면 돼요.

## 내 컴퓨터에서 실행

```bash
npm install
cp .env.example .env.local   # ANTHROPIC_API_KEY 채우기
npm run dev                  # http://localhost:3000
```

## 구조

- `app/page.tsx` 화면
- `app/api/translate/route.ts` Claude API 호출(서버)
- `lib/styles.ts` 문체 3가지와 글자 수 제한

## 주의

AI가 만든 문장이에요. 실제 경험과 다른 내용은 고쳐서 쓰세요.
