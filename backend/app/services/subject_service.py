from datetime import datetime
import pandas as pd
import io

COLLECTION = "Subject_Grade"

# ✅ STRICT ENUM
VALID_TYPES = {"Theory", "Lab", "Elective", "Project"}


def normalize_type(type_str: str):
    if not type_str:
        raise ValueError("subject_type is required")

    type_str = type_str.strip().capitalize()

    if type_str not in VALID_TYPES:
        raise ValueError(
            f"Invalid subject_type. Must be one of {VALID_TYPES}"
        )

    return type_str


# ✅ CREATE SUBJECT
def create_subject(db, data):
    data = data.dict()

    data["subject_code"] = data["subject_code"].upper()
    data["subject_type"] = normalize_type(data["subject_type"])

    if db[COLLECTION].find_one({"subject_code": data["subject_code"]}):
        raise ValueError("Subject already exists")

    db[COLLECTION].insert_one(data)

    return {"message": "Subject created successfully"}


# ✅ GET SUBJECTS (SEARCH + FILTER) AND DASHBOARD STATS
def get_subjects(db, search=None, department=None, semester=None):
    query = {}

    if department and department != "ALL":
        query["department"] = department

    if semester:
        query["semester"] = int(semester)

    if search:
        query["$or"] = [
            {"subject_code": {"$regex": search, "$options": "i"}},
            {"subject_name": {"$regex": search, "$options": "i"}},
        ]

    # 🔹 Fetch filtered subjects
    subjects = list(db[COLLECTION].find(query, {"_id": 0}))

    # 🔥 Compute stats FROM THIS LIST (NOT DB again)
    stats = {
        "total": len(subjects),
        "theory": 0,
        "lab": 0,
        "elective": 0,
        "project": 0
    }

    for sub in subjects:
        t = sub.get("subject_type", "")

        if t == "Theory":
            stats["theory"] += 1
        elif t == "Lab":
            stats["lab"] += 1
        elif t == "Elective":
            stats["elective"] += 1
        elif t == "Project":
            stats["project"] += 1

    return {
        "subjects": subjects,
        "stats": stats
    }


# ✅ UPDATE SUBJECT
def update_subject(db, code, data):
    update_data = data.dict(exclude_unset=True)

    if "subject_type" in update_data:
        update_data["subject_type"] = normalize_type(update_data["subject_type"])

    result = db[COLLECTION].update_one(
        {"subject_code": code.upper()},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise ValueError("Subject not found")

    return {"message": "Updated successfully"}


# ✅ DELETE SUBJECT
def delete_subject(db, code):
    result = db[COLLECTION].delete_one({"subject_code": code.upper()})

    if result.deleted_count == 0:
        raise ValueError("Subject not found")

    return {"message": "Deleted successfully"}


# ✅ DASHBOARD STATS (STRICT COUNT)
def get_subject_stats(db):
    stats = {
        "total": db[COLLECTION].count_documents({}),
        "theory": db[COLLECTION].count_documents({"subject_type": "Theory"}),
        "lab": db[COLLECTION].count_documents({"subject_type": "Lab"}),
        "elective": db[COLLECTION].count_documents({"subject_type": "Elective"}),
        "project": db[COLLECTION].count_documents({"subject_type": "Project"}),
    }

    return stats


# ✅ IMPORT SUBJECTS (JSON / CSV)
def import_subjects(db, file):
    content = file.file.read()

    if file.filename.endswith(".json"):
        import json
        data = json.loads(content)

    elif file.filename.endswith(".csv"):
        df = pd.read_csv(io.BytesIO(content))
        data = df.to_dict(orient="records")

    else:
        raise ValueError("Unsupported file format")

    formatted = []

    for item in data:
        formatted.append({
            "subject_code": item["subject_code"].upper(),
            "subject_name": item["subject_name"],
            "credit": int(item["credit"]),
            "semester": int(item["semester"]),
            "scheme_year": int(item.get("scheme_year", 2019)),
            "department": item.get("department", "ALL"),
            "subject_type": normalize_type(item.get("subject_type", "Theory")),
        })

    from pymongo import UpdateOne
    if formatted:
        requests = [
            UpdateOne(
                {"subject_code": item["subject_code"]},
                {"$set": item},
                upsert=True
            )
            for item in formatted
        ]
        db[COLLECTION].bulk_write(requests)

    return {
        "message": "Subjects imported successfully",
        "inserted_count": len(formatted)
    }