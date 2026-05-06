export type Homework = {
  id: string;
  subject: string;
  description: string;
  dueDate: string;
  postedDate: string;
  done?: boolean;
};

export type SyllabusTopic = {
  topic: string;
  done: boolean;
};

export type Syllabus = {
  [subject: string]: SyllabusTopic[];
};

export type FeeTransaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "paid" | "pending";
};

export type Fees = {
  total: number;
  transactions: FeeTransaction[];
};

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

export type Attendance = {
  [date: string]: "present" | "absent" | "holiday";
};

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
  photo: string;
};

const SEED_HOMEWORK: Homework[] = [
  { id: "1", subject: "Math", description: "Complete Algebra Exercise 4.2 — Questions 1 to 15", dueDate: "2026-05-12", postedDate: "2026-05-06" },
  { id: "2", subject: "Science", description: "Read Chapter 3: Force and Motion — summarise key points", dueDate: "2026-05-13", postedDate: "2026-05-06" },
  { id: "3", subject: "English", description: "Write a short essay (300 words) on 'My Favourite Season'", dueDate: "2026-05-14", postedDate: "2026-05-05" },
  { id: "4", subject: "History", description: "Revise dates and events of Chapter 5: The Mughal Empire", dueDate: "2026-05-08", postedDate: "2026-05-04", done: true },
  { id: "5", subject: "Computer", description: "Practice typing exercise on keyboard.io — minimum 20 minutes", dueDate: "2026-05-15", postedDate: "2026-05-06" },
];

const SEED_SYLLABUS: Syllabus = {
  Math: [
    { topic: "Number Systems", done: true },
    { topic: "Polynomials", done: true },
    { topic: "Coordinate Geometry", done: true },
    { topic: "Linear Equations in Two Variables", done: true },
    { topic: "Introduction to Euclid's Geometry", done: false },
    { topic: "Lines and Angles", done: false },
    { topic: "Triangles", done: false },
    { topic: "Quadrilaterals", done: false },
  ],
  Science: [
    { topic: "Matter in Our Surroundings", done: true },
    { topic: "Is Matter Around Us Pure?", done: true },
    { topic: "Atoms and Molecules", done: true },
    { topic: "Structure of the Atom", done: true },
    { topic: "The Fundamental Unit of Life", done: false },
    { topic: "Tissues", done: false },
    { topic: "Diversity in Living Organisms", done: false },
  ],
  English: [
    { topic: "The Fun They Had (Prose)", done: true },
    { topic: "The Sound of Music (Prose)", done: true },
    { topic: "The Little Girl (Prose)", done: true },
    { topic: "A Truly Beautiful Mind (Prose)", done: false },
    { topic: "The Snake and the Mirror (Prose)", done: false },
    { topic: "My Childhood (Prose)", done: false },
  ],
  History: [
    { topic: "The French Revolution", done: true },
    { topic: "Socialism in Europe and the Russian Revolution", done: true },
    { topic: "Nazism and the Rise of Hitler", done: false },
    { topic: "Forest Society and Colonialism", done: false },
    { topic: "Pastoralists in the Modern World", done: false },
  ],
  Computer: [
    { topic: "Introduction to Computers", done: true },
    { topic: "Hardware and Software", done: true },
    { topic: "Operating Systems", done: true },
    { topic: "Microsoft Word — Basics", done: true },
    { topic: "Microsoft Excel — Formulas", done: false },
    { topic: "Introduction to Programming", done: false },
  ],
};

const SEED_FEES: Fees = {
  total: 50000,
  transactions: [
    { id: "1", date: "2026-01-05", description: "Term 1 Tuition Fee", amount: 15000, status: "paid" },
    { id: "2", date: "2026-01-10", description: "Annual Sports Fee", amount: 3000, status: "paid" },
    { id: "3", date: "2026-02-01", description: "Library Fee", amount: 2000, status: "paid" },
    { id: "4", date: "2026-03-01", description: "Term 2 Tuition Fee", amount: 15000, status: "paid" },
    { id: "5", date: "2026-04-01", description: "Term 3 Tuition Fee", amount: 12000, status: "pending" },
    { id: "6", date: "2026-04-15", description: "Computer Lab Fee", amount: 3000, status: "pending" },
  ],
};

const SEED_TEACHERS: Teacher[] = [
  { id: "1", name: "Mrs. Priya Sharma", subject: "Math", email: "priya.sharma@school.edu.in", phone: "+91-98765-43210" },
  { id: "2", name: "Mr. Rajesh Kumar", subject: "Science", email: "rajesh.kumar@school.edu.in", phone: "+91-98765-43211" },
  { id: "3", name: "Ms. Anjali Mehta", subject: "English", email: "anjali.mehta@school.edu.in", phone: "+91-98765-43212" },
  { id: "4", name: "Mr. Suresh Patel", subject: "History & Computer", email: "suresh.patel@school.edu.in", phone: "+91-98765-43213" },
];

const SEED_NOTEBOOKS: Notebook[] = [
  { id: "1", subject: "Math", status: "Checked", lastChecked: "2026-05-03" },
  { id: "2", subject: "Science", status: "Checked", lastChecked: "2026-05-04" },
  { id: "3", subject: "English", status: "Pending", lastChecked: "2026-04-25" },
  { id: "4", subject: "History", status: "Needs Attention", lastChecked: "2026-04-20" },
  { id: "5", subject: "Computer", status: "Pending", lastChecked: "2026-04-28" },
];

function generateAttendance(): Attendance {
  const attendance: Attendance = {};
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dayOfWeek = d.getDay();
    const dateStr = d.toISOString().split("T")[0];
    if (dayOfWeek === 0) {
      attendance[dateStr] = "holiday";
    } else if (dayOfWeek === 6) {
      attendance[dateStr] = "holiday";
    } else {
      const rand = Math.random();
      if (rand < 0.05) attendance[dateStr] = "holiday";
      else if (rand < 0.15) attendance[dateStr] = "absent";
      else attendance[dateStr] = "present";
    }
  }
  return attendance;
}

const SEED_NOTICES: Notice[] = [
  { id: "1", title: "Annual Science Fair — Registration Open", content: "The Annual Science Fair will be held on 20th May 2026. All students from Class 6 to 10 are encouraged to participate. Registration deadline is 15th May. Contact your Science teacher for project ideas and guidance.", category: "Event", date: "2026-05-05" },
  { id: "2", title: "Unit Test Schedule — May 2026", content: "Unit Tests for all subjects will be conducted from 18th to 22nd May 2026. Students are advised to start revision. Timetables have been shared with class teachers.", category: "Exam", date: "2026-05-04" },
  { id: "3", title: "Fee Reminder — Term 3 Due", content: "This is a reminder that Term 3 fees are due by 15th May 2026. Parents are requested to clear outstanding dues to avoid late fees. Please contact the school office for any queries.", category: "Fee", date: "2026-05-02" },
];

export function initStorage() {
  if (!localStorage.getItem("school_homework")) localStorage.setItem("school_homework", JSON.stringify(SEED_HOMEWORK));
  if (!localStorage.getItem("school_syllabus")) localStorage.setItem("school_syllabus", JSON.stringify(SEED_SYLLABUS));
  if (!localStorage.getItem("school_fees")) localStorage.setItem("school_fees", JSON.stringify(SEED_FEES));
  if (!localStorage.getItem("school_teachers")) localStorage.setItem("school_teachers", JSON.stringify(SEED_TEACHERS));
  if (!localStorage.getItem("school_notebooks")) localStorage.setItem("school_notebooks", JSON.stringify(SEED_NOTEBOOKS));
  if (!localStorage.getItem("school_attendance")) localStorage.setItem("school_attendance", JSON.stringify(generateAttendance()));
  if (!localStorage.getItem("school_notices")) localStorage.setItem("school_notices", JSON.stringify(SEED_NOTICES));
  if (!localStorage.getItem("school_admin_password")) localStorage.setItem("school_admin_password", "admin123");
}

export function getStorage<T>(key: string): T {
  return JSON.parse(localStorage.getItem(key) || "null");
}

export function setStorage<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}
