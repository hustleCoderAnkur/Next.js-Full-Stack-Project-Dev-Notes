export default function PageContainer({ children }: { children: React.ReactNode }) {
    return (
        <main
            className="animate-fade-in"
            style={{
                padding: "32px 36px",
                maxWidth: "1200px",
                width: "100%",
            }}
        >
            {children}
        </main>
    );
}