"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MapPin, Shield, Smartphone, User } from "lucide-react"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

export default function TransactionDetailsPage() {
    const params = useParams()
    const id = params.id as string

    // Mock data for demonstration
    const transaction = {
        id: id,
        amount: 4500.00,
        currency: "USD",
        status: "suspicious",
        riskScore: 78,
        timestamp: new Date().toISOString(),
        sender: {
            name: "John Doe",
            id: "user_123",
            email: "john@example.com",
            ip: "192.168.1.1",
            device: "iPhone 13 Pro (iOS 16.2)"
        },
        receiver: {
            name: "Crypto Exchange LLC",
            id: "merch_999",
            location: "Singapore"
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Transaction Details</h2>
                    <p className="text-muted-foreground">Case ID: {id}</p>
                </div>
                <div className="ml-auto">
                    <Badge
                        variant={transaction.status === 'fraud' ? 'destructive' : 'secondary'}
                        className="text-lg px-4 py-1"
                    >
                        {transaction.status.toUpperCase()}
                    </Badge>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Main Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            Risk Analysis
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">Risk Score</span>
                            <span className="text-2xl font-bold text-orange-500">{transaction.riskScore}/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700">
                            <div
                                className="bg-orange-500 h-4 rounded-full"
                                style={{ width: `${transaction.riskScore}%` }}
                            ></div>
                        </div>
                        <div className="space-y-2 pt-4">
                            <p className="text-sm font-medium">Flagged Rules:</p>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Large amount for new device</li>
                                <li>Location mismatch (IP vs GPS)</li>
                                <li>High velocity transfer</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>

                {/* Sender Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            Sender Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Name</p>
                                <p className="font-medium">{transaction.sender.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">User ID</p>
                                <p className="font-medium">{transaction.sender.id}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Email</p>
                                <p className="font-medium">{transaction.sender.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">IP Address</p>
                                <p className="font-medium font-mono">{transaction.sender.ip}</p>
                            </div>
                        </div>
                        <Separator />
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Smartphone className="h-4 w-4" />
                            {transaction.sender.device}
                        </div>
                    </CardContent>
                </Card>

                {/* Location/Receiver */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MapPin className="h-5 w-5" />
                            Destination & Flow
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Sender</p>
                                <p className="font-bold">{transaction.sender.name}</p>
                                <p className="text-xs text-gray-500">New York, USA</p>
                            </div>
                            <div className="flex-1 border-t-2 border-dashed border-gray-300 mx-4 relative">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 px-2 text-xs font-bold">
                                    ${transaction.amount.toLocaleString()}
                                </div>
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Receiver</p>
                                <p className="font-bold">{transaction.receiver.name}</p>
                                <p className="text-xs text-gray-500">{transaction.receiver.location}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
