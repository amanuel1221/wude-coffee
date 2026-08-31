import { Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/ScrollToTop";
import PublicLayout from "../components/PublicLayout";

import HomePage from "../pages/HomePage";
import Menu from "../pages/Menu";
import Story from "../pages/Story";
import Experience from "../pages/Experiance";
import Visit from "../pages/Visit";
import Contact from "../pages/Contact";

import AdminLayout from "../components/admin/AdminLayout";
import AdminProtectedRoute from "../components/admin/AdminProtectedRoute";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminMessages from "../pages/admin/AdminMessages";
import AdminMenu from "../pages/admin/AdminMenu";
import AdminAnalytics from "../pages/admin/AdminAnalytics";
import AdminLogin from "../pages/admin/AdminLogin";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />

      <Routes>

        {/* =========================================
            PUBLIC WEBSITE
        ========================================== */}

        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/menu"
            element={<Menu />}
          />

          <Route
            path="/story"
            element={<Story />}
          />

          <Route
            path="/experience"
            element={<Experience />}
          />

          <Route
            path="/visit"
            element={<Visit />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />
        </Route>


        {/* =========================================
            ADMIN LOGIN
        ========================================== */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />


        {/* =========================================
            PROTECTED ADMIN
        ========================================== */}

        <Route element={<AdminProtectedRoute />}>

          <Route
            path="/admin"
            element={<AdminLayout />}
          >
            <Route
              index
              element={<AdminDashboard />}
            />

            <Route
              path="messages"
              element={<AdminMessages />}
            />

            <Route
              path="menu"
              element={<AdminMenu />}
            />

            <Route
              path="analytics"
              element={<AdminAnalytics />}
            />
          </Route>

        </Route>

      </Routes>
    </>
  );
};

export default AppRoutes;