export const metadata = {
  title: "Threads OAuth Callback",
  description: "Meta Threads API のコールバックURLを受け取るミニアプリ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Hiragino Sans", "Yu Gothic", sans-serif',
          margin: 0,
          padding: 0,
          background: "#0a0a0a",
          color: "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}
