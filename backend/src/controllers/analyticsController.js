const AnalyticsEvent = require("../models/AnalyticsEvent");


// =====================================================
// HELPERS
// =====================================================

const getStartOfDay = (date) => {
  const result = new Date(date);

  result.setHours(0, 0, 0, 0);

  return result;
};


const getEndOfDay = (date) => {
  const result = new Date(date);

  result.setHours(23, 59, 59, 999);

  return result;
};


const getPercentageChange = (
  current,
  previous
) => {
  if (previous === 0) {
    if (current === 0) {
      return 0;
    }

    return 100;
  }

  return Number(
    (
      ((current - previous) /
        previous) *
      100
    ).toFixed(1)
  );
};


const getTrafficSourceName = (
  referrer
) => {
  if (!referrer) {
    return "Direct";
  }

  try {
    const hostname = new URL(
      referrer
    )
      .hostname
      .toLowerCase()
      .replace(/^www\./, "");

    if (hostname.includes("google.")) {
      return "Google";
    }

    if (
      hostname.includes(
        "instagram.com"
      )
    ) {
      return "Instagram";
    }

    if (
      hostname.includes(
        "facebook.com"
      ) ||
      hostname.includes("fb.com")
    ) {
      return "Facebook";
    }

    if (
      hostname.includes("tiktok.com")
    ) {
      return "TikTok";
    }

    if (
      hostname.includes("youtube.com") ||
      hostname.includes("youtu.be")
    ) {
      return "YouTube";
    }

    return hostname;
  } catch (error) {
    return "Other";
  }
};


// =====================================================
// TRACK PAGE VIEW
// PUBLIC
// POST /api/analytics/track
// =====================================================

exports.trackPageView = async (
  req,
  res
) => {
  try {
    const {
      visitorId,
      sessionId,
      path,
      referrer,
    } = req.body;

    if (
      !visitorId ||
      !sessionId ||
      !path
    ) {
      return res.status(400).json({
        success: false,
        message:
          "visitorId, sessionId and path are required",
      });
    }

    await AnalyticsEvent.create({
      visitorId,
      sessionId,
      type: "pageview",
      path,
      referrer:
        typeof referrer === "string"
          ? referrer
          : "",
    });

    return res.status(201).json({
      success: true,
      message: "Page view tracked",
    });
  } catch (error) {
    console.error(
      "Track Page View Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to track page view",
    });
  }
};


// =====================================================
// TRACK SESSION
// PUBLIC
// POST /api/analytics/session
// =====================================================

exports.trackSessionEnd = async (
  req,
  res
) => {
  try {
    const {
      visitorId,
      sessionId,
      path,
      duration,
    } = req.body;

    if (
      !visitorId ||
      !sessionId
    ) {
      return res.status(400).json({
        success: false,
        message:
          "visitorId and sessionId are required",
      });
    }

    const parsedDuration =
      Number(duration);

    await AnalyticsEvent.create({
      visitorId,
      sessionId,
      type: "session_end",
      path: path || "/",
      duration:
        Number.isFinite(
          parsedDuration
        )
          ? Math.max(
              0,
              parsedDuration
            )
          : 0,
    });

    return res.status(201).json({
      success: true,
      message:
        "Session duration tracked",
    });
  } catch (error) {
    console.error(
      "Track Session Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to track session",
    });
  }
};


// =====================================================
// GET ANALYTICS
// ADMIN ONLY
// GET /api/analytics?days=7
// =====================================================

exports.getAnalytics = async (
  req,
  res
) => {
  try {
    let days =
      Number(req.query.days) || 7;

    days = Math.min(
      Math.max(days, 1),
      90
    );


    // =================================================
    // CURRENT PERIOD
    // =================================================

    const today =
      new Date();

    const currentStart =
      getStartOfDay(
        new Date(
          today.getTime()
        )
      );

    currentStart.setDate(
      currentStart.getDate() -
        (days - 1)
    );

    const currentEnd =
      getEndOfDay(today);


    // =================================================
    // PREVIOUS PERIOD
    // Same number of days immediately before current
    // =================================================

    const previousEnd =
      new Date(
        currentStart.getTime() -
          1
      );

    const previousStart =
      new Date(
        currentStart.getTime()
      );

    previousStart.setDate(
      previousStart.getDate() -
        days
    );

    previousStart.setHours(
      0,
      0,
      0,
      0
    );


    // =================================================
    // CURRENT PAGE VIEWS
    // =================================================

    const currentPageViews =
      await AnalyticsEvent.countDocuments({
        type: "pageview",

        createdAt: {
          $gte: currentStart,
          $lte: currentEnd,
        },
      });


    // =================================================
    // PREVIOUS PAGE VIEWS
    // =================================================

    const previousPageViews =
      await AnalyticsEvent.countDocuments({
        type: "pageview",

        createdAt: {
          $gte: previousStart,
          $lte: previousEnd,
        },
      });


    // =================================================
    // CURRENT UNIQUE VISITORS
    // =================================================

    const currentUniqueVisitors =
      await AnalyticsEvent.distinct(
        "visitorId",
        {
          type: "pageview",

          createdAt: {
            $gte: currentStart,
            $lte: currentEnd,
          },
        }
      );


    const totalVisitors =
      currentUniqueVisitors.length;


    // =================================================
    // PREVIOUS UNIQUE VISITORS
    // =================================================

    const previousUniqueVisitors =
      await AnalyticsEvent.distinct(
        "visitorId",
        {
          type: "pageview",

          createdAt: {
            $gte: previousStart,
            $lte: previousEnd,
          },
        }
      );


    const previousVisitors =
      previousUniqueVisitors.length;


    // =================================================
    // RETURNING VISITORS
    // =================================================

    const visitorGroups =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "pageview",

            createdAt: {
              $gte: currentStart,
              $lte: currentEnd,
            },
          },
        },

        {
          $group: {
            _id: "$visitorId",

            pageviews: {
              $sum: 1,
            },
          },
        },
      ]);


    const returningVisitorsCount =
      visitorGroups.filter(
        (visitor) =>
          visitor.pageviews > 1
      ).length;


    const returningVisitors =
      totalVisitors > 0
        ? Number(
            (
              (returningVisitorsCount /
                totalVisitors) *
              100
            ).toFixed(1)
          )
        : 0;


    // =================================================
    // PREVIOUS RETURNING VISITORS
    // =================================================

    const previousVisitorGroups =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "pageview",

            createdAt: {
              $gte: previousStart,
              $lte: previousEnd,
            },
          },
        },

        {
          $group: {
            _id: "$visitorId",

            pageviews: {
              $sum: 1,
            },
          },
        },
      ]);


    const previousReturningCount =
      previousVisitorGroups.filter(
        (visitor) =>
          visitor.pageviews > 1
      ).length;


    const previousReturningVisitors =
      previousVisitorGroups.length >
      0
        ? Number(
            (
              (previousReturningCount /
                previousVisitorGroups.length) *
              100
            ).toFixed(1)
          )
        : 0;


    // =================================================
    // CURRENT AVERAGE SESSION
    // =================================================

    const currentSessionStats =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "session_end",

            createdAt: {
              $gte: currentStart,
              $lte: currentEnd,
            },

            duration: {
              $gt: 0,
            },
          },
        },

        {
          $group: {
            _id: null,

            averageDuration: {
              $avg: "$duration",
            },
          },
        },
      ]);


    const averageSession =
      currentSessionStats.length >
      0
        ? Math.round(
            currentSessionStats[0]
              .averageDuration
          )
        : 0;


    // =================================================
    // PREVIOUS AVERAGE SESSION
    // =================================================

    const previousSessionStats =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "session_end",

            createdAt: {
              $gte: previousStart,
              $lte: previousEnd,
            },

            duration: {
              $gt: 0,
            },
          },
        },

        {
          $group: {
            _id: null,

            averageDuration: {
              $avg: "$duration",
            },
          },
        },
      ]);


    const previousAverageSession =
      previousSessionStats.length >
      0
        ? Math.round(
            previousSessionStats[0]
              .averageDuration
          )
        : 0;


    // =================================================
    // DAILY VISITORS
    // =================================================

    const dailyVisitors =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "pageview",

            createdAt: {
              $gte: currentStart,
              $lte: currentEnd,
            },
          },
        },

        // Count each visitor only once per day
        {
          $group: {
            _id: {
              date: {
                $dateToString: {
                  format:
                    "%Y-%m-%d",

                  date: "$createdAt",
                },
              },

              visitorId:
                "$visitorId",
            },
          },
        },

        {
          $group: {
            _id: "$_id.date",

            visitors: {
              $sum: 1,
            },
          },
        },

        {
          $sort: {
            _id: 1,
          },
        },
      ]);


    // =================================================
    // TODAY'S VISITORS
    // =================================================

    const todayStart =
      getStartOfDay(today);

    const todayEnd =
      getEndOfDay(today);


    const todayVisitors =
      await AnalyticsEvent.distinct(
        "visitorId",
        {
          type: "pageview",

          createdAt: {
            $gte: todayStart,
            $lte: todayEnd,
          },
        }
      );


    // =================================================
    // HIGHEST VIEW DATE
    // =================================================

    let highestViewDate = null;

    let highestViewCount = 0;


    for (
      const day of dailyVisitors
    ) {
      if (
        day.visitors >
        highestViewCount
      ) {
        highestViewCount =
          day.visitors;

        highestViewDate =
          day._id;
      }
    }


    // =================================================
    // POPULAR PAGES
    // =================================================

    const popularPageResults =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "pageview",

            createdAt: {
              $gte: currentStart,
              $lte: currentEnd,
            },
          },
        },

        {
          $group: {
            _id: "$path",

            views: {
              $sum: 1,
            },
          },
        },

        {
          $sort: {
            views: -1,
          },
        },

        {
          $limit: 10,
        },
      ]);


    const popularPages =
      popularPageResults.map(
        (page) => ({
          path: page._id,
          views: page.views,
        })
      );


    // =================================================
    // TRAFFIC SOURCES
    // =================================================

    const trafficResults =
      await AnalyticsEvent.aggregate([
        {
          $match: {
            type: "pageview",

            createdAt: {
              $gte: currentStart,
              $lte: currentEnd,
            },
          },
        },

        {
          $project: {
            referrer: 1,
          },
        },

        {
          $group: {
            _id: "$referrer",

            visits: {
              $sum: 1,
            },
          },
        },

        {
          $sort: {
            visits: -1,
          },
        },

        {
          $limit: 10,
        },
      ]);


    const trafficTotal =
      trafficResults.reduce(
        (total, source) =>
          total + source.visits,
        0
      );


    const trafficSources =
      trafficResults.map(
        (source) => {
          const name =
            getTrafficSourceName(
              source._id
            );

          const percentage =
            trafficTotal > 0
              ? Number(
                  (
                    (source.visits /
                      trafficTotal) *
                    100
                  ).toFixed(1)
                )
              : 0;

          return {
            name,

            visitors:
              source.visits,

            percentage,
          };
        }
      );


    // =================================================
    // CHANGES
    // =================================================

    const visitorsChange =
      getPercentageChange(
        totalVisitors,
        previousVisitors
      );


    const pageviewsChange =
      getPercentageChange(
        currentPageViews,
        previousPageViews
      );


    const sessionChange =
      getPercentageChange(
        averageSession,
        previousAverageSession
      );


    const returningChange =
      getPercentageChange(
        returningVisitors,
        previousReturningVisitors
      );


    // =================================================
    // RESPONSE
    // =================================================

    return res.status(200).json({
      success: true,

      period: {
        days,

        current: {
          start: currentStart,
          end: currentEnd,
        },

        previous: {
          start: previousStart,
          end: previousEnd,
        },
      },


      stats: {
        totalVisitors,

        pageviews:
          currentPageViews,

        averageSession,

        returningVisitors,

        changes: {
          totalVisitors:
            visitorsChange,

          pageviews:
            pageviewsChange,

          averageSession:
            sessionChange,

          returningVisitors:
            returningChange,
        },
      },


      today: {
        visitors:
          todayVisitors.length,
      },


      highestViewDay: {
        date:
          highestViewDate,

        visitors:
          highestViewCount,
      },


      visitorData:
        dailyVisitors.map(
          (item) => ({
            date: item._id,

            visitors:
              item.visitors,
          })
        ),


      popularPages,

      trafficSources,
    });
  } catch (error) {
    console.error(
      "Get Analytics Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to load analytics",
    });
  }
};