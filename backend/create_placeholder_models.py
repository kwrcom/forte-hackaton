"""
Скрипт для создания placeholder моделей для тестирования
Используйте этот скрипт, если у вас еще нет обученных моделей
"""
import torch
import torch.nn as nn

class SimpleTransactionModel(nn.Module):
    """
    Простая нейронная сеть для анализа транзакций
    Это placeholder модель для тестирования
    """
    def __init__(self, input_size=3):
        super(SimpleTransactionModel, self).__init__()
        self.fc1 = nn.Linear(input_size, 16)
        self.fc2 = nn.Linear(16, 8)
        self.fc3 = nn.Linear(8, 1)
        self.relu = nn.ReLU()
        
    def forward(self, x):
        x = self.relu(self.fc1(x))
        x = self.relu(self.fc2(x))
        x = self.fc3(x)
        return x

class SimpleClientModel(nn.Module):
    """
    Простая нейронная сеть для анализа клиентов
    Это placeholder модель для тестирования
    """
    def __init__(self, input_size=3):
        super(SimpleClientModel, self).__init__()
        self.fc1 = nn.Linear(input_size, 12)
        self.fc2 = nn.Linear(12, 6)
        self.fc3 = nn.Linear(6, 1)
        self.relu = nn.ReLU()
        
    def forward(self, x):
        x = self.relu(self.fc1(x))
        x = self.relu(self.fc2(x))
        x = self.fc3(x)
        return x

def create_placeholder_models():
    """
    Создание и сохранение placeholder моделей
    """
    # Создание моделей
    transaction_model = SimpleTransactionModel(input_size=3)
    client_model = SimpleClientModel(input_size=3)
    
    # Инициализация весов случайными значениями
    # В реальной модели веса будут обучены на данных
    
    # Сохранение моделей
    torch.save(transaction_model, 'app/ml_models/transaction_model.pt')
    torch.save(client_model, 'app/ml_models/client_model.pt')
    
    print("✓ Placeholder models created successfully!")
    print("  - app/ml_models/transaction_model.pt")
    print("  - app/ml_models/client_model.pt")
    print("\nNote: These are placeholder models for testing.")
    print("Replace them with your trained models for production use.")

if __name__ == "__main__":
    create_placeholder_models()
