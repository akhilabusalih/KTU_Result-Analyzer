import re
from typing import List, Dict
import pdfplumber
import PyPDF2
from PyPDF2.errors import PdfReadError


def extract_batch_info(reg_no: str):
    if reg_no.startswith("L"):
        reg_no = reg_no[1:]

    year_suffix = reg_no[3:5]
    admission_year = int("20" + year_suffix)
    batch = f"{admission_year}-{admission_year + 4}"

    return admission_year, batch

# ----------------------------------------
# REGISTER PATTERN (Regular + Lateral)
# ----------------------------------------

REG_PATTERN = r"L?[A-Z]{3}\d{2}[A-Z]{2}\d+"

# ----------------------------------------
# TEXT EXTRACTION
# ----------------------------------------

def extract_text_from_pdf(file_path: str) -> str:
    text = ""

    try:
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
    except (OSError, ValueError):
        pass

    if not text.strip():
        try:
            with open(file_path, "rb") as f:
                reader = PyPDF2.PdfReader(f)
                for page in reader.pages:
                    extracted = page.extract_text()
                    if extracted:
                        text += extracted + "\n"
        except (OSError, PdfReadError) as e:
            raise RuntimeError(f"PDF extraction failed: {e}")

    return text


# ----------------------------------------
# DETECT ALL DEPARTMENTS
# ----------------------------------------

def detect_departments(text: str) -> List[str]:
    pattern = r"([A-Z &]+)\[Full Time\]"
    matches = re.findall(pattern, text)
    return list(set(matches))


# ----------------------------------------
# NORMALIZE DEPARTMENT NAME FOR MATCHING
# ----------------------------------------

def _normalize_dept(name: str) -> str:
    """Strip a department name down to comparable keywords."""
    name = name.upper().strip()
    # Replace & and AND with a common token, remove extra spaces
    name = name.replace("&", " ").replace(" AND ", " ")
    name = re.sub(r"\s+", " ", name).strip()
    # Remove common trailing words that may or may not appear
    for suffix in ["ENGG", "ENGINEERING"]:
        name = name.replace(suffix, "").strip()
    return name


def _match_department(user_input: str, pdf_departments: List[str]) -> str:
    """Find the best matching department from detected PDF departments."""
    user_norm = _normalize_dept(user_input)

    # 1️⃣ Try exact match first (after uppercasing)
    user_upper = user_input.upper().strip()
    for dept in pdf_departments:
        if dept.strip() == user_upper:
            return dept.strip()

    # 2️⃣ Normalized fuzzy match
    for dept in pdf_departments:
        if _normalize_dept(dept) == user_norm:
            return dept.strip()

    # 3️⃣ Substring match  (e.g. "COMPUTER SCIENCE" found in "COMPUTER SCIENCE & ENGINEERING")
    for dept in pdf_departments:
        dept_norm = _normalize_dept(dept)
        if user_norm in dept_norm or dept_norm in user_norm:
            return dept.strip()

    return None


# ----------------------------------------
# ISOLATE ONE DEPARTMENT SECTION
# ----------------------------------------

def isolate_department_section(text: str, department_name: str) -> str:
    # Detect all departments present in the PDF
    detected = detect_departments(text)

    # Find best match for what the user selected
    matched = _match_department(department_name, detected)

    if not matched:
        raise ValueError(
            f"{department_name} section not found in PDF. "
            f"Available departments: {detected}"
        )

    print(f"🔍 User selected: '{department_name}' → Matched to PDF section: '{matched}'")

    pattern = rf"{re.escape(matched)}\[Full Time\].*?Register No Course Code \(Grade\)(.*?)(?=\n[A-Z &]+\[Full Time\]|\Z)"

    match = re.search(pattern, text, re.DOTALL)

    if not match:
        raise ValueError(f"{matched} section not found in PDF")

    return match.group(1)


# ----------------------------------------
# SCHEME DETECTION FROM REGISTER NUMBER
# ----------------------------------------

def detect_scheme(register_number: str) -> int:
    if register_number.startswith("L"):
        register_number = register_number[1:]

    year_suffix = register_number[3:5]
    admission_year = int("20" + year_suffix)

    if admission_year >= 2024:
        return 2024
    return 2019


# ----------------------------------------
# STUDENT BLOCK EXTRACTION
# ----------------------------------------

def extract_student_blocks(department_text: str) -> List[Dict]:
    pattern = rf"({REG_PATTERN})(.*?)(?={REG_PATTERN}|\Z)"
    matches = re.findall(pattern, department_text, re.DOTALL)

    students = []

    for reg_no, block_text in matches:
        students.append({
            "reg_no": reg_no.strip(),
            "block_text": block_text.strip()
        })

    return students


# ----------------------------------------
# SUBJECT EXTRACTION
# ----------------------------------------

def extract_subjects_from_block(block_text: str) -> List[Dict]:
    pattern = r"([A-Z]{2,6}\d{3})\s*\(([^)]+)\)"
    matches = re.findall(pattern, block_text)

    subjects = []

    for code, grade in matches:
        grade = grade.strip()

        # Normalize grade
        grade = grade.strip().upper()

        if grade == "PASS":
            grade = "P"

        elif grade in ["ABSENT", "WITHHELD"]:
            grade = "F"

        elif grade == "FE":
            grade = "F"

        subjects.append({
            "subject_code": code.strip(),
            "grade": grade
        })

    return subjects


# ----------------------------------------
# MAIN PARSER
# ----------------------------------------

def parse_department_result(file_path: str, department_name: str) -> List[Dict]:
    full_text = extract_text_from_pdf(file_path)

    # Optional: Debug departments detected
    # print("Detected departments:", detect_departments(full_text))

    department_text = isolate_department_section(
        full_text,
        department_name
    )

    student_blocks = extract_student_blocks(department_text)

    structured_students = []

    for student in student_blocks:
        reg_no = student["reg_no"]

        scheme_year = detect_scheme(reg_no)

        admission_year, batch = extract_batch_info(reg_no)

        subjects = extract_subjects_from_block(
            student["block_text"]
        )

        structured_students.append({
            "reg_no": reg_no,
            "scheme_year": scheme_year,
            "subjects": subjects,
            "admission_year": admission_year,
            "batch": batch,
            "department_name": department_name
        })

    return structured_students