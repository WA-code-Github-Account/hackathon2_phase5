from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Annotated
from ..db import get_supabase_client
from supabase import Client
from ..core.security import verify_jwt

security = HTTPBearer()

async def get_current_user(
    token: Annotated[HTTPAuthorizationCredentials, Depends(security)]
) -> str:
    payload = verify_jwt(token.credentials)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )

    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token missing user information",
        )

    return user_id

# Type alias for cleaner route dependencies
SessionDep = Annotated[Client, Depends(get_supabase_client)]
CurrentUserDep = Annotated[str, Depends(get_current_user)]
