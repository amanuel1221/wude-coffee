import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { getCurrentAdmin } from "../../api/admin";

const AdminProtectedRoute = () => {
  const location = useLocation();

  const [isChecking, setIsChecking] =
    useState(true);

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkAuthentication = async () => {
      try {
        await getCurrentAdmin();

        if (isMounted) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        if (isMounted) {
          setIsAuthenticated(false);
        }
      } finally {
        if (isMounted) {
          setIsChecking(false);
        }
      }
    };

    checkAuthentication();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // CHECKING AUTHENTICATION
  // ========================================

  if (isChecking) {
    return (
      <main
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-coffee-bg
        "
      >
        <div className="flex flex-col items-center">
          <div
            className="
              h-8
              w-8
              animate-spin
              rounded-full
              border-2
              border-coffee-dark/15
              border-t-ethiopian-green
            "
          />

          <p
            className="
              mt-4
              text-xs
              text-coffee-muted
            "
          >
            Checking access...
          </p>
        </div>
      </main>
    );
  }

  // ========================================
  // NOT AUTHENTICATED
  // ========================================

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  // ========================================
  // AUTHENTICATED
  // ========================================

  return <Outlet />;
};

export default AdminProtectedRoute;