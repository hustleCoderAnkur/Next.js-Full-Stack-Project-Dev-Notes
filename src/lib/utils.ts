export function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export function cn(...classes: (string | undefined | false | null)[]): string {
    return classes.filter(Boolean).join(" ");
}

export function getStatusColor(status: string): string {
    switch (status) {
        case "active": return "bg-white text-black";
        case "completed": return "bg-[#1a1a1a] text-[#888] border border-[#333]";
        case "archived": return "bg-[#111] text-[#555] border border-[#222]";
        default: return "bg-[#1a1a1a] text-[#888]";
    }
}