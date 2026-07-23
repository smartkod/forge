export default function Home() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f0f4f8'
    }}>
      <h1 style={{ fontSize: '3rem', color: '#1a365d' }}>🚀 Forge Platform</h1>
      <p style={{ fontSize: '1.2rem', color: '#4a5568' }}>AI Native Development Platform</p>
      <div style={{ marginTop: '20px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <p style={{ fontSize: '14px', color: '#718096' }}>
          ✅ Backend: <a href="http://localhost:8000/health" target="_blank" style={{ color: '#4299e1' }}>http://localhost:8000/health</a>
        </p>
        <p style={{ fontSize: '14px', color: '#718096' }}>
          📚 API Docs: <a href="http://localhost:8000/docs" target="_blank" style={{ color: '#4299e1' }}>http://localhost:8000/docs</a>
        </p>
      </div>
    </div>
  )
}
