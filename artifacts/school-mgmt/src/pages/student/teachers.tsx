import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Mail, Phone } from "lucide-react";

export default function Teachers() {
  const { teachers } = useSchool();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Users className="h-8 w-8 text-primary" />
          Teacher Contact
        </h1>
        <p className="text-muted-foreground mt-1">Reach your teachers directly</p>
      </div>

      {teachers.length === 0 ? (
        <Card className="text-center py-16">
          <CardContent>
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No teachers added yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {teachers.map((t) => (
            <Card key={t.id} data-testid={`card-teacher-${t.id}`} className="hover:border-primary/40 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-lg">{t.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-base">{t.name}</p>
                    <Badge variant="secondary" className="mt-1 text-xs">{t.subject}</Badge>
                    <div className="mt-4 space-y-2">
                      <a href={`mailto:${t.email}`} className="block">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start gap-2"
                          data-testid={`button-email-${t.id}`}
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {t.email}
                        </Button>
                      </a>
                      <a href={`tel:${t.phone}`} className="block">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start gap-2"
                          data-testid={`button-call-${t.id}`}
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {t.phone}
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
