from typing import Dict, Any, Optional
from supabase import Client
from uuid import UUID


async def update_task(
    user_id: str,
    task_id: UUID,
    title: Optional[str] = None,
    description: Optional[str] = None,
    status: Optional[str] = None,
    priority: Optional[str] = None,
    supabase: Client = None
) -> Dict[str, Any]:
    """
    MCP tool to update a task for the user.

    Args:
        user_id: The ID of the user who owns the task
        task_id: The ID of the task to update
        title: New title (optional)
        description: New description (optional)
        status: New status (optional)
        priority: New priority (optional)
        supabase: Supabase client instance

    Returns:
        Dict containing the updated task information
    """
    try:
        # Find the specific task for this user (enforce isolation)
        response = supabase.table("todos").select("*").eq("id", str(task_id)).eq("user_id", str(user_id)).execute()
        
        if not response.data:
            raise ValueError(f"Task with ID {task_id} not found for user {user_id}")

        # Prepare update data
        update_data = {}
        if title is not None:
            update_data["title"] = title
        if description is not None:
            update_data["description"] = description
        if status is not None:
            update_data["status"] = status
            update_data["completed"] = (status.lower() == "completed")
        if priority is not None:
            update_data["priority"] = priority

        # Update the task in Supabase
        update_response = supabase.table("todos").update(update_data).eq("id", str(task_id)).eq("user_id", str(user_id)).execute()

        if update_response.data:
            task = update_response.data[0]
            return {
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
        else:
            raise Exception(f"Failed to update task {task_id}")
            
    except Exception as e:
        raise e