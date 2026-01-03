import AdminSidebar from "./_components/AdminSidebar";
import AdminTopbar from "./_components/AdminTopbar";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background">
            <AdminSidebar />
            <div className="pl-64 flex flex-col min-h-screen">
                <AdminTopbar />
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
