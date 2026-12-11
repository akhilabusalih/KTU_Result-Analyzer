import os
from webauthn import (
    generate_registration_options,
    verify_registration_response,
    generate_authentication_options,
    verify_authentication_response,
    options_to_json,
    base64url_to_bytes
)
from webauthn.helpers.structs import (
    AuthenticatorSelectionCriteria,
    UserVerificationRequirement,
    ResidentKeyRequirement,
    AuthenticatorAttachment
)
from app.dependencies.database import get_database

RP_ID = "localhost"
RP_NAME = "ScoreSight"
ORIGIN = "http://localhost:3000"

def get_passkey_options_for_registration(user_id: str, email: str, name: str):
    options = generate_registration_options(
        rp_id=RP_ID,
        rp_name=RP_NAME,
        user_id=user_id,
        user_name=email,
        user_display_name=name,
        authenticator_selection=AuthenticatorSelectionCriteria(
            user_verification=UserVerificationRequirement.PREFERRED,
            resident_key=ResidentKeyRequirement.REQUIRED, 
            authenticator_attachment=AuthenticatorAttachment.PLATFORM
        ),
    )
    
    # Store challenge in DB
    db = get_database()
    db["passkey_challenges"].update_one(
        {"user_id": user_id},
        {"$set": {"challenge": options.challenge}},
        upsert=True
    )
    
    return options_to_json(options)

def verify_passkey_registration(user_id: str, response: dict):
    db = get_database()
    challenge_doc = db["passkey_challenges"].find_one({"user_id": user_id})
    if not challenge_doc:
        raise ValueError("No registration challenge found")
    
    challenge = challenge_doc["challenge"]
    
    verification = verify_registration_response(
        credential=response,
        expected_challenge=challenge,
        expected_origin=ORIGIN,
        expected_rp_id=RP_ID,
        require_user_verification=False
    )
    
    # Save the credential to user's credentials in DB
    credential_data = {
        "user_id": user_id,
        "credential_id": verification.credential_id.hex(),
        "public_key": verification.credential_public_key.hex(),
        "sign_count": verification.sign_count
    }
    db["passkey_credentials"].insert_one(credential_data)
    db["passkey_challenges"].delete_one({"user_id": user_id})

    return {"message": "Passkey registered successfully"}

def get_passkey_options_for_login(email: str):
    db = get_database()
    user = db["users"].find_one({"email": email})
    if not user:
        raise ValueError("User not found")
        
    user_id = str(user["_id"])
    
    # Fetch credentials
    user_creds = list(db["passkey_credentials"].find({"user_id": user_id}))
    if not user_creds:
        raise ValueError("No passkeys registered for this user")
        
    allow_credentials = [
        {"id": bytes.fromhex(cred["credential_id"]), "type": "public-key"}
        for cred in user_creds
    ]

    options = generate_authentication_options(
        rp_id=RP_ID,
        allow_credentials=allow_credentials,
        user_verification=UserVerificationRequirement.PREFERRED
    )
    
    # Store challenge
    db["passkey_challenges"].update_one(
        {"user_id": user_id},
        {"$set": {"challenge": options.challenge}},
        upsert=True
    )
    
    return options_to_json(options), user

def verify_passkey_login(email: str, response: dict):
    db = get_database()
    user = db["users"].find_one({"email": email})
    if not user:
        raise ValueError("User not found")
        
    user_id = str(user["_id"])
    challenge_doc = db["passkey_challenges"].find_one({"user_id": user_id})
    if not challenge_doc:
        raise ValueError("No authentication challenge found")
        
    challenge = challenge_doc["challenge"]
    
    user_creds = list(db["passkey_credentials"].find({"user_id": user_id}))
    credential_id_hex = base64url_to_bytes(response["id"]).hex()
    
    stored_cred = next((c for c in user_creds if c["credential_id"] == credential_id_hex), None)
    if not stored_cred:
        raise ValueError("Unregistered credential")
        
    verification = verify_authentication_response(
        credential=response,
        expected_challenge=challenge,
        expected_origin=ORIGIN,
        expected_rp_id=RP_ID,
        credential_public_key=bytes.fromhex(stored_cred["public_key"]),
        credential_current_sign_count=stored_cred["sign_count"]
    )
    
    # Update sign count
    db["passkey_credentials"].update_one(
        {"_id": stored_cred["_id"]},
        {"$set": {"sign_count": verification.new_sign_count}}
    )
    db["passkey_challenges"].delete_one({"user_id": user_id})
    
    from app.core.security import create_token
    token = create_token({"email": user["email"]})
    return {"token": token, "user": {"email": user["email"], "name": user.get("name")}}
