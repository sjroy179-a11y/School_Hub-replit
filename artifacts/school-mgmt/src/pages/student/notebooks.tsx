import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

const STATUS_CONFIG = {
  Checked: { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900", badge: "default" as const },
  Pending: { icon: Clock, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900", badge: "secondary" as const },
  "Needs Attention": { icon: AlertTriangle, color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900", badge: "destructive" as const },
};

export default function Notebooks() {
  const { notebooks } = useSchool();

  const checked = notebooks.filter((n) => n.status === "Checked").length;
  const pending = notebooks.filter((n) => n.status === "Pending").length;
  const needsAttn = notebooks.filter((n) => n.status === "Needs Attention").length;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-primary" />
          Notebook Status
        </h1>
        <p className="text-muted-foreground mt-1">See which notebooks have been checked by teachers</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card className="text-center">
          <CardContent className="pt-6 pb-4">
            <CheckCircle2 className="h-6 w-6 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">{checked}</p>
            <p className="text-xs text-muted-foreground mt-1">Checked</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6 pb-4">
            <Clock className="h-6 w-6 text-amber-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">{pending}</p>
            <p className="text-xs text-muted-foreground mt-1">Pending</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6 pb-4">
            <AlertTriangle className="h-6 w-6 text-red-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">{needsAttn}</p>
            <p className="text-xs text-muted-foreground mt-1">Needs Attention</p>
          </CardContent>
        </Card>
      </div>

      {notebooks.length === 0 ? (
        <Card className="text-center py-16">
          <CardContent>
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No notebooks tracked yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {notebooks.map((nb) => {
            const cfg = STATUS_CONFIG[nb.status];
            const Icon = cfg.icon;
            return (
              <div
                key={nb.id}
                data-testid={`card-notebook-${nb.id}`}
                className={`flex items-center justify-between p-4 rounded-lg border ${cfg.bg} transition-colors`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-5 w-5 ${cfg.color} shrink-0`} />
                  <div>
                    <p className="font-semibold text-foreground">{nb.subject}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Last checked: {nb.lastChecked ? new Date(nb.lastChecked).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not yet"}
                    </p>
                  </div>
                </div>
                <Badge variant={cfg.badge} data-testid={`status-notebook-${nb.id}`}>{nb.status}</Badge>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
