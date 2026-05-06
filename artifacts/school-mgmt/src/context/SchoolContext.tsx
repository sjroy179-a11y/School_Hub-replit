import React, { createContext, useContext, useEffect, useState } from "react";
import { initStorage, getStorage, setStorage, Homework, Syllabus, Fees, Teacher, Notebook, Attendance, Notice, StudentProfile } from "@/lib/storage";

const DEFAULT_PROFILE: StudentProfile = { name: "", className: "", rollNumber: "", section: "", photo: "" };

type SchoolContextType = {
  homework: Homework[];
  setHomework: (hw: Homework[]) => void;
  syllabus: Syllabus;
  setSyllabus: (sy: Syllabus) => void;
  fees: Fees;
  setFees: (f: Fees) => void;
  teachers: Teacher[];
  setTeachers: (t: Teacher[]) => void;
  notebooks: Notebook[];
  setNotebooks: (n: Notebook[]) => void;
  attendance: Attendance;
  setAttendance: (a: Attendance) => void;
  notices: Notice[];
  setNotices: (n: Notice[]) => void;
  profile: StudentProfile;
  setProfile: (p: StudentProfile) => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
};

const SchoolContext = createContext<SchoolContextType | null>(null);

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [homework, _setHomework] = useState<Homework[]>([]);
  const [syllabus, _setSyllabus] = useState<Syllabus>({});
  const [fees, _setFees] = useState<Fees>({ total: 0, transactions: [] });
  const [teachers, _setTeachers] = useState<Teacher[]>([]);
  const [notebooks, _setNotebooks] = useState<Notebook[]>([]);
  const [attendance, _setAttendance] = useState<Attendance>({});
  const [notices, _setNotices] = useState<Notice[]>([]);
  const [profile, _setProfile] = useState<StudentProfile>(DEFAULT_PROFILE);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    initStorage();
    _setHomework(getStorage("school_homework") || []);
    _setSyllabus(getStorage("school_syllabus") || {});
    _setFees(getStorage("school_fees") || { total: 0, transactions: [] });
    _setTeachers(getStorage("school_teachers") || []);
    _setNotebooks(getStorage("school_notebooks") || []);
    _setAttendance(getStorage("school_attendance") || {});
    _setNotices(getStorage("school_notices") || []);
    _setProfile(getStorage("school_profile") || DEFAULT_PROFILE);
    setIsAdmin(sessionStorage.getItem("admin_session") === "true");
    setLoaded(true);
  }, []);

  const setHomework = (data: Homework[]) => { _setHomework(data); setStorage("school_homework", data); };
  const setSyllabus = (data: Syllabus) => { _setSyllabus(data); setStorage("school_syllabus", data); };
  const setFees = (data: Fees) => { _setFees(data); setStorage("school_fees", data); };
  const setTeachers = (data: Teacher[]) => { _setTeachers(data); setStorage("school_teachers", data); };
  const setNotebooks = (data: Notebook[]) => { _setNotebooks(data); setStorage("school_notebooks", data); };
  const setAttendance = (data: Attendance) => { _setAttendance(data); setStorage("school_attendance", data); };
  const setNotices = (data: Notice[]) => { _setNotices(data); setStorage("school_notices", data); };
  const setProfile = (data: StudentProfile) => { _setProfile(data); setStorage("school_profile", data); };

  if (!loaded) return null;

  return (
    <SchoolContext.Provider value={{
      homework, setHomework, syllabus, setSyllabus, fees, setFees,
      teachers, setTeachers, notebooks, setNotebooks, attendance, setAttendance,
      notices, setNotices, profile, setProfile, isAdmin, setIsAdmin
    }}>
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const context = useContext(SchoolContext);
  if (!context) throw new Error("useSchool must be used within SchoolProvider");
  return context;
}
