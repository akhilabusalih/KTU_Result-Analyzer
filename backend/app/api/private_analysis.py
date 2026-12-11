import os
import uuid
import shutil
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, Query
from app.dependencies.auth_deps import verify_token
from app.core.utils.db import get_db
from app.services.analysis_service import handle_upload
from fastapi.responses import FileResponse
from app.services.report_service import generate_report

router = APIRouter(
    prefix="/analysis/private",
    tags=["Private Analysis"]
)


#router = APIRouter(prefix="/analysis")

# 📁 Root uploads directory helper
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
UPLOADS_DIR = os.path.join(ROOT_DIR, "uploads")

@router.post("/upload-file")
async def upload_file_private(
    file: UploadFile = File(...), 
    user=Depends(verify_token)
):
    """Phase 1: Save file to persistent storage and return internal path/ID."""
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided")
    
    # Create unique filename while preserving original for metadata
    file_ext = os.path.splitext(file.filename)[1]
    unique_id = str(uuid.uuid4())
    stored_name = f"private_{unique_id}{file_ext}"
    file_path = os.path.join(UPLOADS_DIR, stored_name)

    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        return {
            "upload_id": unique_id,
            "original_name": file.filename,
            "stored_name": stored_name
        }
    except Exception as e:
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

@router.post("/finalize")
async def finalize_private(
    upload_id: str = Query(...),
    original_name: str = Query(...),
    stored_name: str = Query(...),
    department: str = Query(...),
    user=Depends(verify_token)
):
    """Phase 2: Process the stored file and save metadata."""
    file_path = os.path.join(UPLOADS_DIR, stored_name)
    
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Uploaded file not found. Please re-upload.")

    try:
        db = get_db()
        result = handle_upload(
            file_path=file_path,
            department=department,
            db=db,
            mode="Private",
            upload_id=upload_id,
            original_name=original_name
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --------------------------------------------------
# 3️⃣ EXPORT EXCEL (BY upload_id)
# --------------------------------------------------
@router.get("/report/excel/{analysis_id}")
def export_excel(analysis_id: str,user=Depends(verify_token)):
    file_path = generate_report(analysis_id, mode="Private", file_type="excel")

    if not file_path:
        raise HTTPException(status_code=404, detail="Analysis not found")

    return FileResponse(
        file_path,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        filename="report.xlsx"
    )

# --------------------------------------------------
# 3️⃣ EXPORT PDF (BY upload_id)
# --------------------------------------------------
@router.get("/report/pdf/{analysis_id}")
def export_pdf(analysis_id: str, user=Depends(verify_token)):
    file_path = generate_report(analysis_id, mode="Private", file_type="pdf")

    if not file_path:
        raise HTTPException(status_code=404, detail="Analysis not found")

    return FileResponse(file_path, media_type="application/pdf", filename="report.pdf")

# --------------------------------------------------
# 3️⃣ EXPORT HTML (BY upload_id)
# --------------------------------------------------

@router.get("/report/html/{analysis_id}")
def export_html(analysis_id: str):
    file_path = generate_report(analysis_id, mode="Private", file_type="html")

    if not file_path:
        raise HTTPException(status_code=404, detail="Analysis not found")

    return FileResponse(file_path, media_type="text/html")