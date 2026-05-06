import { useState, useRef } from "react";
import { useSchool } from "@/context/SchoolContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserCircle, Camera, Save, X } from "lucide-react";

const CLASS_OPTIONS = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
  "Class 11", "Class 12",
];
const SECTION_OPTIONS = ["A", "B", "C", "D", "E"];

export default function Profile() {
  const { profile, setProfile } = useSchool();
  const [name, setName] = useState(profile.name);
  const [className, setClassName] = useState(profile.className);
  const [rollNumber, setRollNumber] = useState(profile.rollNumber);
  const [section, setSection] = useState(profile.section);
  const [photo, setPhoto] = useState(profile.photo);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({ name, className, rollNumber, section, photo });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleRemovePhoto = () => {
    setPhoto("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <UserCircle className="h-8 w-8 text-primary" />
          Student Profile
        </h1>
        <p className="text-muted-foreground mt-1">Set your name, class, and photo</p>
      </div>

      <form onSubmit={handleSave}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Profile Photo</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative shrink-0">
              {photo ? (
                <img
                  src={photo}
                  alt="Student"
                  className="h-24 w-24 rounded-full object-cover border-4 border-primary/20 shadow"
                  data-testid="img-profile-photo"
                />
              ) : (
                <div className="h-24 w-24 rounded-full bg-primary/10 border-4 border-primary/20 flex items-center justify-center shadow">
                  {initials ? (
                    <span className="text-2xl font-bold text-primary">{initials}</span>
                  ) : (
                    <UserCircle className="h-12 w-12 text-primary/40" />
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                data-testid="button-change-photo"
                className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-sm text-muted-foreground">
                Upload a photo from your device. Square images work best.
              </p>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileRef.current?.click()}
                  data-testid="button-upload-photo"
                >
                  <Camera className="h-3.5 w-3.5 mr-1.5" />
                  {photo ? "Change Photo" : "Upload Photo"}
                </Button>
                {photo && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleRemovePhoto}
                    data-testid="button-remove-photo"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-3.5 w-3.5 mr-1.5" />
                    Remove
                  </Button>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
                data-testid="input-photo-file"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Personal Details</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="student-name">Full Name</Label>
              <Input
                id="student-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Arjun Sharma"
                data-testid="input-student-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="class-select">Class</Label>
              <select
                id="class-select"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                data-testid="select-student-class"
                className="w-full px-3 py-2 rounded-md border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select class</option>
                {CLASS_OPTIONS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="section-select">Section</Label>
              <select
                id="section-select"
                value={section}
                onChange={(e) => setSection(e.target.value)}
                data-testid="select-student-section"
                className="w-full px-3 py-2 rounded-md border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select section</option>
                {SECTION_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="roll-number">Roll Number</Label>
              <Input
                id="roll-number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g. 24"
                data-testid="input-roll-number"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-3">
          <Button type="submit" data-testid="button-save-profile">
            <Save className="h-4 w-4 mr-2" />
            Save Profile
          </Button>
          {saved && (
            <p className="text-sm text-green-600 dark:text-green-400 font-medium" data-testid="text-profile-saved">
              Profile saved successfully.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
