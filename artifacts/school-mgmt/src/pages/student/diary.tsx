import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { BookOpen, CalendarClock } from "lucide-react";

export default function Diary() {
  const { homework, setHomework } = useSchool();

  const sortedHw = [...homework].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const today = new Date().toISOString().split("T")[0];

  const toggleDone = (id: string) => {
    setHomework(homework.map((h) => h.id === id ? { ...h, done: !h.done } : h));
  };

  const getStatus = (dueDate: string, done?: boolean) => {
    if (done) return { label: "Done", variant: "default" as const };
    if (dueDate < today) return { label: "Overdue", variant: "destructive" as const };
    if (dueDate === today) return { label: "Due Today", variant: "secondary" as const };
    return { label: "Upcoming", variant: "outline" as const };
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-primary" />
          Digital Diary
        </h1>
        <p className="text-muted-foreground mt-1">Your homework assignments and tasks</p>
      </div>

      {sortedHw.length === 0 ? (
        <Card className="text-center py-16">
          <CardContent>
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No homework assigned yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {sortedHw.map((hw) => {
            const status = getStatus(hw.dueDate, hw.done);
            return (
              <Card key={hw.id} data-testid={`card-homework-${hw.id}`} className={`transition-all ${hw.done ? "opacity-60" : ""}`}>
                <CardContent className="flex items-start gap-4 pt-5">
                  <Checkbox
                    id={`hw-${hw.id}`}
                    checked={!!hw.done}
                    onCheckedChange={() => toggleDone(hw.id)}
                    data-testid={`checkbox-homework-${hw.id}`}
                    className="mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-foreground">{hw.subject}</span>
                      <Badge variant={status.variant} className="text-xs">{status.label}</Badge>
                    </div>
                    <p className={`mt-1 text-sm ${hw.done ? "line-through text-muted-foreground" : "text-foreground"}`}>{hw.description}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <CalendarClock className="h-3 w-3" />
                      Due: {new Date(hw.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
