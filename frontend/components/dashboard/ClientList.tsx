import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const CLIENTS = [
    { name: "Alice Smith", email: "alice@example.com", risk: "Low", avatar: "AS" },
    { name: "Bob Jones", email: "bob@example.com", risk: "High", avatar: "BJ" },
    { name: "Charlie Day", email: "charlie@example.com", risk: "Medium", avatar: "CD" },
    { name: "Diana Prince", email: "diana@example.com", risk: "Low", avatar: "DP" },
    { name: "Evan Wright", email: "evan@example.com", risk: "Critical", avatar: "EW" },
]

export function ClientList() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Recent Clients</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {CLIENTS.map((client, i) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Avatar>
                                    <AvatarFallback>{client.avatar}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-sm font-medium leading-none">{client.name}</p>
                                    <p className="text-sm text-muted-foreground">{client.email}</p>
                                </div>
                            </div>
                            <div className={`text-xs font-bold px-2 py-1 rounded-full ${client.risk === 'Critical' ? 'bg-red-100 text-red-700' :
                                    client.risk === 'High' ? 'bg-orange-100 text-orange-700' :
                                        client.risk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-green-100 text-green-700'
                                }`}>
                                {client.risk}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
