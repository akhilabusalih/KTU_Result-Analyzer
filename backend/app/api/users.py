from fastapi import APIRouter, Depends, HTTPException
from app.dependencies.auth_deps import verify_token
from app.dependencies.database import get_database
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    institution: Optional[str] = None
    office: Optional[str] = None
    bio: Optional[str] = None
    notifications: Optional[bool] = None
    emailNotifications: Optional[bool] = None
    analyticsReports: Optional[bool] = None
    avatar: Optional[str] = None

@router.get("/me")
def get_my_profile(user=Depends(verify_token)):
    db = get_database()
    user_doc = db["users"].find_one({"email": user["email"]})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Exclude password for security
    user_doc.pop("password", None)
    # Convert ObjectID to string to satisfy JSON encoder seamlessly
    user_doc["_id"] = str(user_doc["_id"])
    
    # Initialize a profile sub-dictionary if they don't have one
    if "profile" not in user_doc:
        user_doc["profile"] = {}

    return user_doc

@router.put("/me")
def update_my_profile(profile_data: ProfileUpdate, user=Depends(verify_token)):
    db = get_database()
    user_doc = db["users"].find_one({"email": user["email"]})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")

    update_fields = profile_data.model_dump(exclude_unset=True)
    
    # We update the root name if requested
    set_obj = {}
    if "name" in update_fields:
        set_obj["name"] = update_fields.pop("name")
    if "avatar" in update_fields:
        set_obj["picture"] = update_fields.pop("avatar")
        
    # The rest goes into the nested `profile` dictionary
    for k, v in update_fields.items():
        set_obj[f"profile.{k}"] = v
        
    if set_obj:
        db["users"].update_one(
            {"_id": user_doc["_id"]},
            {"$set": set_obj}
        )
        
    return {"message": "Profile updated successfully"}
