import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { Notebook } from "@/lib/storage";

const STATUSES: Notebook["status"][] = ["Checked", "Pending", "Needs Attention"];

const STATUS_CONFIG = {
  Checked: { icon: CheckCircle2, color: "text-green-500", badge: "default" as const },
  Pending: { icon: Clock, color: "text-amber-500", badge: "secondary" as const },
  "Needs Attention": { icon: AlertTriangle, color: "text-red-500", badge: "destructive" as const },
};

export default function AdminNotebooks() {
  const { notebooks, setNotebooks } = useSchool();

  const updateStatus = (id: string, status: Notebook["status"]) => {
    setNotebooks(notebooks.map((n) =>
      n.id === id ? { ...n, status, lastChecked: new Date().toISOString().split("T")[0] } : n
    ));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-primary" />
          Manage Notebooks
        </h1>
        <p className="text-muted-foreground mt-1">Toggle the checking status for each notebook</p>
      </div>

      <div className="space-y-4">
        {notebooks.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent>
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No notebooks to manage.</p>
            </CardContent>
          </Card>
        ) : notebooks.map((nb) => {
          const cfg = STATUS_CONFIG[nb.status];
          const Icon = cfg.icon;
          return (
            <Card key={nb.id} data-testid={`card-admin-notebook-${nb.id}`}>
              <CardContent className="flex items-center gap-4 pt-5">
                <Icon className={`h-6 w-6 ${cfg.color} shrink-0`} />
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{nb.subject}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Last checked: {nb.lastChecked ? new Date(nb.lastChecked).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not yet"}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap justify-end">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(nb.id, s)}
                      data-testid={`button-notebook-status-${nb.id}-${s.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${nb.status === s ? "bg-primary text-primary-foreground border-primary shadow-sm" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
