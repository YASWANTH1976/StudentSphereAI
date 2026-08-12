from fastapi import APIRouter  # type: ignore[import]
from app.services.service_mentor import get_mentor_advice

router = APIRouter()


@router.get("/mentor")
def mentor():
    return {
        "answer": get_mentor_advice()
    }