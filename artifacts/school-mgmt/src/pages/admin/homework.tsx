import { useState } from "react";
import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Book, Plus, Trash2 } from "lucide-react";
import { Homework } from "@/lib/storage";

const SUBJECTS = ["Math", "Science", "English", "History", "Computer", "Hindi", "Other"];

export default function AdminHomework() {
  const { homework, setHomework } = useSchool();
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !dueDate) return;
    const newHw: Homework = {
      id: Date.now().toString(),
      subject,
      description,
      dueDate,
      postedDate: new Date().toISOString().split("T")[0],
    };
    setHomework([...homework, newHw]);
    setDescription("");
    setDueDate("");
  };

  const handleDelete = (id: string) => {
    setHomework(homework.filter((h) => h.id !== id));
  };

  const sorted = [...homework].sort((a, b) => b.postedDate.localeCompare(a.postedDate));

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Book className="h-8 w-8 text-primary" />
          Manage Homework
        </h1>
        <p className="text-muted-foreground mt-1">Add and remove homework assignments</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="h-4 w-4 text-primary" />
            Add New Homework
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <select
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                data-testid="select-homework-subject"
                className="w-full px-3 py-2 rounded-md border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="due-date">Due Date</Label>
              <Input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                data-testid="input-homework-due-date"
                required
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Complete Exercise 4.2 from textbook"
                data-testid="input-homework-description"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" data-testid="button-add-homework" disabled={!description || !dueDate}>
                <Plus className="h-4 w-4 mr-2" />
                Add Homework
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Homework ({homework.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {sorted.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">No homework added yet.</p>
          ) : sorted.map((hw) => (
            <div key={hw.id} data-testid={`row-admin-homework-${hw.id}`} className="flex items-center gap-3 p-3 rounded-md border bg-muted/20 hover:bg-muted/40 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs">{hw.subject}</Badge>
                  <span className="text-xs text-muted-foreground">Due: {new Date(hw.dueDate).toLocaleDateString("en-IN")}</span>
                </div>
                <p className="text-sm font-medium mt-1 truncate">{hw.description}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(hw.id)}
                data-testid={`button-delete-homework-${hw.id}`}
                className="text-muted-foreground hover:text-destructive shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
