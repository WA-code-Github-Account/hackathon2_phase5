from typing import Dict, Any
from uuid import UUID
from supabase import Client


async def add_task(user_id: str, title: str, description: str = None, status: str = "pending", priority: str = "medium", supabase: Client = None) -> Dict[str, Any]:
    """
    MCP tool to add a new task for the user.

    Args:
        user_id: The ID of the user creating the task
        title: The title of the task
        description: Optional description of the task
        status: Status of the task (default: "pending")
        priority: Priority of the task (default: "medium")
        supabase: Supabase client instance

    Returns:
        Dict containing the created task information
    """
    from app.models.task import Task

    # Prepare task data
    task_data = {
        "user_id": str(user_id),
        "title": title,
        "description": description,
        "status": status,
        "priority": priority,
        "completed": (status.lower() == "completed"),
        "is_recurring": False
    }

    try:
        # Insert task into Supabase
        response = supabase.table("todos").insert(task_data).execute()
        
        if response.data:
            task = response.data[0]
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
            raise Exception("Failed to create task in Supabase")
            
    except Exception as e:
        raise e