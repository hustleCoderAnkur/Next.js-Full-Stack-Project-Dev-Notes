import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { INote } from "@/types/note";
import { formatDate } from "@/lib/utils";

export default function ActivityCard({ notes }: { notes: INote[] }) {
    return (
        <Card>
            <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px" }}>
                Recent Activity
            </div>
            {notes.length === 0 && (
                <div style={{ color: "var(--text-muted)", fontSize: "13px" }}>No recent notes</div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {notes.slice(0, 5).map((note) => (
                    <div
                        key={note._id}
                        className="dn-table-row"
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "10px 0",
                            borderBottom: "1px solid var(--border)",
                        }}
                    >
                        <div>
                            <div style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-primary)" }}>
                                {note.title}
                            </div>
                            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                                {formatDate(note.createdAt)}
                            </div>
                        </div>
                        <Badge label={note.status} />
                    </div>
                ))}
            </div>
        </Card>
    );
}