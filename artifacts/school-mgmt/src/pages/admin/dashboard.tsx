import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LayoutDashboard, Book, BookOpen, DollarSign, Bell, Clock } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const { homework, notebooks, fees, notices } = useSchool();

  const pendingFees = fees.transactions.filter((t) => t.status === "pending");
  const needsAttn = notebooks.filter((n) => n.status === "Needs Attention");
  const recentHw = [...homework].sort((a, b) => b.postedDate.localeCompare(a.postedDate)).slice(0, 5);
  const recentNotices = [...notices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  const stats = [
    { label: "Homework Entries", value: homework.length, icon: Book, href: "/admin/homework", color: "text-blue-500" },
    { label: "Pending Fees", value: pendingFees.length, icon: DollarSign, href: "/admin/fees", color: "text-red-500" },
    { label: "Notebooks Flagged", value: needsAttn.length, icon: BookOpen, href: "/admin/notebooks", color: "text-amber-500" },
    { label: "Notices Posted", value: notices.length, icon: Bell, href: "/admin/notices", color: "text-green-500" },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <LayoutDashboard className="h-8 w-8 text-primary" />
          Admin Overview
        </h1>
        <p className="text-muted-foreground mt-1">Manage the school portal from one place</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card data-testid={`card-admin-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`} className="cursor-pointer hover:border-primary transition-colors">
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-medium text-muted-foreground">{s.label}</CardTitle>
                <s.icon className={`h-4 w-4 ${s.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{s.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Recent Homework
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentHw.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No homework added yet</p>
            ) : recentHw.map((hw) => (
              <div key={hw.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/30">
                <Book className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{hw.description}</p>
                  <p className="text-xs text-muted-foreground">{hw.subject} — Due {new Date(hw.dueDate).toLocaleDateString("en-IN")}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              Recent Notices
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentNotices.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No notices posted yet</p>
            ) : recentNotices.map((n) => (
              <div key={n.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/30">
                <Bell className="h-4 w-4 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{n.title}</p>
                  <p className="text-xs text-muted-foreground">{new Date(n.date).toLocaleDateString("en-IN")}</p>
                </div>
                <Badge variant="secondary" className="text-xs shrink-0">{n.category}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
