import os
import uuid
import json
from typing import List, Optional
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from app.schemas.issue_schema import IssueCreate
from app.services.issue_service import create_issue
from app.dependencies.auth_deps import verify_token

router = APIRouter(prefix="/issues", tags=["Issues"])

# Root directory helper
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ATTACHMENTS_DIR = os.path.join(ROOT_DIR, "issues_attachments")

@router.post("/")
async def report_issue(
    title: str = Form(...),
    category: str = Form(...),
    severity: str = Form(...),
    description: str = Form(...),
    steps_to_reproduce: str = Form("[]"),
    email: str = Form(...),
    name: str = Form(""),
    page_url: str = Form(""),
    files: List[UploadFile] = File(default=[]),
    user=Depends(verify_token)
):
    try:
        steps_list = json.loads(steps_to_reproduce)
    except Exception:
        steps_list = []

    saved_files = []
    
    if files:
        os.makedirs(ATTACHMENTS_DIR, exist_ok=True)
        for f in files:
            if not f.filename:
                continue
            # sanitize and make unique
            ext = os.path.splitext(f.filename)[1]
            unique_filename = f"{uuid.uuid4().hex}{ext}"
            file_path = os.path.join(ATTACHMENTS_DIR, unique_filename)
            
            with open(file_path, "wb") as buffer:
                content = await f.read()
                buffer.write(content)
            
            saved_files.append(file_path)

    issue_data = {
        "title": title,
        "category": category,
        "severity": severity,
        "description": description,
        "steps_to_reproduce": steps_list,
        "email": email,
        "name": name,
        "page_url": page_url,
        "attachments": saved_files
    }
    
    # We call service with the dict directly
    issue_id = await create_issue(issue_data)
    
    return {
        "message": "Issue reported successfully",
        "issue_id": issue_id
    }