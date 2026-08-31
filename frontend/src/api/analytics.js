import api from "./api";


// ========================================
// ADMIN ANALYTICS
// ========================================

export const getAnalytics = async (
  days = 7
) => {
  return api(
    `/analytics?days=${days}`
  );
};


// ========================================
// TRACK PAGE VIEW
// PUBLIC
// ========================================

export const trackPageView = async ({
  visitorId,
  sessionId,
  path,
  referrer,
}) => {
  return api(
    "/analytics/track",
    {
      method: "POST",

      body: {
        visitorId,
        sessionId,
        path,
        referrer,
      },
    }
  );
};


// ========================================
// TRACK SESSION
// PUBLIC
// ========================================

export const trackSessionEnd = async ({
  visitorId,
  sessionId,
  path,
  duration,
}) => {
  return api(
    "/analytics/session",
    {
      method: "POST",

      body: {
        visitorId,
        sessionId,
        path,
        duration,
      },
    }
  );
};