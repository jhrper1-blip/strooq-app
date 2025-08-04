from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from analyze import analyze_audio  # This assumes analyze.py exists in the same directory

app = FastAPI()

origins = [
    "http://localhost:5173",
    "https://your-frontend.repl.co",  # Replace this with your actual frontend URL
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    content = await file.read()
    result = analyze_audio(content, file.filename)
    return result

@app.get("/ping")
def ping():
    return {"message": "pong"}