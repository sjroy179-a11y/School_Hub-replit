import { Link, useLocation } from "wouter";
import { Book, LayoutDashboard, GraduationCap, DollarSign, Users, BookOpen, Calendar, ShieldAlert, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/diary", label: "Digital Diary", icon: Book },
    { href: "/syllabus", label: "Syllabus Tracker", icon: GraduationCap },
    { href: "/fees", label: "Fee Status", icon: DollarSign },
    { href: "/teachers", label: "Teacher Contact", icon: Users },
    { href: "/notebooks", label: "Notebooks", icon: BookOpen },
    { href: "/attendance", label: "Attendance & Notices", icon: Calendar },
  ];

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r bg-card flex flex-col shrink-0">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-primary flex items-center gap-2">
            <GraduationCap className="h-6 w-6" />
            SchoolPortal
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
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
            data-testid="button-toggle-theme"
            className="flex w-full items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Toggle Theme
          </button>
          <Link
            href="/admin"
            data-testid="nav-admin-portal"
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <ShieldAlert className="h-4 w-4" />
            Admin Portal
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-muted/30">
        {children}
      </main>
    </div>
  );
}
