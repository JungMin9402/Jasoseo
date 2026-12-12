"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_INPUT, STYLES, type StyleKey } from "@/lib/styles";

const KEY_STORAGE = "jt_user_api_key";
const EXAMPLES = [
  "편의점 야간 알바를 1년 했다",
  "조별과제에서 PPT를 만들었다",
  "동아리 회식 장소를 예약했다",
];

export default function Home() {
  const [text, setText] = useState("");
  const [style, setStyle] = useState<StyleKey>("classic");
  const [role, setRole] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [userKey, setUserKey] = useState("");
  const [rememberKey, setRememberKey] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(KEY_STORAGE);
    if (saved) {
      setUserKey(saved);
      setRememberKey(true);
    }
  }, []);

  useEffect(() => {
    if (rememberKey && userKey) localStorage.setItem(KEY_STORAGE, userKey);
    else localStorage.removeItem(KEY_STORAGE);
  }, [rememberKey, userKey]);

  const count = [...text].length;

  async function translate() {
    if (!text.trim() || loading) return;
    setLoading(true);
    setError("");
    setCopied(false);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(userKey.trim() ? { "x-user-api-key": userKey.trim() } : {}),
        },
        body: JSON.stringify({ text, style, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "문제가 생겼어요.");
        if (data.needKey) setShowKey(true);
        return;
      }
      setResult(data.result);
    } catch {
      setError("네트워크 문제로 번역하지 못했어요.");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <main className="wrap">
      <header>
        <h1>자소서 번역기</h1>
        <p className="sub">평범한 경험을 적으면, 자기소개서 문장으로 바꿔 드려요.</p>
      </header>

      <section className="card">
        <label htmlFor="exp" className="label">내 경험</label>
        <textarea
          id="exp"
          ref={inputRef}
          value={text}
          maxLength={MAX_INPUT}
          rows={4}
          placeholder="예) 편의점 야간 알바를 1년 했다"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              translate();
            }
          }}
        />
        <div className="row between">
          <div className="chips">
            {EXAMPLES.map((ex) => (
              <button key={ex} className="chip" type="button" onClick={() => { setText(ex); inputRef.current?.focus(); }}>
                {ex}
              </button>
            ))}
          </div>
          <span className={count >= MAX_INPUT ? "count full" : "count"}>{count}/{MAX_INPUT}</span>
        </div>

        <div className="label">문체</div>
        <div className="styles" role="radiogroup">
          {(Object.keys(STYLES) as StyleKey[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={style === k}
              className={style === k ? "style on" : "style"}
              onClick={() => setStyle(k)}
            >
              <strong>{STYLES[k].label}</strong>
              <span>{STYLES[k].hint}</span>
            </button>
          ))}
        </div>

        <label htmlFor="role" className="label">지원 직무 <small>(선택)</small></label>
        <input id="role" value={role} maxLength={40} placeholder="예) 마케팅, 백엔드 개발" onChange={(e) => setRole(e.target.value)} />

        <button className="go" type="button" onClick={translate} disabled={loading || !text.trim()}>
          {loading ? "바꾸는 중…" : "자소서로 바꾸기 ↵"}
        </button>
        <p className="tip">Enter로 바로 실행, Shift+Enter로 줄바꿈</p>
      </section>

      <section className="card result" aria-live="polite">
        <div className="row between">
          <span className="label">결과</span>
          {result && (
            <div className="row">
              <button className="ghost" type="button" onClick={translate} disabled={loading}>다시 쓰기</button>
              <button className="ghost" type="button" onClick={copy}>{copied ? "복사됨" : "복사"}</button>
            </div>
          )}
        </div>
        {error ? <p className="error">{error}</p> : result ? <p className="out">{result}</p> : <p className="empty">결과가 여기에 나와요.</p>}
      </section>

      <section className="keybox">
        <button className="link" type="button" onClick={() => setShowKey((v) => !v)}>
          {showKey ? "내 API 키 쓰기 닫기" : "내 API 키 쓰기"}
        </button>
        {showKey && (
          <div className="keyform">
            <p>
              Anthropic API 키를 넣으면 이 사이트의 키 대신 내 키로 번역해요. 키는 번역 요청에만 쓰이고 서버에 저장되지 않아요.
            </p>
            <input type="password" autoComplete="off" placeholder="sk-ant-..." value={userKey} onChange={(e) => setUserKey(e.target.value)} />
            <label className="row check">
              <input type="checkbox" checked={rememberKey} onChange={(e) => setRememberKey(e.target.checked)} />
              이 브라우저에 기억하기
            </label>
          </div>
        )}
      </section>

      <footer>AI가 만든 문장이에요. 실제 경험과 다른 내용은 고쳐서 쓰세요.</footer>
    </main>
  );
}
