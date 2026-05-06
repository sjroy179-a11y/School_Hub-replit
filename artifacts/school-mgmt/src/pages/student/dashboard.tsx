import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CheckCircle, DollarSign, Bell, TrendingUp, Calendar } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { homework, fees, notices, attendance, notebooks, syllabus, profile } = useSchool();

  const today = new Date().toISOString().split("T")[0];
  const todayHomework = homework.filter(
    (h) => !h.done && new Date(h.dueDate) >= new Date(today)
  ).length;

  const paid = fees.transactions
    .filter((t) => t.status === "paid")
    .reduce((s, t) => s + t.amount, 0);
  const pending = fees.total - paid;
  const feeStatus = pending === 0 ? "All Paid" : pending < fees.total ? "Partial" : "Due";

  const presentDays = Object.values(attendance).filter((v) => v === "present").length;
  const totalDays = Object.values(attendance).filter((v) => v !== "holiday").length;
  const attendancePct = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

  const latestNotice = [...notices].sort((a, b) => b.date.localeCompare(a.date))[0];

  const needsAttention = notebooks.filter((n) => n.status === "Needs Attention").length;

  const subjects = Object.keys(syllabus);
  const overallDone = subjects.reduce((s, sub) => s + syllabus[sub].filter((t) => t.done).length, 0);
  const overallTotal = subjects.reduce((s, sub) => s + syllabus[sub].length, 0);
  const syllabusProgress = overallTotal > 0 ? Math.round((overallDone / overallTotal) * 100) : 0;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Welcome back{profile.name ? `, ${profile.name.split(" ")[0]}` : ""}
        </h1>
        <div className="flex items-center gap-3 mt-1 flex-wrap">
          <p className="text-muted-foreground">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          {(profile.className || profile.section || profile.rollNumber) && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
              {[profile.className, profile.section && `Sec ${profile.section}`, profile.rollNumber && `Roll ${profile.rollNumber}`].filter(Boolean).join(" · ")}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <Link href="/diary">
          <Card data-testid="card-homework" className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Homework</CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{todayHomework}</div>
              <p className="text-xs text-muted-foreground mt-1">assignments due</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/fees">
          <Card data-testid="card-fees" className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Fee Status</CardTitle>
              <DollarSign className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                <Badge variant={pending === 0 ? "default" : "destructive"} className="text-sm px-3 py-1">{feeStatus}</Badge>
              </div>
              {pending > 0 && <p className="text-xs text-muted-foreground mt-2">₹{pending.toLocaleString("en-IN")} pending</p>}
            </CardContent>
          </Card>
        </Link>

        <Link href="/attendance">
          <Card data-testid="card-attendance" className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Attendance</CardTitle>
              <Calendar className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{attendancePct}%</div>
              <p className="text-xs text-muted-foreground mt-1">{presentDays} of {totalDays} days present</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/syllabus">
          <Card data-testid="card-syllabus" className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Syllabus Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{syllabusProgress}%</div>
              <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${syllabusProgress}%` }} />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/notebooks">
          <Card data-testid="card-notebooks" className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Notebooks</CardTitle>
              <CheckCircle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{needsAttention}</div>
              <p className="text-xs text-muted-foreground mt-1">need{needsAttention === 1 ? "s" : ""} attention</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/attendance">
          <Card data-testid="card-notices" className="cursor-pointer hover:border-primary transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Latest Notice</CardTitle>
              <Bell className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              {latestNotice ? (
                <>
                  <p className="text-sm font-semibold text-foreground line-clamp-1">{latestNotice.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(latestNotice.date).toLocaleDateString("en-IN")}</p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">No notices yet</p>
              )}
            </CardContent>
          </Card>
        </Link>
      </div>

      {notices.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Recent Notices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[...notices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-md bg-muted/50">
                <Bell className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.content}</p>
                </div>
                <Badge variant="secondary" className="ml-auto shrink-0 text-xs">{n.category}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
