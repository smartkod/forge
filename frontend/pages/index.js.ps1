# pages klasörü oluştur
mkdir pages -Force

# Ana sayfa
@"
export default function Home() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      flexDirection: 'column',
      fontFamily: 'sans-serif'
    }}>
      <h1>🚀 Forge Platform</h1>
      <p>AI Native Development Platform</p>
      <p style={{ fontSize: '14px', color: '#666' }}>
        Backend: <a href="http://localhost:8000/health" target="_blank">http://localhost:8000/health</a>
      </p>
    </div>
  )
}
"@ | Out-File -FilePath pages\index.js -Encoding UTF8

# _app.js
@"
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />
}
"@ | Out-File -FilePath pages\_app.js -Encoding UTF8