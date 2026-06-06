import {
    LayoutDashboard,
    FileText,
    PlusSquare,
    BarChart2,
    Settings,
    Info,
} from "lucide-react";

export const SIDEBAR_LINKS = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
    { label: "Notes", href: "/notes", icon: FileText },
    { label: "Create", href: "/notes/create", icon: PlusSquare },
    { label: "Analytics", href: "/analytics", icon: BarChart2 },
    { label: "Settings", href: "/settings", icon: Settings },
    { label: "About", href: "/about", icon: Info },
];