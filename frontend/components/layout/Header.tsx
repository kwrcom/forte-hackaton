"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { NotificationCenter } from "@/components/layout/NotificationCenter"

export function Header() {
    return (
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 md:px-8 sticky top-0 z-30">
            <div className="flex items-center">
                {/* Placeholder for breadcrumbs or page title if needed */}
                <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100 md:ml-0 ml-10">Dashboard</h1>
            </div>

            <div className="flex items-center space-x-4">
                <ThemeToggle />
                <NotificationCenter />
                <div className="flex items-center space-x-3 border-l border-gray-200 pl-4 dark:border-gray-700">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Admin User</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Security Analyst</p>
                    </div>
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </header>
    )
}
