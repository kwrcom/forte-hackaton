# API Documentation - Fraud Detection Endpoints

Документация по API endpoints для интеграции ML fraud detection с фронтендом.

## Base URL
```
http://localhost:8000/api
```

## Authentication
Все endpoints требуют JWT токен в заголовке:
```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### 1. Анализ транзакции

**POST** `/api/analyze/transaction`

Анализирует транзакцию с помощью ML модели и обновляет её статус в БД.

#### Request Body
```json
{
  "transaction_id": "TXN001"
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "transaction_id": "TXN001",
    "risk_score": 75.5,
    "status": "suspicious",
    "confidence": 0.755,
    "model_available": true
  },
  "message": "Transaction analyzed successfully"
}
```

#### Status Values
- `safe` - Безопасная транзакция (risk_score < 30)
- `suspicious` - Подозрительная транзакция (30 ≤ risk_score < 70)
- `fraud` - Мошенническая транзакция (risk_score ≥ 70)

---

### 2. Анализ клиента

**POST** `/api/analyze/client`

Анализирует клиента с помощью ML модели и обновляет его профиль риска.

#### Request Body
```json
{
  "client_id": 1
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "client_id": 1,
    "risk_profile": "Medium",
    "risk_score": 45.2,
    "confidence": 0.452,
    "model_available": true
  },
  "message": "Client analyzed successfully"
}
```

#### Risk Profile Values
- `Low` - Низкий риск (risk_score < 25)
- `Medium` - Средний риск (25 ≤ risk_score < 50)
- `High` - Высокий риск (50 ≤ risk_score < 75)
- `Critical` - Критический риск (risk_score ≥ 75)

---

### 3. Получение результатов анализа транзакции

**GET** `/api/analyze/transaction/{transaction_id}`

Получает текущий статус и risk_score транзакции.

#### Response
```json
{
  "transaction_id": "TXN001",
  "status": "suspicious",
  "risk_score": 75.5,
  "amount": 5000.0,
  "sender": "Alice Johnson",
  "receiver": "Bob Smith"
}
```

---

### 4. Пакетный анализ транзакций

**POST** `/api/analyze/batch/transactions`

Анализирует все транзакции в базе данных. Полезно для первоначальной обработки.

#### Response
```json
{
  "success": true,
  "analyzed_count": 150,
  "message": "Analyzed 150 transactions"
}
```

---

### 5. Получение списка клиентов

**GET** `/api/clients`

Возвращает список клиентов (максимум 10).

#### Response
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "risk_profile": "Low",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
    "created_at": "2024-01-15T10:30:00"
  }
]
```

---

### 6. Получение списка транзакций

**GET** `/api/transactions`

Возвращает последние 50 транзакций, отсортированных по времени.

#### Response
```json
[
  {
    "id": "TXN001",
    "amount": 5000.0,
    "currency": "USD",
    "sender": "Alice Johnson",
    "receiver": "Bob Smith",
    "timestamp": "2024-01-20T14:30:00",
    "status": "suspicious",
    "risk_score": 75.5,
    "lat": 40.7128,
    "lng": -74.0060,
    "city": "New York"
  }
]
```

---

## Frontend Integration Examples

### React/Next.js Example

```typescript
// API client configuration
const API_BASE_URL = 'http://localhost:8000';

// Analyze transaction
async function analyzeTransaction(transactionId: string, token: string) {
  const response = await fetch(`${API_BASE_URL}/api/analyze/transaction`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ transaction_id: transactionId })
  });
  
  return await response.json();
}

// Analyze client
async function analyzeClient(clientId: number, token: string) {
  const response = await fetch(`${API_BASE_URL}/api/analyze/client`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ client_id: clientId })
  });
  
  return await response.json();
}

// Get transactions
async function getTransactions(token: string) {
  const response = await fetch(`${API_BASE_URL}/api/transactions`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return await response.json();
}

// Get clients
async function getClients(token: string) {
  const response = await fetch(`${API_BASE_URL}/api/clients`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return await response.json();
}
```

### Usage in Component

```typescript
'use client';

import { useState } from 'react';

export default function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (transactionId: string) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token'); // Get JWT token
      const result = await analyzeTransaction(transactionId, token);
      
      if (result.success) {
        // Update UI with new risk_score and status
        console.log('Analysis result:', result.data);
        // Refresh transactions list
        await loadTransactions();
      }
    } catch (error) {
      console.error('Error analyzing transaction:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {transactions.map(tx => (
        <div key={tx.id}>
          <span>{tx.sender} → {tx.receiver}</span>
          <span>Risk: {tx.risk_score}</span>
          <button onClick={() => handleAnalyze(tx.id)}>
            Analyze with AI
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## Error Handling

### Common Error Responses

#### 401 Unauthorized
```json
{
  "detail": "Not authenticated"
}
```

#### 404 Not Found
```json
{
  "detail": "Transaction not found"
}
```

#### 500 Internal Server Error
```json
{
  "success": false,
  "data": {
    "error": "Error message",
    "model_available": false
  }
}
```

---

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=test@example.com&password=testpassword"
```

### Analyze Transaction
```bash
curl -X POST http://localhost:8000/api/analyze/transaction \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"transaction_id": "TXN001"}'
```

### Get Transactions
```bash
curl http://localhost:8000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN"
```
