"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Scissors,
  Clock,
  Settings,
  LogOut,
  Scissors as ScissorsIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/agendamentos", label: "Agendamentos", icon: CalendarDays },
  { href: "/dashboard/barbeiros", label: "Barbeiros", icon: Users },
  { href: "/dashboard/servicos", label: "Serviços", icon: Scissors },
  { href: "/dashboard/horarios", label: "Horários", icon: Clock },
  { href: "/dashboard/configuracoes", label: "Configurações", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside className="w-64 min-h-screen bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-[#2A2A2A]">
        <div className="flex items-center gap-2">
          <ScissorsIcon className="h-6 w-6 text-[#D4A843]" />
          <span className="font-heading text-xl font-bold text-white">
            BarberBook
          </span>
        </div>
        {session && (
          <p className="text-xs text-gray-500 mt-1 truncate">
            {session.user?.name}
          </p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-[#D4A843]/10 text-[#D4A843] font-medium"
                  : "text-gray-400 hover:text-white hover:bg-[#2A2A2A]"
              )}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#2A2A2A]">
        {session?.slug && (
          <Link
            href={`/${session.slug}`}
            target="_blank"
            className="block text-xs text-gray-500 hover:text-[#D4A843] mb-3 truncate transition-colors"
          >
            /{session.slug} ↗
          </Link>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-gray-400 hover:text-white hover:bg-[#2A2A2A]"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sair
        </Button>
      </div>
    </aside>
  );
}
