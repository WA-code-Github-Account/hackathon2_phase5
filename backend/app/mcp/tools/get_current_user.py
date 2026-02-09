from typing import Dict, Any
from supabase import Client


async def get_current_user(user_id: str, supabase: Client) -> Dict[str, Any]:
    """
    MCP tool to get the current user's information.

    Args:
        user_id: The ID of the user to retrieve
        supabase: Supabase client instance

    Returns:
        Dict containing the user's information
    """
    try:
        # Find the user by ID in Supabase
        response = supabase.table("users").select("*").eq("id", str(user_id)).execute()
        
        if not response.data:
            raise ValueError(f"User with ID {user_id} not found")

        user = response.data[0]
        
        return {
            "user_id": user.get("id"),
            "email": user.get("email"),
            "name": user.get("name"),
            "created_at": user.get("created_at")
        }
    except Exception as e:
        raise e