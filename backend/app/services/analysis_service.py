import uuid
from app.core.core import process_result_file
from app.core.utils.db import save_structured_records_to_mongodb


# --------------------------------------------------
# UPLOAD HANDLER
# --------------------------------------------------

from datetime import datetime, UTC
from app.core.core import process_result_file
from app.core.utils.db import save_structured_records_to_mongodb

# --------------------------------------------------
# UPLOAD HANDLER
# --------------------------------------------------

def handle_upload(file_path, department, db, mode, upload_id, original_name):
    # 1️⃣ Process Result File (Parser performs its action here)
    headers, students, semester, batch = process_result_file(
        file_path,
        department,
        db,
        mode
    )

    # 2️⃣ Save Structured Records (Students)
    inserted_count = save_structured_records_to_mongodb(
        students=students,
        department_name=department,
        semester=semester,
        upload_id=upload_id,
        mode=mode
    )

    # 3️⃣ Extraction for Metadata
    # Logic: batch is usually "2023-2027", admission_year is 2023 etc.
    # However, if batch is provided as "2023-2027", admission year is likely the first part.
    admission_year = None
    try:
        if batch and "-" in batch:
            admission_year = int(batch.split("-")[0])
        elif batch:
             admission_year = int(batch)
    except:
        pass

    # 4️⃣ Store Metadata in Uploads_Metadata collection
    metadata = {
        "upload_id": upload_id,
        "department": department,
        "semester": semester,
        "admission_year": admission_year,
        "batch": batch,
        "uploaded_at": datetime.now(UTC),
        "total_students": len(students),
        "file_name": original_name,
        "stored_path": file_path,
        "mode": mode
    }
    
    db["Uploads_Metadata"].insert_one(metadata)

    # 5️⃣ Calculate Overview and Subject Analysis natively
    FAIL_GRADES = {"F", "FE", "I", "ABSENT", "WITHHELD", "F(S)", "AB"}
    
    total_students = len(students)
    valid_sgpas = [float(s.get("SGPA", 0)) for s in students if float(s.get("SGPA", 0)) > 0]
    
    highest_sgpa = format(max(valid_sgpas), ".2f") if valid_sgpas else "0.00"
    lowest_sgpa = format(min(valid_sgpas), ".2f") if valid_sgpas else "0.00"
    avg_sgpa = format(sum(valid_sgpas) / len(valid_sgpas), ".2f") if valid_sgpas else "0.00"
    
    failures = 0
    for s in students:
        has_arrear = False
        for sub in s.get("subjects", []):
            if str(sub.get("grade", "")).strip().upper() in FAIL_GRADES:
                has_arrear = True
                break
        if has_arrear:
            failures += 1
            
    passed_students = total_students - failures
    pass_rate = format((passed_students / total_students) * 100, ".2f") if total_students > 0 else "0.00"
    
    overview = {
        "totalStudents": total_students,
        "averageScore": avg_sgpa,
        "highestSGPA": highest_sgpa,
        "lowestSGPA": lowest_sgpa,
        "failedStudents": failures,
        "passRate": pass_rate
    }
    
    subject_analysis = {}
    for h in headers:
        subject_analysis[h] = {
            "pass_percentage": "0.00",
            "pass_count": 0,
            "fail_count": 0,
            "S": 0, "A+": 0, "A": 0, "B+": 0, "B": 0, "C+": 0, "C": 0, "D": 0, "P": 0, "F": 0, "FE_I": 0
        }
        
    for s in students:
        for sub in s.get("subjects", []):
            code = sub.get("subject_code")
            grade_raw = str(sub.get("grade", "")).strip().upper()
            
            # Map variations like "AB" or "ABSENT" to standard missing
            if grade_raw in ["ABSENT", "AB", "WITHHELD", "F(S)"]:
                grade = "F" # Count as fail for subject analysis columns
            else:
                grade = grade_raw

            if code in subject_analysis:
                if grade_raw in FAIL_GRADES:
                    subject_analysis[code]["fail_count"] += 1
                    if grade == "F":
                        subject_analysis[code]["F"] += 1
                    elif grade in ["FE", "I"]:
                        subject_analysis[code]["FE_I"] += 1
                    # Note: Absent/Withheld increments fail_count but not explicitly F or FE_I 
                else:
                    subject_analysis[code]["pass_count"] += 1
                    if grade in subject_analysis[code]:
                        subject_analysis[code][grade] += 1
                        
    for code, stats in subject_analysis.items():
        total = stats["pass_count"] + stats["fail_count"]
        if total > 0:
            stats["pass_percentage"] = format((stats["pass_count"] / total) * 100, ".2f")

    # 6️⃣ Prepare students for JSON response
    response_students = []
    for s in students:
        # Calculate arrears for this student
        no_arrea = sum(1 for sub in s.get("subjects", []) if str(sub.get("grade", "")).strip().upper() in FAIL_GRADES)
        
        student_data = {
            "reg_no": s.get("reg_no"),
            "subjects": s.get("subjects", []),
            "SGPA": s.get("SGPA", 0),
            "department_name": s.get("department_name"),
            "batch": s.get("batch"),
            "scheme_year": s.get("scheme_year"),
            "no_arrea": str(no_arrea)
        }
        # Private mode: include student name
        if mode == "Private":
            student_data["name"] = s.get("name", "")
        response_students.append(student_data)

    return {
        "message": "File processed successfully",
        "inserted": inserted_count,
        "batch": batch,
        "semester": semester,
        "headers": headers,
        "upload_id": upload_id,
        "students": response_students,
        "mode": mode,
        "overview": overview,
        "subjectAnalysis": subject_analysis
    }


# --------------------------------------------------
# FETCH RESULTS FOR ALL STUDENTS 
# --------------------------------------------------

def get_results(db, user, batch=None, department=None):
    collection = db["Result_Private"] if user else db["Result_Public"]

    query = {}

    if batch:
        query["batch"] = batch

    if department:
        query["department_name"] = department

    return list(collection.find(query, {"_id": 0}))

# --------------------------------------------------
# FETCH RESULTS FOR A SINGLE STUDENT
# --------------------------------------------------
def get_result_by_reg_no(db, reg_no, user):
    collection = db["Result_Private"] if user else db["Result_Public"]

    return collection.find_one({"reg_no": reg_no}, {"_id": 0})