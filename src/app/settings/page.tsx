"use client";

import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function SettingsPage() {
    const [notifications, setNotifications] = useState(true);
    const [saved, setSaved] = useState(false);

    function handleSave() {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    }

    return (
        <PageContainer>
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>Settings</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>Manage your account preferences</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "600px" }}>
                {/* Profile */}
                <Card>
                    <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px" }}>Profile</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        <Input label="Name" defaultValue="Ankur" placeholder="Your name" />
                        <Input label="Email" defaultValue="ankur@example.com" placeholder="Email" />
                        <Button onClick={handleSave}>{saved ? "✓ Saved" : "Save Changes"}</Button>
                    </div>
                </Card>

                {/* Preferences */}
                <Card>
                    <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px" }}>Preferences</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600" }}>Notifications</div>
                            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>Receive activity alerts</div>
                        </div>
                        <div
                            onClick={() => setNotifications(!notifications)}
                            style={{
                                width: "44px", height: "24px",
                                background: notifications ? "var(--white)" : "var(--bg-hover)",
                                borderRadius: "12px",
                                cursor: "pointer",
                                position: "relative",
                                transition: "background 0.2s",
                                border: "1px solid var(--border)",
                            }}
                        >
                            <div style={{
                                width: "18px", height: "18px",
                                background: notifications ? "var(--bg-primary)" : "var(--text-muted)",
                                borderRadius: "50%",
                                position: "absolute",
                                top: "2px",
                                left: notifications ? "22px" : "2px",
                                transition: "left 0.2s",
                            }} />
                        </div>
                    </div>
                </Card>

                {/* Danger Zone */}
                <Card style={{ border: "1px solid #331111" }}>
                    <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "8px", color: "#ff4444" }}>Danger Zone</div>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "16px" }}>
                        Permanently delete your account and all data.
                    </p>
                    <Button variant="danger">Delete Account</Button>
                </Card>
            </div>
        </PageContainer>
    );
}