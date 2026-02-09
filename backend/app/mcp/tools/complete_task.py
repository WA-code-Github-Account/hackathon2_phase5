from typing import Dict, Any
from supabase import Client
from uuid import UUID


async def complete_task(user_id: str, task_id: UUID, supabase: Client = None) -> Dict[str, Any]:
    """
    MCP tool to mark a task as completed.

    Args:
        user_id: The ID of the user who owns the task
        task_id: The ID of the task to complete
        supabase: Supabase client instance

    Returns:
        Dict containing the updated task information
    """
    try:
        # Find the specific task for this user (enforce isolation)
        response = supabase.table("todos").select("*").eq("id", str(task_id)).eq("user_id", str(user_id)).execute()
        
        if not response.data:
            raise ValueError(f"Task with ID {task_id} not found for user {user_id}")

        # Update task status to completed
        update_response = supabase.table("todos").update({
            "status": "completed",
            "completed": True
        }).eq("id", str(task_id)).eq("user_id", str(user_id)).execute()

        if update_response.data:
            task = update_response.data[0]
            return {
                "id": task.get("id"),
                "title": task.get("title"),
                "description": task.get("description"),
                "status": task.get("status"),
                "priority": task.get("priority"),
                "user_id": task.get("user_id"),
                "completed": task.get("completed", True),
                "created_at": task.get("created_at"),
                "updated_at": task.get("updated_at")
            }
        else:
            raise Exception(f"Failed to update task {task_id}")
            
    except Exception as e:
        raise e