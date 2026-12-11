from fastapi import APIRouter, Request
from fastapi.responses import RedirectResponse
import urllib.parse

from app.core.config import GOOGLE_CLIENT_ID, REDIRECT_URI
from app.services.auth_service import handle_google_callback

router = APIRouter()

# 🔵 Login
@router.get("/google/login")
def google_login():
    params = {
        "client_id": GOOGLE_CLIENT_ID,
        "redirect_uri": REDIRECT_URI,
        "response_type": "code",
        "scope": "openid email profile",
        "access_type": "offline",
        "prompt": "select_account"
    }

    url = "https://accounts.google.com/o/oauth2/v2/auth?" + urllib.parse.urlencode(params)
    return RedirectResponse(url)


@router.get("/google/callback")
async def google_callback(request: Request):
    code = request.query_params.get("code")
    result = await handle_google_callback(code)
    token = result.get("token")
    if token:
        # Replace with actual frontend URL if deployed!
        frontend_url = f"http://localhost:3000/auth?token={token}"
        return RedirectResponse(frontend_url)
    else:
        # If error, optionally display/log error or redirect to error page
        return result

from pydantic import BaseModel, EmailStr
from fastapi import HTTPException
from app.services.auth_service import signup_user_service, login_user_service

class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

@router.post("/signup")
async def signup(request: SignupRequest):
    result = await signup_user_service(request.model_dump())
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return result

@router.post("/login")
async def login(request: LoginRequest):
    result = await login_user_service(request.model_dump())
    if "error" in result:
        raise HTTPException(status_code=401, detail=result["error"])
    return result

import json
from app.dependencies.auth_deps import verify_token
from fastapi import Depends
from app.services.passkey_service import (
    get_passkey_options_for_registration,
    verify_passkey_registration,
    get_passkey_options_for_login,
    verify_passkey_login
)
from app.dependencies.database import get_database

@router.get("/passkey/register/options")
def passkey_register_options(user=Depends(verify_token)):
    db = get_database()
    user_doc = db["users"].find_one({"email": user["email"]})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
        
    options_json = get_passkey_options_for_registration(
        user_id=str(user_doc["_id"]),
        email=user_doc["email"],
        name=user_doc.get("name") or "User"
    )
    return json.loads(options_json)

@router.post("/passkey/register/verify")
def passkey_register_verify(response: dict, user=Depends(verify_token)):
    db = get_database()
    user_doc = db["users"].find_one({"email": user["email"]})
    try:
        res = verify_passkey_registration(str(user_doc["_id"]), response)
        return res
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/passkey/login/options")
def passkey_login_options(email: str):
    try:
        options_json, _ = get_passkey_options_for_login(email)
        return json.loads(options_json)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/passkey/login/verify")
def passkey_login_verify(email: str, response: dict):
    try:
        res = verify_passkey_login(email, response)
        return res
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))