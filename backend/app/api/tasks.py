from fastapi import APIRouter, HTTPException, Query, status, Depends
from typing import List, Optional
from uuid import UUID
from ..models.task import Task, TaskCreate, TaskUpdate
from .deps import SessionDep, CurrentUserDep
from supabase import Client

router = APIRouter()

@router.get("/", response_model=List[Task])
async def list_tasks(
    current_user: CurrentUserDep,
    supabase: Client = Depends(SessionDep),
    status: Optional[str] = Query(None, regex="^(all|pending|completed)$")
):
    query = supabase.table("todos").select("*").eq("user_id", str(current_user))
    
    if status == "pending":
        query = query.eq("status", "pending")
    elif status == "completed":
        query = query.eq("status", "completed")

    response = query.execute()
    tasks = [Task(**task_data) for task_data in response.data]
    return tasks

@router.post("/", response_model=Task, status_code=status.HTTP_201_CREATED)
async def create_task(
    current_user: CurrentUserDep,
    task_in: TaskCreate,
    supabase: Client = Depends(SessionDep)
):
    task_data = task_in.model_dump()
    task_data["user_id"] = str(current_user)
    
    response = supabase.table("todos").insert(task_data).execute()
    
    if response.data:
        return Task(**response.data[0])
    else:
        raise HTTPException(status_code=500, detail="Failed to create task")

@router.get("/{id}", response_model=Task)
async def get_task(
    id: UUID,
    current_user: CurrentUserDep,
    supabase: Client = Depends(SessionDep)
):
    response = supabase.table("todos").select("*").eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail="Task not found")
        
    return Task(**response.data[0])

@router.put("/{id}", response_model=Task)
async def update_task(
    id: UUID,
    current_user: CurrentUserDep,
    task_in: TaskUpdate,
    supabase: Client = Depends(SessionDep)
):
    # Check if task exists and belongs to user
    response = supabase.table("todos").select("*").eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Prepare update data
    update_data = task_in.model_dump(exclude_unset=True)
    
    # Perform update
    response = supabase.table("todos").update(update_data).eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    if response.data:
        return Task(**response.data[0])
    else:
        raise HTTPException(status_code=500, detail="Failed to update task")

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    id: UUID,
    current_user: CurrentUserDep,
    supabase: Client = Depends(SessionDep)
):
    # Check if task exists and belongs to user
    response = supabase.table("todos").select("*").eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Delete the task
    supabase.table("todos").delete().eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    return None

@router.patch("/{id}/complete", response_model=Task)
async def toggle_complete(
    id: UUID,
    current_user: CurrentUserDep,
    supabase: Client = Depends(SessionDep)
):
    # Check if task exists and belongs to user
    response = supabase.table("todos").select("*").eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    if not response.data:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Toggle the completed status
    current_task = response.data[0]
    new_completed_status = not current_task.get('completed', False)
    
    # Update the task
    update_response = supabase.table("todos").update({"completed": new_completed_status}).eq("id", str(id)).eq("user_id", str(current_user)).execute()
    
    if update_response.data:
        return Task(**update_response.data[0])
    else:
        raise HTTPException(status_code=500, detail="Failed to update task completion status")
