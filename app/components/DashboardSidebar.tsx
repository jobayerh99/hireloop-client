import { Plus } from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"

const mentItemsByRole = {
    seeker: [

    ],
    recruiter: [

    ],
    admin: [

    ]
}

export function DashboardSidebar() {

    const { data: session, isPending } = useSession()
    const role = session?.user?.role || "seeker";

    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup />
                <SidebarGroup />
                <SidebarGroup>
                    <SidebarMenu>
                        {
                            // mentItemsByRole[role].map((iteam) => (
                            //     <SidebarMenuItem key={iteam.id}>
                            //         <SidebarMenuButton render={<a href={iteam.url} />}>
                            //             <iteam.icon />
                            //             <span>{iteam.name}</span>
                            //         </SidebarMenuButton>
                            //     </SidebarMenuItem>
                            // ))
                        }
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}