type SearchParams = Promise<{ code?: string; error?: string; error_description?: string }>;

export default async function RedirectPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const code = params.code;
  const error = params.error;

  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "64px 24px",
        lineHeight: 1.7,
      }}
    >
      <h1 style={{ fontSize: 28, color: "#d4af37" }}>OAuth Redirect</h1>

      {code ? (
        <div
          style={{
            background: "#0d2818",
            border: "1px solid #1f6f3a",
            borderRadius: 8,
            padding: 24,
            marginTop: 24,
          }}
        >
          <p style={{ marginBottom: 12 }}>✅ 認可コードを受け取りました</p>
          <p style={{ fontSize: 14, color: "#aaa", marginBottom: 8 }}>
            このコードは1時間で失効します。すぐにアクセストークンと交換してください。
          </p>
          <pre
            style={{
              background: "#000",
              padding: 12,
              borderRadius: 6,
              fontSize: 13,
              wordBreak: "break-all",
              whiteSpace: "pre-wrap",
            }}
          >
            {code}
          </pre>
        </div>
      ) : error ? (
        <div
          style={{
            background: "#2a0d0d",
            border: "1px solid #6f1f1f",
            borderRadius: 8,
            padding: 24,
            marginTop: 24,
          }}
        >
          <p style={{ marginBottom: 8 }}>⚠️ 認可エラー</p>
          <p style={{ fontSize: 14, color: "#aaa" }}>
            {error}
            {params.error_description ? `: ${params.error_description}` : ""}
          </p>
        </div>
      ) : (
        <div
          style={{
            background: "#1a1a1a",
            border: "1px solid #333",
            borderRadius: 8,
            padding: 24,
            marginTop: 24,
          }}
        >
          <p>このページは Meta for Developers の OAuth リダイレクトURI として動作します。</p>
          <p style={{ fontSize: 14, color: "#888", marginTop: 12 }}>
            アプリ設定画面のコールバックURL欄に、このページのURLを貼り付けてください。
          </p>
        </div>
      )}
    </main>
  );
}
