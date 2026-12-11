import os
import shutil
from dotenv import load_dotenv

# ✅ Load env FIRST
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(os.path.dirname(BASE_DIR))
env_path = os.path.join(ROOT_DIR, "Api.env")
load_dotenv(env_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.dependencies.auth_deps import verify_token,Depends
from app.api import student
from app.api.public_analysis import router as public_analysis_router
from app.api.private_analysis import router as private_analysis_router

# 📁 Ensure uploads directory exists at root
ROOT_PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UPLOADS_DIR = os.path.join(ROOT_PROJECT_DIR, "uploads")
if not os.path.exists(UPLOADS_DIR):
    os.makedirs(UPLOADS_DIR)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/auth", tags=["Authentication"])
app.include_router(users_router, prefix="/users", tags=["users"])


@app.get("/protected",tags=["JWT"])
def protected_route(user=Depends(verify_token)):
    return {
        "message": "You are authenticated",
        "user": user
    }

from app.api.issue import router as issue_router
from app.api.subject import router as subject_router

app.include_router(student.router)
app.include_router(public_analysis_router, tags=["Public Analysis"])
app.include_router(private_analysis_router, tags=["Private Analysis"])
app.include_router(issue_router)
app.include_router(subject_router)