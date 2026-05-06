import { useState } from "react";
import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { DollarSign, CheckCircle2, Plus } from "lucide-react";
import { FeeTransaction } from "@/lib/storage";

export default function AdminFees() {
  const { fees, setFees } = useSchool();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const markPaid = (id: string) => {
    setFees({
      ...fees,
      transactions: fees.transactions.map((t) =>
        t.id === id ? { ...t, status: "paid" } : t
      ),
    });
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;
    const newTx: FeeTransaction = {
      id: Date.now().toString(),
      date,
      description,
      amount: parseFloat(amount),
      status: "pending",
    };
    setFees({ ...fees, total: fees.total + newTx.amount, transactions: [...fees.transactions, newTx] });
    setDescription("");
    setAmount("");
    setDate(new Date().toISOString().split("T")[0]);
  };

  const sorted = [...fees.transactions].sort((a, b) => b.date.localeCompare(a.date));
  const paid = fees.transactions.filter((t) => t.status === "paid").reduce((s, t) => s + t.amount, 0);
  const pending = fees.total - paid;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <DollarSign className="h-8 w-8 text-primary" />
          Manage Fees
        </h1>
        <p className="text-muted-foreground mt-1">Update fee records and mark payments as received</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-5 pb-4">
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="text-xl font-bold mt-1">₹{fees.total.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-green-500/30">
          <CardContent className="pt-5 pb-4">
            <p className="text-xs text-muted-foreground">Collected</p>
            <p className="text-xl font-bold text-green-600 dark:text-green-400 mt-1">₹{paid.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
        <Card className="border-red-500/30">
          <CardContent className="pt-5 pb-4">
            <p className="text-xs text-muted-foreground">Outstanding</p>
            <p className="text-xl font-bold text-red-500 mt-1">₹{pending.toLocaleString("en-IN")}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="h-4 w-4 text-primary" />
            Add Fee Record
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fee-date">Date</Label>
              <Input id="fee-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} data-testid="input-fee-date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fee-amount">Amount (₹)</Label>
              <Input id="fee-amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 10000" data-testid="input-fee-amount" min="1" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fee-desc">Description</Label>
              <Input id="fee-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Term 3 Fees" data-testid="input-fee-description" required />
            </div>
            <div className="sm:col-span-3">
              <Button type="submit" data-testid="button-add-fee" disabled={!description || !amount}>
                <Plus className="h-4 w-4 mr-2" />
                Add Fee Record
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Transactions</CardTitle>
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
                  <th className="px-4 py-3 text-center font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((t) => (
                  <tr key={t.id} data-testid={`row-admin-fee-${t.id}`} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground">{new Date(t.date).toLocaleDateString("en-IN")}</td>
                    <td className="px-4 py-3 font-medium">{t.description}</td>
                    <td className="px-4 py-3 text-right font-semibold">₹{t.amount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant={t.status === "paid" ? "default" : "destructive"} data-testid={`status-admin-fee-${t.id}`}>
                        {t.status === "paid" ? "Paid" : "Pending"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {t.status === "pending" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => markPaid(t.id)}
                          data-testid={`button-mark-paid-${t.id}`}
                          className="text-xs text-green-600 border-green-600 hover:bg-green-50 dark:hover:bg-green-950/30"
                        >
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Mark Paid
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">Collected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {sorted.length === 0 && <p className="text-center py-8 text-muted-foreground text-sm">No fee records yet</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
