from supabase import create_client, Client
from .core.config import settings

# Global variable to hold the client instance
_supabase_client: Client = None

async def get_supabase_client() -> Client:
    """Get Supabase client instance, creating it if it doesn't exist"""
    global _supabase_client
    if _supabase_client is None:
        _supabase_client = create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)
    return _supabase_client

# For backward compatibility
SessionDep = get_supabase_client