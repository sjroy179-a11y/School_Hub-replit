import { Link, useLocation } from "wouter";
import { LayoutDashboard, Book, BookOpen, DollarSign, Bell, LogOut, Moon, Sun } from "lucide-react";
import { useSchool } from "@/context/SchoolContext";
import { useTheme } from "@/components/ThemeProvider";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { setIsAdmin } = useSchool();
  const { theme, setTheme } = useTheme();

  const navItems = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/homework", label: "Manage Homework", icon: Book },
    { href: "/admin/notebooks", label: "Manage Notebooks", icon: BookOpen },
    { href: "/admin/fees", label: "Manage Fees", icon: DollarSign },
    { href: "/admin/notices", label: "Post Notices", icon: Bell },
  ];

  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem("admin_session");
    setLocation("/admin/login");
  };

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r bg-card flex flex-col shrink-0">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-primary flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5" />
            Admin Portal
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Staff only</p>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-testid={`admin-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm ${location === item.href ? 'bg-primary text-primary-foreground font-medium' : 'hover:bg-accent text-muted-foreground hover:text-foreground'}`}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t space-y-1">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            data-testid="button-admin-toggle-theme"
            className="flex w-full items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Toggle Theme
          </button>
          <button
            onClick={handleLogout}
            data-testid="button-admin-logout"
            className="flex w-full items-center gap-3 px-3 py-2 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors text-sm"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-muted/30">
        {children}
      </main>
    </div>
  );
}
