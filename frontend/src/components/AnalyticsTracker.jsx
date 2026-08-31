import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import {
  trackPageView,
  trackSessionEnd,
} from "../api/analytics";

const VISITOR_KEY = "wude_visitor_id";
const SESSION_KEY = "wude_session_id";

const SESSION_TIMEOUT = 30 * 60 * 1000;


// ========================================
// CREATE ANONYMOUS ID
// ========================================

const createId = () => {
  if (
    typeof crypto !== "undefined" &&
    crypto.randomUUID
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
};


// ========================================
// GET / CREATE VISITOR ID
// ========================================

const getVisitorId = () => {
  try {
    let visitorId =
      localStorage.getItem(VISITOR_KEY);

    if (!visitorId) {
      visitorId = createId();

      localStorage.setItem(
        VISITOR_KEY,
        visitorId
      );
    }

    return visitorId;
  } catch (error) {
    console.error(
      "Could not access visitor storage:",
      error
    );

    return createId();
  }
};


// ========================================
// GET / CREATE SESSION ID
// ========================================

const getSessionId = () => {
  try {
    let sessionId =
      sessionStorage.getItem(
        SESSION_KEY
      );

    if (!sessionId) {
      sessionId = createId();

      sessionStorage.setItem(
        SESSION_KEY,
        sessionId
      );
    }

    return sessionId;
  } catch (error) {
    console.error(
      "Could not access session storage:",
      error
    );

    return createId();
  }
};


// ========================================
// UPDATE SESSION ACTIVITY
// ========================================

const updateSessionActivity = () => {
  try {
    sessionStorage.setItem(
      "wude_last_activity",
      String(Date.now())
    );
  } catch (error) {
    console.error(
      "Could not update session activity:",
      error
    );
  }
};


// ========================================
// CHECK SESSION TIMEOUT
// ========================================

const hasSessionExpired = () => {
  try {
    const lastActivity =
      sessionStorage.getItem(
        "wude_last_activity"
      );

    if (!lastActivity) {
      return true;
    }

    return (
      Date.now() -
        Number(lastActivity) >
      SESSION_TIMEOUT
    );
  } catch (error) {
    return false;
  }
};


// ========================================
// ANALYTICS TRACKER
// ========================================

const AnalyticsTracker = () => {
  const location = useLocation();

  const visitorIdRef =
    useRef(null);

  const sessionIdRef =
    useRef(null);

  const routeStartedAtRef =
    useRef(null);

  const currentPathRef =
    useRef("/");


  // ======================================
  // INITIALIZE IDS
  // ======================================

  useEffect(() => {
    visitorIdRef.current =
      getVisitorId();

    if (hasSessionExpired()) {
      try {
        sessionStorage.removeItem(
          SESSION_KEY
        );
      } catch (error) {
        console.error(error);
      }
    }

    sessionIdRef.current =
      getSessionId();

    updateSessionActivity();
  }, []);


  // ======================================
  // TRACK ROUTE
  // ======================================

  useEffect(() => {
    const visitorId =
      visitorIdRef.current ||
      getVisitorId();

    const sessionId =
      sessionIdRef.current ||
      getSessionId();

    visitorIdRef.current =
      visitorId;

    sessionIdRef.current =
      sessionId;

    const path =
      `${location.pathname}${location.search}`;

    const previousPath =
      currentPathRef.current;

    const now = Date.now();


    // ------------------------------------
    // Finish previous route
    // ------------------------------------

    if (routeStartedAtRef.current) {
      const duration = Math.round(
        (now -
          routeStartedAtRef.current) /
          1000
      );

      sendSessionEvent({
        visitorId,
        sessionId,
        path: previousPath,
        duration,
      });
    }


    // ------------------------------------
    // Start current route
    // ------------------------------------

    routeStartedAtRef.current =
      now;

    currentPathRef.current =
      path;

    updateSessionActivity();


    // ------------------------------------
    // Track current page
    // ------------------------------------

    sendPageViewEvent({
      visitorId,
      sessionId,
      path,
      referrer:
        document.referrer,
    });


    // ------------------------------------
    // Cleanup
    // ------------------------------------

    return () => {
      updateSessionActivity();
    };
  }, [
    location.pathname,
    location.search,
  ]);


  // ======================================
  // HANDLE PAGE LEAVE
  // ======================================

  useEffect(() => {
    const handlePageLeave = () => {
      const visitorId =
        visitorIdRef.current ||
        getVisitorId();

      const sessionId =
        sessionIdRef.current ||
        getSessionId();

      const path =
        currentPathRef.current ||
        window.location.pathname;

      const startedAt =
        routeStartedAtRef.current;

      if (!startedAt) {
        return;
      }

      const duration = Math.round(
        (Date.now() -
          startedAt) /
          1000
      );

      sendSessionEvent({
        visitorId,
        sessionId,
        path,
        duration,
      });
    };


    window.addEventListener(
      "pagehide",
      handlePageLeave
    );


    return () => {
      window.removeEventListener(
        "pagehide",
        handlePageLeave
      );
    };
  }, []);


  // ======================================
  // ACTIVITY TIMER
  // ======================================

  useEffect(() => {
    const interval =
      setInterval(() => {
        if (
          document.visibilityState ===
          "visible"
        ) {
          updateSessionActivity();
        }
      }, 60 * 1000);


    return () => {
      clearInterval(interval);
    };
  }, []);


  return null;
};


// ========================================
// SEND PAGE VIEW
// ========================================

const sendPageViewEvent = async ({
  visitorId,
  sessionId,
  path,
  referrer,
}) => {
  try {
    await trackPageView({
      visitorId,
      sessionId,
      path,
      referrer,
    });
  } catch (error) {
    console.error(
      "Analytics page view error:",
      error
    );
  }
};


// ========================================
// SEND SESSION
// ========================================

const sendSessionEvent = ({
  visitorId,
  sessionId,
  path,
  duration,
}) => {
  const apiUrl =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api";


  const payload = JSON.stringify({
    visitorId,
    sessionId,
    path,
    duration,
  });


  // sendBeacon is better for page
  // termination because the browser can
  // continue sending while leaving.

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.sendBeacon ===
      "function"
  ) {
    try {
      const blob = new Blob(
        [payload],
        {
          type: "application/json",
        }
      );

      navigator.sendBeacon(
        `${apiUrl}/analytics/session`,
        blob
      );

      return;
    } catch (error) {
      console.error(
        "sendBeacon failed:",
        error
      );
    }
  }


  // Fallback for browsers where
  // sendBeacon fails.

  fetch(
    `${apiUrl}/analytics/session`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: payload,
      keepalive: true,
    }
  ).catch((error) => {
    console.error(
      "Analytics session error:",
      error
    );
  });
};


export default AnalyticsTracker;