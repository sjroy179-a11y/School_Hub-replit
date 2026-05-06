import { Link, useLocation } from "wouter";
import { Book, LayoutDashboard, GraduationCap, DollarSign, Users, BookOpen, Calendar, ShieldAlert, Moon, Sun, UserCircle } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useSchool } from "@/context/SchoolContext";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const { profile } = useSchool();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/diary", label: "Digital Diary", icon: Book },
    { href: "/syllabus", label: "Syllabus Tracker", icon: GraduationCap },
    { href: "/fees", label: "Fee Status", icon: DollarSign },
    { href: "/teachers", label: "Teacher Contact", icon: Users },
    { href: "/notebooks", label: "Notebooks", icon: BookOpen },
    { href: "/attendance", label: "Attendance & Notices", icon: Calendar },
  ];

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r bg-card flex flex-col shrink-0">
        {/* App header */}
        <div className="p-5 border-b">
          <h1 className="text-lg font-bold text-primary flex items-center gap-2">
            <GraduationCap className="h-5 w-5 shrink-0" />
            SchoolPortal
          </h1>
        </div>

        {/* Student profile card */}
        <Link
          href="/profile"
          data-testid="nav-student-profile"
          className={`flex items-center gap-3 mx-3 mt-3 px-3 py-3 rounded-lg border transition-colors ${location === "/profile" ? "border-primary/30 bg-primary/5" : "border-border hover:bg-accent/60"}`}
        >
          {profile.photo ? (
            <img
              src={profile.photo}
              alt="Student"
              className="h-9 w-9 rounded-full object-cover shrink-0 ring-2 ring-primary/20"
            />
          ) : (
            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 ring-2 ring-primary/20">
              {initials ? (
                <span className="text-sm font-bold text-primary">{initials}</span>
              ) : (
                <UserCircle className="h-5 w-5 text-primary/50" />
              )}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {profile.name || "Set your name"}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {profile.className && profile.section
                ? `${profile.className} — Sec ${profile.section}`
                : profile.className || "Tap to edit profile"}
            </p>
          </div>
        </Link>

        {/* Main nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto mt-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm ${location === item.href ? "bg-primary text-primary-foreground font-medium" : "hover:bg-accent text-muted-foreground hover:text-foreground"}`}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom controls */}
        <div className="p-3 border-t space-y-0.5">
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
