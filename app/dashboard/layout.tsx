import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { Toaster } from "@/components/ui/toast";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <SidebarProvider>
            <DashboardSidebar />

            <SidebarInset>
                <SidebarTrigger />
                {children}
                <Toaster />
            </SidebarInset>
        </SidebarProvider>
    );
};

export default DashboardLayout;
