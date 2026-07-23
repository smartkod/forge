from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# ÖNCE app oluşturulmalı!
app = FastAPI(
    title="Forge API",
    version="1.0.0",
    description="AI Native Development Platform"
)

# Middleware'leri ekle
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# SONRA endpoint'leri tanımla
@app.get("/")
async def root():
    return {
        "message": "Welcome to Forge API",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "app": "Forge"}

@app.get("/api/hello")
async def say_hello(name: str = "World"):
    return {"message": f"Hello, {name}!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
