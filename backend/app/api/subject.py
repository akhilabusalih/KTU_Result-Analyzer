from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from app.dependencies.database import get_db
from app.schemas.subject_schema import SubjectCreate,SubjectUpdate   
from app.dependencies.auth_deps import verify_token
from app.services.subject_service import (
    create_subject,
    get_subjects,
    update_subject,
    delete_subject,
    import_subjects,
    get_subject_stats
)

router = APIRouter(prefix="/subjects", tags=["Subjects"])


# ✅ DASHBOARD STATS
@router.get("/stats")
def subject_stats(db=Depends(get_db),user=Depends(verify_token)):
    return get_subject_stats(db)


# ✅ GET SUBJECTS (SEARCH + FILTER)
@router.get("/")
def list_subjects(
    search: str = None,
    department: str = None,
    semester: int = None,
    db=Depends(get_db),
    user=Depends(verify_token)
):
    return get_subjects(db, search, department, semester)


# ✅ CREATE SUBJECT
@router.post("/", status_code=201)
def add_subject(data: SubjectCreate, db=Depends(get_db), user=Depends(verify_token)):
    """
    Create a new subject
    """
    try:
        return create_subject(db, data)

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Internal Server Error"
        )


# ✅ UPDATE SUBJECT
@router.put("/{code}")
def edit_subject(code: str, data: SubjectUpdate, db=Depends(get_db), user=Depends(verify_token)):
    try:
        return update_subject(db, code, data)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# ✅ DELETE SUBJECT
@router.delete("/{code}")
def remove_subject(code: str, db=Depends(get_db), user=Depends(verify_token)):
    try:
        return delete_subject(db, code)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# ✅ IMPORT SUBJECTS
@router.post("/import")
def import_data(file: UploadFile = File(...), db=Depends(get_db), user=Depends(verify_token)):
    try:
        return import_subjects(db, file)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))