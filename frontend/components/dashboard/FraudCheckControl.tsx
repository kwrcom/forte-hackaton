"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldAlert, Loader2 } from "lucide-react"
import { useState } from "react"

export function FraudCheckControl() {
    const [isChecking, setIsChecking] = useState(false)
    const [lastCheck, setLastCheck] = useState<Date | null>(null)

    const handleCheck = () => {
        setIsChecking(true)
        // Simulate AI check
        setTimeout(() => {
            setIsChecking(false)
            setLastCheck(new Date())
        }, 2000)
    }

    return (
        <Card className="bg-blue-50 border-blue-100">
            <CardHeader>
                <CardTitle className="text-blue-900 flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5" />
                    AI Fraud Check
                </CardTitle>
                <CardDescription className="text-blue-700">
                    Manually trigger a deep scan of recent transactions using our ML model.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    size="lg"
                    onClick={handleCheck}
                    disabled={isChecking}
                >
                    {isChecking ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Scanning...
                        </>
                    ) : (
                        "Run Risk Analysis"
                    )}
                </Button>
                {lastCheck && (
                    <p className="text-xs text-blue-600 mt-3 text-center">
                        Last scan: {lastCheck.toLocaleTimeString()}
                    </p>
                )}
            </CardContent>
        </Card>
    )
}
