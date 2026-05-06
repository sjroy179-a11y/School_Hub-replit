import { useState } from "react";
import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Bell, Plus, Trash2 } from "lucide-react";
import { Notice } from "@/lib/storage";

const CATEGORIES = ["General", "Event", "Holiday", "Exam", "Sports", "Fee", "Other"];

export default function AdminNotices() {
  const { notices, setNotices } = useSchool();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    const newNotice: Notice = {
      id: Date.now().toString(),
      title,
      content,
      category,
      date: new Date().toISOString().split("T")[0],
    };
    setNotices([newNotice, ...notices]);
    setTitle("");
    setContent("");
    setCategory(CATEGORIES[0]);
  };

  const handleDelete = (id: string) => {
    setNotices(notices.filter((n) => n.id !== id));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Bell className="h-8 w-8 text-primary" />
          Post Notices
        </h1>
        <p className="text-muted-foreground mt-1">Publish school announcements for students and parents</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="h-4 w-4 text-primary" />
            New Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="notice-title">Title</Label>
                <Input
                  id="notice-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Annual Day Celebration"
                  data-testid="input-notice-title"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notice-category">Category</Label>
                <select
                  id="notice-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  data-testid="select-notice-category"
                  className="w-full px-3 py-2 rounded-md border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notice-content">Content</Label>
              <Textarea
                id="notice-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the full notice here..."
                data-testid="textarea-notice-content"
                rows={4}
                required
              />
            </div>
            <Button type="submit" data-testid="button-post-notice" disabled={!title || !content}>
              <Plus className="h-4 w-4 mr-2" />
              Post Notice
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Notices ({notices.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {notices.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No notices posted yet.</p>
          ) : notices.map((n) => (
            <div key={n.id} data-testid={`card-admin-notice-${n.id}`} className="p-4 rounded-md border bg-muted/20 hover:bg-muted/40 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="font-semibold text-foreground">{n.title}</p>
                    <Badge variant="secondary" className="text-xs">{n.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{n.content}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(n.id)}
                  data-testid={`button-delete-notice-${n.id}`}
                  className="text-muted-foreground hover:text-destructive shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
