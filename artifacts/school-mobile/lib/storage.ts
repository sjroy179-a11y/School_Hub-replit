import AsyncStorage from "@react-native-async-storage/async-storage";

export type Homework = {
  id: string;
  subject: string;
  description: string;
  dueDate: string;
  postedDate: string;
  done?: boolean;
};

export type SyllabusTopic = { topic: string; done: boolean };
export type Syllabus = { [subject: string]: SyllabusTopic[] };

export type FeeTransaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "paid" | "pending";
};

export type Fees = { total: number; transactions: FeeTransaction[] };

export type Teacher = {
  id: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
};

export type Notebook = {
  id: string;
  subject: string;
  status: "Checked" | "Pending" | "Needs Attention";
  lastChecked: string;
};

export type Attendance = { [date: string]: "present" | "absent" | "holiday" };

export type Notice = {
  id: string;
  title: string;
  content: string;
  category: string;
  date: string;
};

export type StudentProfile = {
  name: string;
  className: string;
  rollNumber: string;
  section: string;
};

const today = new Date();
const fmt = (d: Date) => d.toISOString().split("T")[0];
const addDays = (n: number) => { const d = new Date(today); d.setDate(today.getDate() + n); return fmt(d); };
const subDays = (n: number) => { const d = new Date(today); d.setDate(today.getDate() - n); return fmt(d); };

export const SEED_HOMEWORK: Homework[] = [
  { id: "1", subject: "Math", description: "Complete Algebra Exercise 4.2 — Questions 1 to 15", dueDate: addDays(6), postedDate: fmt(today) },
  { id: "2", subject: "Science", description: "Read Chapter 3: Force and Motion — summarise key points", dueDate: addDays(7), postedDate: fmt(today) },
  { id: "3", subject: "English", description: "Write a short essay (300 words) on 'My Favourite Season'", dueDate: addDays(8), postedDate: subDays(1) },
  { id: "4", subject: "History", description: "Revise dates and events of Chapter 5: The Mughal Empire", dueDate: subDays(2), postedDate: subDays(6), done: true },
  { id: "5", subject: "Computer", description: "Practice typing exercise — minimum 20 minutes", dueDate: addDays(9), postedDate: fmt(today) },
];

export const SEED_SYLLABUS: Syllabus = {
  Math: [
    { topic: "Number Systems", done: true }, { topic: "Polynomials", done: true },
    { topic: "Coordinate Geometry", done: true }, { topic: "Linear Equations", done: true },
    { topic: "Euclid's Geometry", done: false }, { topic: "Lines and Angles", done: false },
    { topic: "Triangles", done: false }, { topic: "Quadrilaterals", done: false },
  ],
  Science: [
    { topic: "Matter in Our Surroundings", done: true }, { topic: "Is Matter Around Us Pure?", done: true },
    { topic: "Atoms and Molecules", done: true }, { topic: "Structure of the Atom", done: true },
    { topic: "The Fundamental Unit of Life", done: false }, { topic: "Tissues", done: false },
    { topic: "Diversity in Living Organisms", done: false },
  ],
  English: [
    { topic: "The Fun They Had", done: true }, { topic: "The Sound of Music", done: true },
    { topic: "The Little Girl", done: true }, { topic: "A Truly Beautiful Mind", done: false },
    { topic: "The Snake and the Mirror", done: false }, { topic: "My Childhood", done: false },
  ],
  History: [
    { topic: "The French Revolution", done: true }, { topic: "Russian Revolution", done: true },
    { topic: "Nazism and the Rise of Hitler", done: false }, { topic: "Forest Society and Colonialism", done: false },
    { topic: "Pastoralists in the Modern World", done: false },
  ],
  Computer: [
    { topic: "Introduction to Computers", done: true }, { topic: "Hardware and Software", done: true },
    { topic: "Operating Systems", done: true }, { topic: "Microsoft Word Basics", done: true },
    { topic: "Excel Formulas", done: false }, { topic: "Introduction to Programming", done: false },
  ],
};

export const SEED_FEES: Fees = {
  total: 50000,
  transactions: [
    { id: "1", date: subDays(120), description: "Term 1 Tuition Fee", amount: 15000, status: "paid" },
    { id: "2", date: subDays(115), description: "Annual Sports Fee", amount: 3000, status: "paid" },
    { id: "3", date: subDays(90), description: "Library Fee", amount: 2000, status: "paid" },
    { id: "4", date: subDays(60), description: "Term 2 Tuition Fee", amount: 15000, status: "paid" },
    { id: "5", date: subDays(35), description: "Term 3 Tuition Fee", amount: 12000, status: "pending" },
    { id: "6", date: subDays(21), description: "Computer Lab Fee", amount: 3000, status: "pending" },
  ],
};

export const SEED_TEACHERS: Teacher[] = [
  { id: "1", name: "Mrs. Priya Sharma", subject: "Math", email: "priya.sharma@school.edu.in", phone: "+91-98765-43210" },
  { id: "2", name: "Mr. Rajesh Kumar", subject: "Science", email: "rajesh.kumar@school.edu.in", phone: "+91-98765-43211" },
  { id: "3", name: "Ms. Anjali Mehta", subject: "English", email: "anjali.mehta@school.edu.in", phone: "+91-98765-43212" },
  { id: "4", name: "Mr. Suresh Patel", subject: "History & Computer", email: "suresh.patel@school.edu.in", phone: "+91-98765-43213" },
];

export const SEED_NOTEBOOKS: Notebook[] = [
  { id: "1", subject: "Math", status: "Checked", lastChecked: subDays(3) },
  { id: "2", subject: "Science", status: "Checked", lastChecked: subDays(2) },
  { id: "3", subject: "English", status: "Pending", lastChecked: subDays(11) },
  { id: "4", subject: "History", status: "Needs Attention", lastChecked: subDays(16) },
  { id: "5", subject: "Computer", status: "Pending", lastChecked: subDays(8) },
];

export function generateAttendance(): Attendance {
  const result: Attendance = {};
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const day = d.getDay();
    const dateStr = fmt(d);
    if (day === 0 || day === 6) { result[dateStr] = "holiday"; }
    else {
      const r = Math.random();
      result[dateStr] = r < 0.05 ? "holiday" : r < 0.15 ? "absent" : "present";
    }
  }
  return result;
}

export const SEED_NOTICES: Notice[] = [
  { id: "1", title: "Annual Science Fair — Registration Open", content: "The Annual Science Fair will be held next month. All students from Class 6 to 10 are encouraged to participate. Contact your Science teacher for project ideas.", category: "Event", date: subDays(1) },
  { id: "2", title: "Unit Test Schedule Released", content: "Unit Tests for all subjects will be conducted next week. Students are advised to start revision. Timetables have been shared with class teachers.", category: "Exam", date: subDays(2) },
  { id: "3", title: "Fee Reminder — Term 3 Due", content: "Term 3 fees are due soon. Parents are requested to clear outstanding dues to avoid late fees. Please contact the school office for any queries.", category: "Fee", date: subDays(4) },
];

export const DEFAULT_PROFILE: StudentProfile = { name: "", className: "", rollNumber: "", section: "" };

export async function loadStorage<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export async function saveStorage<T>(key: string, data: T): Promise<void> {
  try { await AsyncStorage.setItem(key, JSON.stringify(data)); } catch { /* silent */ }
}
