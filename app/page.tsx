export default function Home() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "64px 24px",
        lineHeight: 1.7,
      }}
    >
      <h1 style={{ fontSize: 28, color: "#d4af37", marginBottom: 8 }}>
        Threads OAuth Callback ✓
      </h1>
      <p style={{ color: "#aaa", marginBottom: 32 }}>
        Meta for Developers の Threads API コールバックURL用ミニアプリ。デプロイは成功しています。
      </p>

      <div
        style={{
          background: "#1a1a1a",
          border: "1px solid #333",
          borderRadius: 8,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <h2 style={{ fontSize: 18, marginBottom: 16 }}>このアプリのURL一覧</h2>
        <p style={{ fontSize: 14, color: "#888", marginBottom: 12 }}>
          以下3つを Meta for Developers の「コールバックURL」欄にコピペしてください。
        </p>
        <ul style={{ paddingLeft: 20 }}>
          <li>
            <strong>リダイレクト</strong>:{" "}
            <code style={{ background: "#000", padding: "2px 6px", borderRadius: 4 }}>
              /redirect
            </code>
          </li>
          <li>
            <strong>アンインストール</strong>:{" "}
            <code style={{ background: "#000", padding: "2px 6px", borderRadius: 4 }}>
              /uninstall
            </code>
          </li>
          <li>
            <strong>削除</strong>:{" "}
            <code style={{ background: "#000", padding: "2px 6px", borderRadius: 4 }}>
              /delete
            </code>
          </li>
        </ul>
      </div>

      <div
        style={{
          background: "#1a1a1a",
          border: "1px solid #d4af37",
          borderRadius: 8,
          padding: 24,
        }}
      >
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>例</h2>
        <p style={{ fontSize: 14, color: "#ddd", marginBottom: 8 }}>
          このアプリが <code>https://your-app.vercel.app</code> でデプロイされた場合：
        </p>
        <pre
          style={{
            background: "#000",
            padding: 12,
            borderRadius: 6,
            fontSize: 13,
            overflow: "auto",
          }}
        >{`https://your-app.vercel.app/redirect
https://your-app.vercel.app/uninstall
https://your-app.vercel.app/delete`}</pre>
      </div>

      <p style={{ marginTop: 32, color: "#666", fontSize: 13 }}>
        テンプレ提供：株式会社PROST「AIで別事業を作る」講座
      </p>
    </main>
  );
}
