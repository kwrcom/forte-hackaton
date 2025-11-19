import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Transaction } from "@/hooks/useRealTimeTransactions"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Loader2, ShieldQuestion } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

interface TransactionTableProps {
    transactions: Transaction[]
}

export function TransactionTable({ transactions }: TransactionTableProps) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Sender</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Risk Score</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((tx) => (
                        <TableRow key={tx.id}>
                            <TableCell className="font-medium">
                                <Link href={`/dashboard/transaction/${tx.id}`} className="hover:underline text-blue-600">
                                    {tx.id}
                                </Link>
                            </TableCell>
                            <TableCell>{format(tx.timestamp, 'HH:mm:ss')}</TableCell>
                            <TableCell>{tx.sender}</TableCell>
                            <TableCell>${tx.amount.toLocaleString()}</TableCell>
                            <TableCell>{tx.location.city}</TableCell>
                            <TableCell>
                                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                                    <div
                                        className={`h-2.5 rounded-full ${tx.riskScore > 80 ? 'bg-red-600' : tx.riskScore > 50 ? 'bg-yellow-400' : 'bg-green-500'
                                            }`}
                                        style={{ width: `${tx.riskScore}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs text-muted-foreground">{tx.riskScore.toFixed(1)}%</span>
                            </TableCell>
                            <TableCell>
                                <Badge
                                    variant={tx.status === 'fraud' ? 'destructive' : tx.status === 'suspicious' ? 'secondary' : 'outline'}
                                    className={tx.status === 'safe' ? 'bg-green-100 text-green-800 border-green-200' : ''}
                                >
                                    {tx.status.toUpperCase()}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                <CheckRiskButton />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

function CheckRiskButton() {
    const [checking, setChecking] = useState(false)
    const [checked, setChecked] = useState(false)

    const handleCheck = () => {
        setChecking(true)
        setTimeout(() => {
            setChecking(false)
            setChecked(true)
        }, 1500)
    }

    if (checked) {
        return <span className="text-xs text-green-600 font-medium">Verified</span>
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            className="h-8 text-blue-600 hover:text-blue-800 hover:bg-blue-50"
            onClick={handleCheck}
            disabled={checking}
        >
            {checking ? (
                <Loader2 className="h-3 w-3 animate-spin mr-1" />
            ) : (
                <ShieldQuestion className="h-3 w-3 mr-1" />
            )}
            {checking ? "Checking" : "Check Risk"}
        </Button>
    )
}
