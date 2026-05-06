import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Homework, Syllabus, Fees, Teacher, Notebook, Attendance, Notice, StudentProfile,
  SEED_HOMEWORK, SEED_SYLLABUS, SEED_FEES, SEED_TEACHERS, SEED_NOTEBOOKS, SEED_NOTICES,
  DEFAULT_PROFILE, generateAttendance, loadStorage, saveStorage,
} from "@/lib/storage";

type SchoolContextType = {
  homework: Homework[];
  setHomework: (hw: Homework[]) => void;
  syllabus: Syllabus;
  setSyllabus: (s: Syllabus) => void;
  fees: Fees;
  setFees: (f: Fees) => void;
  teachers: Teacher[];
  notices: Notice[];
  setNotices: (n: Notice[]) => void;
  notebooks: Notebook[];
  setNotebooks: (n: Notebook[]) => void;
  attendance: Attendance;
  profile: StudentProfile;
  setProfile: (p: StudentProfile) => void;
  isAdmin: boolean;
  setIsAdmin: (v: boolean) => void;
  loaded: boolean;
};

const SchoolContext = createContext<SchoolContextType | null>(null);

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [homework, _setHomework] = useState<Homework[]>([]);
  const [syllabus, _setSyllabus] = useState<Syllabus>({});
  const [fees, _setFees] = useState<Fees>({ total: 0, transactions: [] });
  const [teachers] = useState<Teacher[]>(SEED_TEACHERS);
  const [notices, _setNotices] = useState<Notice[]>([]);
  const [notebooks, _setNotebooks] = useState<Notebook[]>([]);
  const [attendance] = useState<Attendance>(generateAttendance());
  const [profile, _setProfile] = useState<StudentProfile>(DEFAULT_PROFILE);
  const [isAdmin, _setIsAdmin] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const hw = await loadStorage<Homework[]>("school_homework");
      const sy = await loadStorage<Syllabus>("school_syllabus");
      const fe = await loadStorage<Fees>("school_fees");
      const no = await loadStorage<Notice[]>("school_notices");
      const nb = await loadStorage<Notebook[]>("school_notebooks");
      const pr = await loadStorage<StudentProfile>("school_profile");
      const ad = await loadStorage<boolean>("school_isAdmin");
      _setHomework(hw ?? SEED_HOMEWORK);
      _setSyllabus(sy ?? SEED_SYLLABUS);
      _setFees(fe ?? SEED_FEES);
      _setNotices(no ?? SEED_NOTICES);
      _setNotebooks(nb ?? SEED_NOTEBOOKS);
      _setProfile(pr ?? DEFAULT_PROFILE);
      _setIsAdmin(ad ?? false);
      if (!hw) saveStorage("school_homework", SEED_HOMEWORK);
      if (!sy) saveStorage("school_syllabus", SEED_SYLLABUS);
      if (!fe) saveStorage("school_fees", SEED_FEES);
      if (!no) saveStorage("school_notices", SEED_NOTICES);
      if (!nb) saveStorage("school_notebooks", SEED_NOTEBOOKS);
      setLoaded(true);
    })();
  }, []);

  const setHomework = (d: Homework[]) => { _setHomework(d); saveStorage("school_homework", d); };
  const setSyllabus = (d: Syllabus) => { _setSyllabus(d); saveStorage("school_syllabus", d); };
  const setFees = (d: Fees) => { _setFees(d); saveStorage("school_fees", d); };
  const setNotices = (d: Notice[]) => { _setNotices(d); saveStorage("school_notices", d); };
  const setNotebooks = (d: Notebook[]) => { _setNotebooks(d); saveStorage("school_notebooks", d); };
  const setProfile = (d: StudentProfile) => { _setProfile(d); saveStorage("school_profile", d); };
  const setIsAdmin = (d: boolean) => { _setIsAdmin(d); saveStorage("school_isAdmin", d); };

  return (
    <SchoolContext.Provider value={{
      homework, setHomework, syllabus, setSyllabus, fees, setFees,
      teachers, notices, setNotices, notebooks, setNotebooks,
      attendance, profile, setProfile, isAdmin, setIsAdmin, loaded,
    }}>
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error("useSchool must be used within SchoolProvider");
  return ctx;
}
