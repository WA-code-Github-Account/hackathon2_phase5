from typing import Dict, Any, List
from supabase import Client


async def list_tasks(user_id: str, status: str = None, search: str = None, supabase: Client = None) -> List[Dict[str, Any]]:
    """
    MCP tool to list tasks for the user with optional filtering and search.

    Args:
        user_id: The ID of the user whose tasks to list
        status: Optional status filter ("pending", "completed", "all")
        search: Optional search term to filter by title or description
        supabase: Supabase client instance
    """
    try:
        # Build query with user isolation
        query = supabase.table("todos").select("*").eq("user_id", str(user_id))

        # Apply status filter if provided and not "all"
        if status and status.lower() != "all":
            query = query.eq("status", status)

        # Apply search if provided
        if search:
            search_term = f"%{search}%"
            query = query.ilike("title", search_term)

        # Execute query
        response = query.execute()
        tasks = response.data

        # Convert to dictionaries
        task_list = []
        for task in tasks:
            task_list.append({
                "id": task.get("id"),
                "title": task.get("title"),
                "description": task.get("description"),
                "status": task.get("status"),
                "priority": task.get("priority"),
                "completed": task.get("completed", False),
                "user_id": task.get("user_id"),
                "due_date": task.get("due_date"),
                "created_at": task.get("created_at"),
                "updated_at": task.get("updated_at")
            })

        return task_list
    except Exception as e:
        raise e