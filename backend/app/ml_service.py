"""
ML Service для fraud detection
Загружает и использует PyTorch модели для анализа транзакций и клиентов
"""
import torch
import numpy as np
from typing import Dict, Any, Optional
from pathlib import Path
import logging

logger = logging.getLogger(__name__)

class FraudDetectionService:
    """
    Сервис для определения мошенничества в транзакциях и клиентах
    Использует предобученные PyTorch модели
    """
    
    def __init__(self, transaction_model_path: str, client_model_path: str):
        """
        Инициализация сервиса с путями к моделям
        
        Args:
            transaction_model_path: Путь к модели для анализа транзакций
            client_model_path: Путь к модели для анализа клиентов
        """
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        logger.info(f"Using device: {self.device}")
        
        # Загрузка моделей
        self.transaction_model = self._load_model(transaction_model_path)
        self.client_model = self._load_model(client_model_path)
        
        logger.info("ML models loaded successfully")
    
    def _load_model(self, model_path: str) -> Optional[torch.nn.Module]:
        """
        Загрузка PyTorch модели из файла
        
        Args:
            model_path: Путь к файлу модели (.pt)
            
        Returns:
            Загруженная модель или None при ошибке
        """
        try:
            path = Path(model_path)
            if not path.exists():
                logger.warning(f"Model file not found: {model_path}")
                return None
            
            # Загрузка модели
            model = torch.load(model_path, map_location=self.device)
            model.eval()  # Режим inference
            
            logger.info(f"Model loaded from {model_path}")
            return model
            
        except Exception as e:
            logger.error(f"Error loading model from {model_path}: {e}")
            return None
    
    def _prepare_transaction_features(self, transaction_data: Dict[str, Any]) -> torch.Tensor:
        """
        Подготовка признаков для модели транзакций
        
        Args:
            transaction_data: Данные транзакции (amount, sender, receiver, timestamp, etc.)
            
        Returns:
            Тензор с признаками для модели
        """
        # TODO: Адаптировать под ваши конкретные признаки
        # Пример базовых признаков:
        features = [
            float(transaction_data.get('amount', 0)),
            float(transaction_data.get('lat', 0)),
            float(transaction_data.get('lng', 0)),
            # Добавьте другие признаки согласно вашей модели
        ]
        
        # Преобразование в тензор
        tensor = torch.tensor(features, dtype=torch.float32).unsqueeze(0)
        return tensor.to(self.device)
    
    def _prepare_client_features(self, client_data: Dict[str, Any]) -> torch.Tensor:
        """
        Подготовка признаков для модели клиентов
        
        Args:
            client_data: Данные клиента
            
        Returns:
            Тензор с признаками для модели
        """
        # TODO: Адаптировать под ваши конкретные признаки
        # Пример базовых признаков:
        features = [
            # Добавьте признаки согласно вашей модели
            # Например: количество транзакций, средняя сумма, и т.д.
        ]
        
        # Преобразование в тензор
        tensor = torch.tensor(features, dtype=torch.float32).unsqueeze(0)
        return tensor.to(self.device)
    
    def analyze_transaction(self, transaction_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Анализ транзакции на предмет мошенничества
        
        Args:
            transaction_data: Данные транзакции
            
        Returns:
            Результат анализа с risk_score и status
        """
        if self.transaction_model is None:
            logger.warning("Transaction model not loaded, using fallback")
            return {
                "risk_score": 0.0,
                "status": "safe",
                "confidence": 0.0,
                "model_available": False
            }
        
        try:
            # Подготовка признаков
            features = self._prepare_transaction_features(transaction_data)
            
            # Inference
            with torch.no_grad():
                output = self.transaction_model(features)
                
                # Предполагаем, что модель возвращает вероятность мошенничества
                # Адаптируйте под ваш формат выхода модели
                fraud_probability = torch.sigmoid(output).item()
            
            # Определение статуса на основе вероятности
            risk_score = fraud_probability * 100  # Конвертация в 0-100
            
            if risk_score < 30:
                status = "safe"
            elif risk_score < 70:
                status = "suspicious"
            else:
                status = "fraud"
            
            return {
                "risk_score": round(risk_score, 2),
                "status": status,
                "confidence": round(fraud_probability, 4),
                "model_available": True
            }
            
        except Exception as e:
            logger.error(f"Error analyzing transaction: {e}")
            return {
                "risk_score": 0.0,
                "status": "error",
                "confidence": 0.0,
                "model_available": False,
                "error": str(e)
            }
    
    def analyze_client(self, client_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Анализ клиента на предмет мошенничества
        
        Args:
            client_data: Данные клиента
            
        Returns:
            Результат анализа с risk_profile
        """
        if self.client_model is None:
            logger.warning("Client model not loaded, using fallback")
            return {
                "risk_profile": "Low",
                "risk_score": 0.0,
                "confidence": 0.0,
                "model_available": False
            }
        
        try:
            # Подготовка признаков
            features = self._prepare_client_features(client_data)
            
            # Inference
            with torch.no_grad():
                output = self.client_model(features)
                
                # Предполагаем, что модель возвращает вероятность риска
                # Адаптируйте под ваш формат выхода модели
                risk_probability = torch.sigmoid(output).item()
            
            # Определение профиля риска
            risk_score = risk_probability * 100
            
            if risk_score < 25:
                risk_profile = "Low"
            elif risk_score < 50:
                risk_profile = "Medium"
            elif risk_score < 75:
                risk_profile = "High"
            else:
                risk_profile = "Critical"
            
            return {
                "risk_profile": risk_profile,
                "risk_score": round(risk_score, 2),
                "confidence": round(risk_probability, 4),
                "model_available": True
            }
            
        except Exception as e:
            logger.error(f"Error analyzing client: {e}")
            return {
                "risk_profile": "Unknown",
                "risk_score": 0.0,
                "confidence": 0.0,
                "model_available": False,
                "error": str(e)
            }


# Singleton instance
_fraud_service: Optional[FraudDetectionService] = None

def get_fraud_service() -> FraudDetectionService:
    """
    Получение singleton instance сервиса fraud detection
    
    Returns:
        Экземпляр FraudDetectionService
    """
    global _fraud_service
    if _fraud_service is None:
        # Пути к моделям (будут созданы при загрузке моделей)
        transaction_model_path = "app/ml_models/transaction_model.pt"
        client_model_path = "app/ml_models/client_model.pt"
        
        _fraud_service = FraudDetectionService(
            transaction_model_path=transaction_model_path,
            client_model_path=client_model_path
        )
    
    return _fraud_service
