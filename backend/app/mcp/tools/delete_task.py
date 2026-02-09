from typing import Dict, Any
from supabase import Client
from uuid import UUID


async def delete_task(user_id: str, task_id: UUID, supabase: Client = None) -> Dict[str, Any]:
    """
    MCP tool to delete a task for the user.

    Args:
        user_id: The ID of the user who owns the task
        task_id: The ID of the task to delete
        supabase: Supabase client instance

    Returns:
        Dict containing information about the deleted task
    """
    try:
        # Find the specific task for this user (enforce isolation)
        response = supabase.table("todos").select("*").eq("id", str(task_id)).eq("user_id", str(user_id)).execute()
        
        if not response.data:
            raise ValueError(f"Task with ID {task_id} not found for user {user_id}")

        # Store task data before deletion for return
        task = response.data[0]
        task_data = {
            "id": task.get("id"),
            "title": task.get("title"),
            "description": task.get("description"),
            "status": task.get("status"),
            "priority": task.get("priority"),
            "user_id": task.get("user_id"),
            "completed": task.get("completed", False),
            "created_at": task.get("created_at"),
            "updated_at": task.get("updated_at")
        }

        # Delete the task
        delete_response = supabase.table("todos").delete().eq("id", str(task_id)).eq("user_id", str(user_id)).execute()

        return {
            "message": "Task deleted successfully",
            "deleted_task": task_data
        }
    except Exception as e:
        raise e