"use client"

import { StatsCards } from "@/components/dashboard/StatsCards"
import { TransactionTable } from "@/components/dashboard/TransactionTable"
import { ClientList } from "@/components/dashboard/ClientList"
import { FraudCheckControl } from "@/components/dashboard/FraudCheckControl"
import { useRealTimeTransactions } from "@/hooks/useRealTimeTransactions"
import dynamic from "next/dynamic"

// Dynamically import Map to avoid SSR issues with Leaflet
const TransactionMap = dynamic(() => import("@/components/dashboard/TransactionMap"), {
    ssr: false,
    loading: () => <div className="h-[400px] w-full bg-gray-100 animate-pulse rounded-lg"></div>
})

export default function DashboardPage() {
    const { transactions, stats } = useRealTimeTransactions()

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Overview</h2>
                <p className="text-muted-foreground">Real-time fraud monitoring and transaction analysis.</p>
            </div>

            {/* Stats Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCards stats={stats} />
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">

                {/* Left Column: Map & Transactions (Span 5) */}
                <div className="col-span-5 space-y-4">
                    {/* Map Section */}
                    <div className="h-[400px] w-full bg-white rounded-lg border shadow-sm p-1">
                        <TransactionMap transactions={transactions} />
                    </div>

                    {/* Transactions Table */}
                    <div className="bg-white rounded-lg border shadow-sm p-4">
                        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
                        <TransactionTable transactions={transactions} />
                    </div>
                </div>

                {/* Right Column: Controls & Clients (Span 2) */}
                <div className="col-span-2 space-y-4">
                    <FraudCheckControl />
                    <ClientList />
                </div>
            </div>
        </div>
    )
}
