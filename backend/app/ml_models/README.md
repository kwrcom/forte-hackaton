# ML Models Directory

Эта директория содержит предобученные PyTorch модели для fraud detection.

## Требуемые файлы моделей

Поместите ваши обученные модели в эту директорию:

1. **transaction_model.pt** - Модель для анализа транзакций
2. **client_model.pt** - Модель для анализа клиентов

## Формат моделей

Модели должны быть сохранены в формате PyTorch (.pt файлы) используя `torch.save()`.

Пример сохранения модели:
```python
import torch

# После обучения модели
torch.save(model, 'transaction_model.pt')
torch.save(model, 'client_model.pt')
```

## Входные данные

### Для модели транзакций (transaction_model.pt)

Модель должна принимать тензор с признаками транзакции. Текущая реализация использует:
- `amount` (float) - сумма транзакции
- `lat` (float) - широта
- `lng` (float) - долгота
- Дополнительные признаки можно добавить в `ml_service.py` в методе `_prepare_transaction_features()`

### Для модели клиентов (client_model.pt)

Модель должна принимать тензор с признаками клиента. Адаптируйте метод `_prepare_client_features()` в `ml_service.py` под ваши признаки.

## Выходные данные

Обе модели должны возвращать:
- Одно значение (вероятность мошенничества от 0 до 1)
- Или используйте sigmoid для нормализации выхода

## Настройка признаков

После загрузки ваших моделей, обновите методы в `app/ml_service.py`:

1. `_prepare_transaction_features()` - добавьте все признаки, которые использует ваша модель транзакций
2. `_prepare_client_features()` - добавьте все признаки, которые использует ваша модель клиентов

## Проверка работы

После размещения моделей, запустите backend и проверьте логи:
```bash
# Вы должны увидеть:
# INFO: Using device: cpu (или cuda)
# INFO: Model loaded from app/ml_models/transaction_model.pt
# INFO: Model loaded from app/ml_models/client_model.pt
# INFO: ML models loaded successfully
```

Если модели не найдены, сервис будет работать в fallback режиме с дефолтными значениями.
