'use client'

import { usePathname } from "next/navigation";
import { AuthProvider } from "@/components/auth/auth-context";
import { AuthGuard } from "@/components/auth/auth-guard";
import { FilterProvider } from "@/components/filters/filter-context";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { SidebarNav } from "@/components/layout/sidebar-nav";

interface ClientLayoutProps {
  children: React.ReactNode;
  fontClasses: string;
}

export function ClientLayout({ children, fontClasses }: ClientLayoutProps) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <body className={`${fontClasses} antialiased bg-background`}>
      <AuthProvider>
        <FilterProvider>
          {isLoginPage ? (
            <main className="flex-1">
              {children}
            </main>
          ) : (
            <AuthGuard>
              <SidebarNav />
              <div className="flex flex-col min-h-screen md:pl-64">
                <main className="flex-1 pb-[calc(7rem+env(safe-area-inset-bottom,0px))] md:pb-0">
                  {children}
                </main>
              </div>
              <MobileBottomNav />
            </AuthGuard>
          )}
        </FilterProvider>
      </AuthProvider>
    </body>
  );
}
