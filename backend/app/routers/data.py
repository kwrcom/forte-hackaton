from fastapi import APIRouter, Depends, HTTPException
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from typing import List, Dict, Any
from app.database import get_session
from app.models import Client, Transaction
from app.routers.auth import oauth2_scheme
from app.ml_service import get_fraud_service
from pydantic import BaseModel

router = APIRouter()

# --- Request/Response Models ---

class TransactionAnalysisRequest(BaseModel):
    """Запрос на анализ транзакции"""
    transaction_id: str

class ClientAnalysisRequest(BaseModel):
    """Запрос на анализ клиента"""
    client_id: int

class AnalysisResponse(BaseModel):
    """Ответ с результатами анализа"""
    success: bool
    data: Dict[str, Any]
    message: str = ""

# --- Data Endpoints ---

@router.get("/clients", response_model=List[Client])
async def get_clients(session: AsyncSession = Depends(get_session), token: str = Depends(oauth2_scheme)):
    """
    Получение списка клиентов
    Возвращает первых 10 клиентов из базы данных
    """
    result = await session.exec(select(Client).limit(10))
    return result.all()

@router.get("/transactions", response_model=List[Transaction])
async def get_transactions(session: AsyncSession = Depends(get_session), token: str = Depends(oauth2_scheme)):
    """
    Получение списка транзакций
    Возвращает последние 50 транзакций, отсортированных по времени
    """
    result = await session.exec(select(Transaction).order_by(Transaction.timestamp.desc()).limit(50))
    return result.all()

# --- ML Analysis Endpoints ---

@router.post("/analyze/transaction", response_model=AnalysisResponse)
async def analyze_transaction(
    request: TransactionAnalysisRequest,
    session: AsyncSession = Depends(get_session),
    token: str = Depends(oauth2_scheme)
):
    """
    Анализ транзакции с помощью ML модели
    
    Использует предобученную модель для определения риска мошенничества
    Обновляет статус и risk_score транзакции в базе данных
    """
    # Получение транзакции из БД
    result = await session.exec(select(Transaction).where(Transaction.id == request.transaction_id))
    transaction = result.first()
    
    if not transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    
    # Подготовка данных для ML модели
    transaction_data = {
        "amount": transaction.amount,
        "currency": transaction.currency,
        "sender": transaction.sender,
        "receiver": transaction.receiver,
        "timestamp": transaction.timestamp.isoformat(),
        "lat": transaction.lat,
        "lng": transaction.lng,
        "city": transaction.city
    }
    
    # Анализ с помощью ML модели
    fraud_service = get_fraud_service()
    analysis_result = fraud_service.analyze_transaction(transaction_data)
    
    # Обновление транзакции в БД
    transaction.risk_score = analysis_result["risk_score"]
    transaction.status = analysis_result["status"]
    
    session.add(transaction)
    await session.commit()
    await session.refresh(transaction)
    
    return AnalysisResponse(
        success=True,
        data={
            "transaction_id": transaction.id,
            "risk_score": analysis_result["risk_score"],
            "status": analysis_result["status"],
            "confidence": analysis_result["confidence"],
            "model_available": analysis_result["model_available"]
        },
        message="Transaction analyzed successfully"
    )

@router.post("/analyze/client", response_model=AnalysisResponse)
async def analyze_client(
    request: ClientAnalysisRequest,
    session: AsyncSession = Depends(get_session),
    token: str = Depends(oauth2_scheme)
):
    """
    Анализ клиента с помощью ML модели
    
    Использует предобученную модель для определения профиля риска клиента
    Обновляет risk_profile клиента в базе данных
    """
    # Получение клиента из БД
    result = await session.exec(select(Client).where(Client.id == request.client_id))
    client = result.first()
    
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    
    # Подготовка данных для ML модели
    client_data = {
        "client_id": client.id,
        "name": client.name,
        "email": client.email,
        "created_at": client.created_at.isoformat()
    }
    
    # Анализ с помощью ML модели
    fraud_service = get_fraud_service()
    analysis_result = fraud_service.analyze_client(client_data)
    
    # Обновление клиента в БД
    client.risk_profile = analysis_result["risk_profile"]
    
    session.add(client)
    await session.commit()
    await session.refresh(client)
    
    return AnalysisResponse(
        success=True,
        data={
            "client_id": client.id,
            "risk_profile": analysis_result["risk_profile"],
            "risk_score": analysis_result["risk_score"],
            "confidence": analysis_result["confidence"],
            "model_available": analysis_result["model_available"]
        },
        message="Client analyzed successfully"
    )

@router.post("/analyze/batch/transactions")
async def analyze_batch_transactions(
    session: AsyncSession = Depends(get_session),
    token: str = Depends(oauth2_scheme)
):
    """
    Пакетный анализ всех транзакций
    
    Анализирует все транзакции в базе данных и обновляет их статусы
    Полезно для первоначальной обработки или переобучения модели
    """
    # Получение всех транзакций
    result = await session.exec(select(Transaction))
    transactions = result.all()
    
    fraud_service = get_fraud_service()
    analyzed_count = 0
    
    for transaction in transactions:
        transaction_data = {
            "amount": transaction.amount,
            "currency": transaction.currency,
            "sender": transaction.sender,
            "receiver": transaction.receiver,
            "timestamp": transaction.timestamp.isoformat(),
            "lat": transaction.lat,
            "lng": transaction.lng,
            "city": transaction.city
        }
        
        analysis_result = fraud_service.analyze_transaction(transaction_data)
        
        transaction.risk_score = analysis_result["risk_score"]
        transaction.status = analysis_result["status"]
        
        session.add(transaction)
        analyzed_count += 1
    
    await session.commit()
    
    return {
        "success": True,
        "analyzed_count": analyzed_count,
        "message": f"Analyzed {analyzed_count} transactions"
    }

@router.get("/analyze/transaction/{transaction_id}")
async def get_transaction_analysis(
    transaction_id: str,
    session: AsyncSession = Depends(get_session),
    token: str = Depends(oauth2_scheme)
):
    """
    Получение результатов анализа транзакции
    
    Возвращает текущий статус и risk_score транзакции
    """
    result = await session.exec(select(Transaction).where(Transaction.id == transaction_id))
    transaction = result.first()
    
    if not transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    
    return {
        "transaction_id": transaction.id,
        "status": transaction.status,
        "risk_score": transaction.risk_score,
        "amount": transaction.amount,
        "sender": transaction.sender,
        "receiver": transaction.receiver
    }
