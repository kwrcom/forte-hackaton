/**
 * Пример React компонента для анализа транзакций с ML
 * 
 * Этот компонент демонстрирует, как использовать API для анализа транзакций
 */

'use client';

import { useState } from 'react';
import { analyzeTransaction, type Transaction, type TransactionAnalysisResult } from '@/lib/api-service';

interface TransactionAnalyzerProps {
    transaction: Transaction;
    onAnalysisComplete?: (result: TransactionAnalysisResult) => void;
}

export default function TransactionAnalyzer({ transaction, onAnalysisComplete }: TransactionAnalyzerProps) {
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<TransactionAnalysisResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    /**
     * Обработчик анализа транзакции
     * Вызывает ML модель через API и обновляет UI
     */
    const handleAnalyze = async () => {
        setAnalyzing(true);
        setError(null);

        try {
            // Вызов API для анализа транзакции
            const analysisResult = await analyzeTransaction(transaction.id);

            setResult(analysisResult);

            // Callback для родительского компонента
            if (onAnalysisComplete) {
                onAnalysisComplete(analysisResult);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Analysis failed');
            console.error('Error analyzing transaction:', err);
        } finally {
            setAnalyzing(false);
        }
    };

    /**
     * Получение цвета для risk score
     */
    const getRiskColor = (score: number) => {
        if (score < 30) return 'text-green-600';
        if (score < 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    /**
     * Получение иконки для статуса
     */
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'safe':
                return '✓';
            case 'suspicious':
                return '⚠';
            case 'fraud':
                return '✗';
            default:
                return '?';
        }
    };

    return (
        <div className="transaction-analyzer">
            {/* Кнопка анализа */}
            <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className={`
          px-4 py-2 rounded-lg font-medium transition-all
          ${analyzing
                        ? 'bg-gray-300 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }
        `}
            >
                {analyzing ? (
                    <>
                        <span className="inline-block animate-spin mr-2">⟳</span>
                        Analyzing...
                    </>
                ) : (
                    <>
                        <span className="mr-2">🤖</span>
                        Analyze with AI
                    </>
                )}
            </button>

            {/* Результаты анализа */}
            {result && (
                <div className="mt-4 p-4 bg-white rounded-lg shadow-md border border-gray-200">
                    <h3 className="font-semibold text-lg mb-3">Analysis Results</h3>

                    <div className="space-y-2">
                        {/* Статус */}
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Status:</span>
                            <span className={`font-semibold ${getRiskColor(result.data.risk_score)}`}>
                                {getStatusIcon(result.data.status)} {result.data.status.toUpperCase()}
                            </span>
                        </div>

                        {/* Risk Score */}
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Risk Score:</span>
                            <span className={`font-semibold ${getRiskColor(result.data.risk_score)}`}>
                                {result.data.risk_score.toFixed(1)}%
                            </span>
                        </div>

                        {/* Confidence */}
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Confidence:</span>
                            <span className="font-medium">
                                {(result.data.confidence * 100).toFixed(1)}%
                            </span>
                        </div>

                        {/* Model Status */}
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">ML Model:</span>
                            <span className={result.data.model_available ? 'text-green-600' : 'text-red-600'}>
                                {result.data.model_available ? '✓ Active' : '✗ Unavailable'}
                            </span>
                        </div>
                    </div>

                    {/* Risk Score Bar */}
                    <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className={`h-2 rounded-full transition-all duration-500 ${result.data.risk_score < 30
                                        ? 'bg-green-500'
                                        : result.data.risk_score < 70
                                            ? 'bg-yellow-500'
                                            : 'bg-red-500'
                                    }`}
                                style={{ width: `${result.data.risk_score}%` }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Ошибка */}
            {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600">
                        <span className="font-semibold">Error:</span> {error}
                    </p>
                </div>
            )}
        </div>
    );
}

/**
 * Пример использования в списке транзакций
 */
export function TransactionListExample() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const handleAnalysisComplete = (result: TransactionAnalysisResult) => {
        // Обновление транзакции в списке после анализа
        setTransactions(prev =>
            prev.map(tx =>
                tx.id === result.data.transaction_id
                    ? {
                        ...tx,
                        risk_score: result.data.risk_score,
                        status: result.data.status,
                    }
                    : tx
            )
        );
    };

    return (
        <div className="space-y-4">
            {transactions.map(transaction => (
                <div key={transaction.id} className="p-4 bg-white rounded-lg shadow">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{transaction.sender} → {transaction.receiver}</p>
                            <p className="text-gray-600">${transaction.amount.toFixed(2)}</p>
                        </div>

                        <TransactionAnalyzer
                            transaction={transaction}
                            onAnalysisComplete={handleAnalysisComplete}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
