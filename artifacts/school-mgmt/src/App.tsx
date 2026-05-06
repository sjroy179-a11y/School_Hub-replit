import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SchoolProvider, useSchool } from "@/context/SchoolContext";
import NotFound from "@/pages/not-found";

import { MainLayout } from "@/components/MainLayout";
import { AdminLayout } from "@/components/AdminLayout";

// Student Pages
import Dashboard from "@/pages/student/dashboard";
import Diary from "@/pages/student/diary";
import Syllabus from "@/pages/student/syllabus";
import Fees from "@/pages/student/fees";
import Teachers from "@/pages/student/teachers";
import Notebooks from "@/pages/student/notebooks";
import Attendance from "@/pages/student/attendance";
import Profile from "@/pages/student/profile";

// Admin Pages
import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminHomework from "@/pages/admin/homework";
import AdminNotebooks from "@/pages/admin/notebooks";
import AdminFees from "@/pages/admin/fees";
import AdminNotices from "@/pages/admin/notices";

const queryClient = new QueryClient();

function ProtectedAdminRoute({ component: Component, ...rest }: any) {
  const { isAdmin } = useSchool();
  if (!isAdmin) return <Redirect to="/admin/login" />;
  return (
    <AdminLayout>
      <Component {...rest} />
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      {/* Student Routes */}
      <Route path="/">
        <MainLayout><Dashboard /></MainLayout>
      </Route>
      <Route path="/diary">
        <MainLayout><Diary /></MainLayout>
      </Route>
      <Route path="/syllabus">
        <MainLayout><Syllabus /></MainLayout>
      </Route>
      <Route path="/fees">
        <MainLayout><Fees /></MainLayout>
      </Route>
      <Route path="/teachers">
        <MainLayout><Teachers /></MainLayout>
      </Route>
      <Route path="/notebooks">
        <MainLayout><Notebooks /></MainLayout>
      </Route>
      <Route path="/attendance">
        <MainLayout><Attendance /></MainLayout>
      </Route>
      <Route path="/profile">
        <MainLayout><Profile /></MainLayout>
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login">
        <AdminLogin />
      </Route>

      {/* Admin Protected Routes */}
      <Route path="/admin"><ProtectedAdminRoute component={AdminDashboard} /></Route>
      <Route path="/admin/homework"><ProtectedAdminRoute component={AdminHomework} /></Route>
      <Route path="/admin/notebooks"><ProtectedAdminRoute component={AdminNotebooks} /></Route>
      <Route path="/admin/fees"><ProtectedAdminRoute component={AdminFees} /></Route>
      <Route path="/admin/notices"><ProtectedAdminRoute component={AdminNotices} /></Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <SchoolProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </SchoolProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
