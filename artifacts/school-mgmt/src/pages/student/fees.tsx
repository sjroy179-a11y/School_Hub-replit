import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, CheckCircle2, Clock, TrendingDown } from "lucide-react";

export default function Fees() {
  const { fees } = useSchool();

  const paid = fees.transactions.filter((t) => t.status === "paid").reduce((s, t) => s + t.amount, 0);
  const pending = fees.total - paid;
  const paidPct = fees.total > 0 ? Math.round((paid / fees.total) * 100) : 0;

  const sortedTx = [...fees.transactions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <DollarSign className="h-8 w-8 text-primary" />
          Fee Status
        </h1>
        <p className="text-muted-foreground mt-1">Your fee payment history and balance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <Card data-testid="card-total-fees">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">₹{fees.total.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>

        <Card data-testid="card-paid-fees" className="border-green-500/30 bg-green-50 dark:bg-green-950/20">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Paid</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹{paid.toLocaleString("en-IN")}</p>
            <p className="text-xs text-muted-foreground mt-1">{paidPct}% of total</p>
          </CardContent>
        </Card>

        <Card data-testid="card-pending-fees" className={pending > 0 ? "border-red-500/30 bg-red-50 dark:bg-red-950/20" : ""}>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
            {pending > 0 ? <Clock className="h-4 w-4 text-red-500" /> : <CheckCircle2 className="h-4 w-4 text-green-500" />}
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${pending > 0 ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}`}>
              ₹{pending.toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{100 - paidPct}% remaining</p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Payment Progress</span>
          <span className="text-sm font-semibold">{paidPct}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <div className="bg-green-500 h-3 rounded-full transition-all duration-500" style={{ width: `${paidPct}%` }} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-primary" />
            Transaction History
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Description</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Amount</th>
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {sortedTx.map((t) => (
                  <tr key={t.id} data-testid={`row-fee-${t.id}`} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground">{new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                    <td className="px-4 py-3 font-medium">{t.description}</td>
                    <td className="px-4 py-3 text-right font-semibold">₹{t.amount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={t.status === "paid" ? "default" : "destructive"} data-testid={`status-fee-${t.id}`}>
                        {t.status === "paid" ? "Paid" : "Pending"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {sortedTx.length === 0 && (
              <p className="text-center py-8 text-muted-foreground">No transactions yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
