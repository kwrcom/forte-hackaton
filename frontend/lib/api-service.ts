/**
 * API Service для взаимодействия с backend fraud detection
 * 
 * Этот файл содержит все функции для работы с ML endpoints
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Получение JWT токена из localStorage
 */
function getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('token');
    }
    return null;
}

/**
 * Базовая функция для fetch запросов с авторизацией
 */
async function fetchWithAuth(url: string, options: RequestInit = {}) {
    const token = getAuthToken();

    const headers = {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(error.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
}

// ==================== Types ====================

export interface Transaction {
    id: string;
    amount: number;
    currency: string;
    sender: string;
    receiver: string;
    timestamp: string;
    status: 'safe' | 'suspicious' | 'fraud';
    risk_score: number;
    lat: number;
    lng: number;
    city: string;
}

export interface Client {
    id: number;
    name: string;
    email: string;
    risk_profile: 'Low' | 'Medium' | 'High' | 'Critical';
    avatar?: string;
    created_at: string;
}

export interface TransactionAnalysisResult {
    success: boolean;
    data: {
        transaction_id: string;
        risk_score: number;
        status: 'safe' | 'suspicious' | 'fraud';
        confidence: number;
        model_available: boolean;
    };
    message: string;
}

export interface ClientAnalysisResult {
    success: boolean;
    data: {
        client_id: number;
        risk_profile: 'Low' | 'Medium' | 'High' | 'Critical';
        risk_score: number;
        confidence: number;
        model_available: boolean;
    };
    message: string;
}

// ==================== API Functions ====================

/**
 * Получение списка транзакций
 */
export async function getTransactions(): Promise<Transaction[]> {
    return fetchWithAuth('/api/transactions');
}

/**
 * Получение списка клиентов
 */
export async function getClients(): Promise<Client[]> {
    return fetchWithAuth('/api/clients');
}

/**
 * Анализ транзакции с помощью ML модели
 * 
 * @param transactionId - ID транзакции для анализа
 * @returns Результат анализа с risk_score и status
 */
export async function analyzeTransaction(
    transactionId: string
): Promise<TransactionAnalysisResult> {
    return fetchWithAuth('/api/analyze/transaction', {
        method: 'POST',
        body: JSON.stringify({ transaction_id: transactionId }),
    });
}

/**
 * Анализ клиента с помощью ML модели
 * 
 * @param clientId - ID клиента для анализа
 * @returns Результат анализа с risk_profile
 */
export async function analyzeClient(
    clientId: number
): Promise<ClientAnalysisResult> {
    return fetchWithAuth('/api/analyze/client', {
        method: 'POST',
        body: JSON.stringify({ client_id: clientId }),
    });
}

/**
 * Получение результатов анализа транзакции
 * 
 * @param transactionId - ID транзакции
 * @returns Информация о транзакции с результатами анализа
 */
export async function getTransactionAnalysis(transactionId: string) {
    return fetchWithAuth(`/api/analyze/transaction/${transactionId}`);
}

/**
 * Пакетный анализ всех транзакций
 * 
 * @returns Количество проанализированных транзакций
 */
export async function analyzeBatchTransactions() {
    return fetchWithAuth('/api/analyze/batch/transactions', {
        method: 'POST',
    });
}

/**
 * Авторизация пользователя
 * 
 * @param email - Email пользователя
 * @param password - Пароль
 * @returns JWT токен
 */
export async function login(email: string, password: string) {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error('Login failed');
    }

    const data = await response.json();

    // Сохранение токена в localStorage
    if (typeof window !== 'undefined') {
        localStorage.setItem('token', data.access_token);
    }

    return data;
}

/**
 * Регистрация нового пользователя
 * 
 * @param email - Email
 * @param password - Пароль
 * @param fullName - Полное имя (опционально)
 */
export async function register(email: string, password: string, fullName?: string) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email,
            password,
            full_name: fullName,
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Registration failed');
    }

    return response.json();
}

/**
 * Выход из системы
 */
export function logout() {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
    }
}

/**
 * Проверка авторизации
 */
export function isAuthenticated(): boolean {
    return getAuthToken() !== null;
}
