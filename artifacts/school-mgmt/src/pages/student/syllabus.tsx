import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { GraduationCap } from "lucide-react";

const SUBJECT_COLORS: Record<string, string> = {
  Math: "bg-blue-500",
  Science: "bg-green-500",
  English: "bg-purple-500",
  History: "bg-amber-500",
  Computer: "bg-cyan-500",
};

export default function Syllabus() {
  const { syllabus, setSyllabus } = useSchool();

  const toggleTopic = (subject: string, idx: number) => {
    const updated = { ...syllabus };
    updated[subject] = syllabus[subject].map((t, i) =>
      i === idx ? { ...t, done: !t.done } : t
    );
    setSyllabus(updated);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <GraduationCap className="h-8 w-8 text-primary" />
          Syllabus Tracker
        </h1>
        <p className="text-muted-foreground mt-1">Track your progress subject by subject</p>
      </div>

      <div className="grid gap-5">
        {Object.keys(syllabus).map((subject) => {
          const topics = syllabus[subject];
          const done = topics.filter((t) => t.done).length;
          const pct = topics.length > 0 ? Math.round((done / topics.length) * 100) : 0;
          const barColor = SUBJECT_COLORS[subject] || "bg-primary";

          return (
            <Card key={subject} data-testid={`card-syllabus-${subject}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">{subject}</CardTitle>
                  <span className="text-sm font-medium text-muted-foreground">{done}/{topics.length} topics — {pct}%</span>
                </div>
                <Progress value={pct} className="h-2 mt-2" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topics.map((topic, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-muted/50 transition-colors"
                      data-testid={`label-topic-${subject}-${i}`}
                    >
                      <Checkbox
                        checked={topic.done}
                        onCheckedChange={() => toggleTopic(subject, i)}
                        data-testid={`checkbox-topic-${subject}-${i}`}
                      />
                      <span className={`text-sm ${topic.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {topic.topic}
                      </span>
                    </label>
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
