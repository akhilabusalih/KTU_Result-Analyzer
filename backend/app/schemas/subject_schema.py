from pydantic import BaseModel, Field
from typing import Optional


# ✅ BASE MODEL (COMMON FIELDS)
class SubjectBase(BaseModel):
    subject_code: str = Field(..., example="CS101")
    subject_name: str = Field(..., example="Data Structures")
    credit: int = Field(..., example=4)
    semester: int = Field(..., example=3)
    scheme_year: int = Field(..., example=2019)
    department: str = Field(..., example="CSE")
    subject_type: str = Field(..., example="Theory")


# ✅ CREATE MODEL
class SubjectCreate(SubjectBase):
    pass


# ✅ UPDATE MODEL (ALL OPTIONAL)
class SubjectUpdate(BaseModel):
    subject_name: Optional[str]
    credit: Optional[int]
    semester: Optional[int]
    scheme_year: Optional[int]
    department: Optional[str]
    subject_type: Optional[str]


# ✅ RESPONSE MODEL (FOR OUTPUT)
class SubjectResponse(SubjectBase):
    pass


# ✅ DASHBOARD STATS MODEL
class SubjectStats(BaseModel):
    total: int
    theory: int
    lab: int
    elective: int
    project: int