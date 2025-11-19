"use client"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { useState } from "react"

export function NotificationCenter() {
    const [notifications, setNotifications] = useState([
        { id: 1, title: "High Risk Transaction", desc: "Transaction #8832 flagged as fraud.", time: "2m ago", unread: true },
        { id: 2, title: "System Update", desc: "AI Model v2.2 deployed successfully.", time: "1h ago", unread: false },
        { id: 3, title: "New User", desc: "Admin user 'Sarah' added to the team.", time: "3h ago", unread: false },
    ])

    const unreadCount = notifications.filter(n => n.unread).length

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 h-2 w-2 bg-red-600 rounded-full animate-pulse" />
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((n) => (
                    <DropdownMenuItem key={n.id} className="flex flex-col items-start p-3 cursor-pointer">
                        <div className="flex justify-between w-full">
                            <span className={`font-medium ${n.unread ? 'text-blue-600' : ''}`}>{n.title}</span>
                            <span className="text-xs text-muted-foreground">{n.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {n.desc}
                        </p>
                    </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center text-blue-600 font-medium">
                    View all notifications
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
