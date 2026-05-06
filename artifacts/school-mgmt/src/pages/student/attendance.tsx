import { useState } from "react";
import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Bell, CheckCircle2, XCircle, Sun } from "lucide-react";

const STATUS_CONFIG = {
  present: { label: "Present", color: "bg-green-500", text: "text-green-600 dark:text-green-400", icon: CheckCircle2 },
  absent: { label: "Absent", color: "bg-red-500", text: "text-red-600 dark:text-red-400", icon: XCircle },
  holiday: { label: "Holiday", color: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", icon: Sun },
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export default function AttendanceNotices() {
  const { attendance, notices } = useSchool();
  const now = new Date();
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewYear, setViewYear] = useState(now.getFullYear());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const presentDays = Object.values(attendance).filter((v) => v === "present").length;
  const absentDays = Object.values(attendance).filter((v) => v === "absent").length;
  const totalSchoolDays = Object.values(attendance).filter((v) => v !== "holiday").length;
  const pct = totalSchoolDays > 0 ? Math.round((presentDays / totalSchoolDays) * 100) : 0;

  const sortedNotices = [...notices].sort((a, b) => b.date.localeCompare(a.date));

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Calendar className="h-8 w-8 text-primary" />
          Attendance & Notices
        </h1>
        <p className="text-muted-foreground mt-1">Your attendance record and school announcements</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="text-center">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{presentDays}</p>
            <p className="text-xs text-muted-foreground mt-1">Days Present</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-bold text-red-500">{absentDays}</p>
            <p className="text-xs text-muted-foreground mt-1">Days Absent</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-5 pb-4">
            <p className={`text-2xl font-bold ${pct >= 75 ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>{pct}%</p>
            <p className="text-xs text-muted-foreground mt-1">Attendance</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{MONTHS[viewMonth]} {viewYear}</CardTitle>
              <div className="flex gap-2">
                <button onClick={prevMonth} className="px-2 py-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors">&laquo;</button>
                <button onClick={nextMonth} className="px-2 py-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors">&raquo;</button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-xs font-medium text-muted-foreground py-1">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const status = attendance[dateStr];
                const cfg = status ? STATUS_CONFIG[status] : null;
                return (
                  <div
                    key={day}
                    data-testid={`day-${dateStr}`}
                    className={`relative flex items-center justify-center h-8 rounded-md text-xs font-medium transition-colors ${cfg ? `${cfg.color} text-white` : "hover:bg-muted text-muted-foreground"}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-4 justify-center">
              {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                <div key={key} className="flex items-center gap-1.5">
                  <div className={`h-3 w-3 rounded-full ${cfg.color}`} />
                  <span className="text-xs text-muted-foreground">{cfg.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              Latest Updates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 max-h-80 overflow-y-auto">
            {sortedNotices.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-8">No notices posted yet.</p>
            ) : (
              sortedNotices.map((n) => (
                <div key={n.id} data-testid={`card-notice-${n.id}`} className="p-3 rounded-md border bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-sm text-foreground">{n.title}</p>
                    <Badge variant="secondary" className="text-xs shrink-0">{n.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{n.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
