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
import Reviews from "../components/admin/Reviews";
import Products from "../pages/Products";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/story" element={<Story />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products/>}/>
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="menu" element={<AdminMenu />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="reviews" element={<Reviews/>}/>
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;