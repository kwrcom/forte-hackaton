"use client"

import { useState, useEffect } from "react"
import api from "@/lib/api"

export type TransactionStatus = "safe" | "suspicious" | "fraud"

export interface Transaction {
    id: string
    amount: number
    currency: string
    sender: string
    receiver: string
    timestamp: Date
    status: TransactionStatus
    riskScore: number
    location: {
        lat: number
        lng: number
        city: string
    }
}

export function useRealTimeTransactions() {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [stats, setStats] = useState({
        total: 0,
        fraud: 0,
        volume: 0,
    })

    const fetchTransactions = async () => {
        try {
            const response = await api.get<any[]>('/api/transactions')

            // Map backend model to frontend model if needed
            const mappedTransactions: Transaction[] = response.data.map(tx => ({
                id: tx.id,
                amount: tx.amount,
                currency: tx.currency,
                sender: tx.sender,
                receiver: tx.receiver,
                timestamp: new Date(tx.timestamp),
                status: tx.status as TransactionStatus,
                riskScore: tx.risk_score, // Note snake_case from backend
                location: {
                    lat: tx.lat,
                    lng: tx.lng,
                    city: tx.city
                }
            }))

            setTransactions(mappedTransactions)
            updateStats(mappedTransactions)
        } catch (error) {
            console.error("Failed to fetch transactions", error)
        }
    }

    useEffect(() => {
        fetchTransactions()

        const interval = setInterval(() => {
            fetchTransactions()
        }, 3000) // Poll every 3 seconds

        return () => clearInterval(interval)
    }, [])

    const updateStats = (txs: Transaction[]) => {
        setStats({
            total: txs.length,
            fraud: txs.filter(t => t.status === "fraud").length,
            volume: txs.reduce((acc, curr) => acc + curr.amount, 0)
        })
    }

    return { transactions, stats }
}
