"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import {
    User,
    Bell,
    Shield,
    CreditCard,
    Monitor,
    Key,
    Mail
} from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const sidebarNavItems = [
    {
        title: "Profile",
        icon: User,
        id: "profile"
    },
    {
        title: "Account",
        icon: CreditCard,
        id: "account"
    },
    {
        title: "Appearance",
        icon: Monitor,
        id: "appearance"
    },
    {
        title: "Notifications",
        icon: Bell,
        id: "notifications"
    },
    {
        title: "Security & Fraud",
        icon: Shield,
        id: "security"
    },
]

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile")

    return (
        <div className="space-y-6 pb-16">
            <div className="space-y-0.5">
                <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
                <p className="text-muted-foreground">
                    Manage your account settings and set e-mail preferences.
                </p>
            </div>
            <Separator className="my-6" />
            <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
                <aside className="-mx-4 lg:w-1/5">
                    <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1">
                        {sidebarNavItems.map((item) => (
                            <Button
                                key={item.id}
                                variant="ghost"
                                className={cn(
                                    "justify-start hover:bg-gray-100",
                                    activeTab === item.id ? "bg-gray-100 hover:bg-gray-100" : ""
                                )}
                                onClick={() => setActiveTab(item.id)}
                            >
                                <item.icon className="mr-2 h-4 w-4" />
                                {item.title}
                            </Button>
                        ))}
                    </nav>
                </aside>
                <div className="flex-1 lg:max-w-2xl">
                    {activeTab === "profile" && <ProfileSettings />}
                    {activeTab === "notifications" && <NotificationSettings />}
                    {activeTab === "security" && <SecuritySettings />}
                    {/* Placeholders for other tabs */}
                    {(activeTab === "account" || activeTab === "appearance") && (
                        <div className="text-center py-10 text-muted-foreground">
                            This section is under construction.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

function ProfileSettings() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Profile</h3>
                <p className="text-sm text-muted-foreground">
                    This is how others will see you on the site.
                </p>
            </div>
            <Separator />
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label>Username</Label>
                    <Input defaultValue="admin_user" />
                    <p className="text-[0.8rem] text-muted-foreground">
                        This is your public display name.
                    </p>
                </div>
                <div className="space-y-2">
                    <Label>Email</Label>
                    <div className="flex gap-2">
                        <Input defaultValue="admin@example.com" />
                        <Button variant="outline" size="icon"><Mail className="h-4 w-4" /></Button>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Bio</Label>
                    <Input className="h-20" placeholder="Tell us about yourself" />
                </div>
                <Button>Update profile</Button>
            </div>
        </div>
    )
}

function NotificationSettings() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Notifications</h3>
                <p className="text-sm text-muted-foreground">
                    Configure how you receive alerts.
                </p>
            </div>
            <Separator />
            <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label className="text-base">Fraud Alerts</Label>
                        <p className="text-sm text-muted-foreground">
                            Receive emails when high-risk transactions are detected.
                        </p>
                    </div>
                    <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                        <Label className="text-base">Weekly Reports</Label>
                        <p className="text-sm text-muted-foreground">
                            Receive a weekly summary of transaction volume and risks.
                        </p>
                    </div>
                    <Switch />
                </div>
            </div>
        </div>
    )
}

function SecuritySettings() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Security & Fraud</h3>
                <p className="text-sm text-muted-foreground">
                    Manage API keys and security thresholds.
                </p>
            </div>
            <Separator />
            <div className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="api-key">API Key</Label>
                    <div className="flex gap-2">
                        <Input id="api-key" value="sk_live_xxxxxxxxxxxxxxxxxxxxx" readOnly className="font-mono" />
                        <Button variant="outline" size="icon"><Key className="h-4 w-4" /></Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Your secret API key for the fraud detection endpoint.
                    </p>
                </div>
                <Button variant="destructive">Regenerate Key</Button>

                <div className="pt-4">
                    <Label>Risk Threshold</Label>
                    <div className="flex items-center gap-4 mt-2">
                        <Input type="number" defaultValue="85" className="w-20" />
                        <span className="text-sm text-muted-foreground">% (Transactions above this score are auto-flagged)</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
