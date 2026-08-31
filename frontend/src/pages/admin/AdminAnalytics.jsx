import { useEffect, useMemo, useState } from "react";
import {
  HiArrowPath,
  HiArrowTrendingDown,
  HiArrowTrendingUp,
  HiChartBar,
  HiClock,
  HiEye,
  HiGlobeAlt,
  HiUsers,
} from "react-icons/hi2";

import { getAnalytics } from "../../api/analytics";

const periods = [
  {
    label: "Last 7 days",
    days: 7,
  },
  {
    label: "Last 30 days",
    days: 30,
  },
  {
    label: "Last 90 days",
    days: 90,
  },
];

const formatNumber = (value = 0) => {
  return Number(value || 0).toLocaleString();
};


const formatDuration = (seconds = 0) => {
  const totalSeconds =
    Math.max(
      0,
      Math.round(Number(seconds) || 0)
    );

  if (totalSeconds < 60) {
    return `${totalSeconds}s`;
  }

  const minutes = Math.floor(
    totalSeconds / 60
  );

  const remainingSeconds =
    totalSeconds % 60;

  if (remainingSeconds === 0) {
    return `${minutes}m`;
  }

  return `${minutes}m ${remainingSeconds}s`;
};


const formatChange = (value = 0) => {
  const change = Number(value) || 0;

  if (change > 0) {
    return `+${change.toFixed(1)}%`;
  }

  return `${change.toFixed(1)}%`;
};


const formatShortDate = (date) => {
  if (!date) {
    return "No data";
  }

  const parsed = new Date(
    `${date}T00:00:00`
  );

  if (Number.isNaN(parsed.getTime())) {
    return "No data";
  }

  return parsed.toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
    }
  );
};


const formatLongDate = (date) => {
  if (!date) {
    return "No data";
  }

  const parsed = new Date(
    `${date}T00:00:00`
  );

  if (Number.isNaN(parsed.getTime())) {
    return "No data";
  }

  return parsed.toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
};


const formatPathName = (path = "/") => {
  if (path === "/") {
    return "Home";
  }

  const cleanPath = path
    .split("?")[0]
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");

  if (!cleanPath) {
    return "Home";
  }

  return cleanPath
    .split("/")
    .map((part) =>
      part
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) =>
          letter.toUpperCase()
        )
    )
    .join(" / ");
};


const isPositive = (value = 0) => {
  return Number(value) >= 0;
};

const StatCard = ({
  title,
  value,
  change,
  subtitle,
  icon: Icon,
  iconClassName,
}) => {
  const positive = isPositive(change);

  return (
    <div
      className="
        rounded-2xl
        border
        border-coffee-dark/10
        bg-white
        p-5
        shadow-[0_4px_20px_rgba(36,26,21,0.04)]
      "
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-coffee-muted
            "
          >
            {title}
          </p>

          <p
            className="
              mt-3
              truncate
              font-display
              text-3xl
              text-coffee-dark
            "
          >
            {value}
          </p>
        </div>

        <div
          className={`
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            ${iconClassName}
          `}
        >
          <Icon className="text-lg" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {positive ? (
          <HiArrowTrendingUp className="text-emerald-600" />
        ) : (
          <HiArrowTrendingDown className="text-red-500" />
        )}

        <span
          className={
            positive
              ? "text-xs font-semibold text-emerald-600"
              : "text-xs font-semibold text-red-500"
          }
        >
          {formatChange(change)}
        </span>

        <span className="text-[10px] text-coffee-muted">
          vs. previous period
        </span>
      </div>

      <p className="mt-2 text-[10px] leading-5 text-coffee-muted">
        {subtitle}
      </p>
    </div>
  );
};

const AdminAnalytics = () => {
  const [analytics, setAnalytics] =
    useState(null);

  const [selectedDays, setSelectedDays] =
    useState(7);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadAnalytics = async (
    days = selectedDays
  ) => {
    try {
      setError("");
      setIsLoading(true);

      const data =
        await getAnalytics(days);

      setAnalytics(data);
    } catch (requestError) {
      console.error(
        "Failed to load analytics:",
        requestError
      );

      setError(
        requestError.message ||
          "Failed to load analytics."
      );
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    loadAnalytics(selectedDays);
  }, [selectedDays]);


  const stats = analytics?.stats || {
    totalVisitors: 0,
    pageviews: 0,
    averageSession: 0,
    returningVisitors: 0,

    changes: {
      totalVisitors: 0,
      pageviews: 0,
      averageSession: 0,
      returningVisitors: 0,
    },
  };


  const today = analytics?.today || {
    visitors: 0,
  };


  const highestViewDay =
    analytics?.highestViewDay || {
      date: null,
      visitors: 0,
    };


  const visitorData =
    analytics?.visitorData || [];


  const popularPages =
    analytics?.popularPages || [];


  const trafficSources =
    analytics?.trafficSources || [];


  const maxVisitors = useMemo(() => {
    if (!visitorData.length) {
      return 0;
    }

    return Math.max(
      ...visitorData.map(
        (item) =>
          Number(item.visitors) || 0
      )
    );
  }, [visitorData]);

  const totalPopularPageViews =
    useMemo(() => {
      return popularPages.reduce(
        (total, page) =>
          total +
          (Number(page.views) || 0),
        0
      );
    }, [popularPages]);


  const totalTrafficVisitors =
    useMemo(() => {
      return trafficSources.reduce(
        (total, source) =>
          total +
          (Number(source.visitors) ||
            0),
        0
      );
    }, [trafficSources]);

  if (
    isLoading &&
    !analytics
  ) {
    return (
      <div
        className="
          flex
          min-h-[500px]
          items-center
          justify-center
          rounded-2xl
          border
          border-coffee-dark/10
          bg-white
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
            Loading analytics...
          </p>
        </div>
      </div>
    );
  }


  return (
    <div className="space-y-8">

      <div
        className="
          flex
          flex-col
          gap-5

          lg:flex-row
          lg:items-end
          lg:justify-between
        "
      >
        <div>
          <p
            className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-copper
            "
          >
            Website analytics
          </p>

          <h1
            className="
              mt-2
              font-display
              text-3xl
              text-coffee-dark

              sm:text-4xl
            "
          >
            Understand your visitors.
          </h1>

          <p
            className="
              mt-2
              max-w-2xl
              text-sm
              leading-6
              text-coffee-muted
            "
          >
            See how people discover Wude,
            which pages they visit, and how
            your website is performing.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            loadAnalytics(
              selectedDays
            )
          }
          disabled={isLoading}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            self-start
            rounded-xl
            border
            border-coffee-dark/10
            bg-white
            px-4
            py-3
            text-xs
            font-semibold
            text-coffee-muted
            transition-all

            hover:bg-coffee-surface
            hover:text-coffee-dark

            disabled:cursor-not-allowed
            disabled:opacity-50

            lg:self-auto
          "
        >
          <HiArrowPath
            className={
              isLoading
                ? "animate-spin"
                : ""
            }
          />

          Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {periods.map((period) => (
          <button
            key={period.days}
            type="button"
            onClick={() =>
              setSelectedDays(
                period.days
              )
            }
            disabled={isLoading}
            className={`
              rounded-full
              px-4
              py-2.5
              text-xs
              font-semibold
              transition-all
              duration-200

              disabled:cursor-not-allowed
              disabled:opacity-60

              ${
                selectedDays ===
                period.days
                  ? "bg-coffee-dark text-white"
                  : "bg-white text-coffee-muted hover:bg-coffee-surface hover:text-coffee-dark"
              }
            `}
          >
            {period.label}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="
            flex
            flex-col
            gap-3
            rounded-xl
            border
            border-red-200
            bg-red-50
            px-4
            py-4
            text-xs
            leading-5
            text-red-600

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <span>
            {error}
          </span>

          <button
            type="button"
            onClick={() =>
              loadAnalytics(
                selectedDays
              )
            }
            className="
              shrink-0
              font-semibold
              text-red-700

              hover:underline
            "
          >
            Try again
          </button>
        </div>
      )}


      <div
        className="
          grid
          grid-cols-1
          gap-4

          sm:grid-cols-2

          xl:grid-cols-4
        "
      >
        <StatCard
          title="Total Visitors"
          value={formatNumber(
            stats.totalVisitors
          )}
          change={
            stats.changes
              .totalVisitors
          }
          subtitle="Unique visitors in this period"
          icon={HiUsers}
          iconClassName="
            bg-ethiopian-green/10
            text-ethiopian-green
          "
        />

        <StatCard
          title="Page Views"
          value={formatNumber(
            stats.pageviews
          )}
          change={
            stats.changes
              .pageviews
          }
          subtitle="Total pages viewed"
          icon={HiEye}
          iconClassName="
            bg-copper/10
            text-copper
          "
        />

        <StatCard
          title="Avg. Session"
          value={formatDuration(
            stats.averageSession
          )}
          change={
            stats.changes
              .averageSession
          }
          subtitle="Average tracked session duration"
          icon={HiClock}
          iconClassName="
            bg-warm-gold/10
            text-warm-gold
          "
        />

        <StatCard
          title="Returning Visitors"
          value={`${Number(
            stats.returningVisitors || 0
          ).toFixed(1)}%`}
          change={
            stats.changes
              .returningVisitors
          }
          subtitle="Visitors with multiple page views"
          icon={HiGlobeAlt}
          iconClassName="
            bg-ethiopian-green/10
            text-ethiopian-green
          "
        />
      </div>

      <div
        className="
          grid
          grid-cols-1
          gap-4

          sm:grid-cols-2
        "
      >
        {/* TODAY */}

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]
          "
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-coffee-muted
                "
              >
                Today's Visitors
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-4xl
                  text-coffee-dark
                "
              >
                {formatNumber(
                  today.visitors
                )}
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  text-coffee-muted
                "
              >
                Unique visitors today
              </p>
            </div>

            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-ethiopian-green/10
                text-ethiopian-green
              "
            >
              <HiUsers className="text-lg" />
            </div>
          </div>
        </div>



        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]
          "
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-coffee-muted
                "
              >
                Highest View Day
              </p>

              <p
                className="
                  mt-3
                  font-display
                  text-3xl
                  text-coffee-dark
                "
              >
                {formatShortDate(
                  highestViewDay.date
                )}
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  text-coffee-muted
                "
              >
                {formatNumber(
                  highestViewDay.visitors
                )}{" "}
                unique visitors
              </p>

              {highestViewDay.date && (
                <p
                  className="
                    mt-1
                    text-[10px]
                    text-coffee-muted/70
                  "
                >
                  {formatLongDate(
                    highestViewDay.date
                  )}
                </p>
              )}
            </div>

            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-copper/10
                text-copper
              "
            >
              <HiChartBar className="text-lg" />
            </div>
          </div>
        </div>
      </div>


      <div
        className="
          rounded-2xl
          border
          border-coffee-dark/10
          bg-white
          p-5
          shadow-[0_4px_20px_rgba(36,26,21,0.04)]

          sm:p-6
        "
      >
        <div
          className="
            flex
            flex-col
            gap-4

            sm:flex-row
            sm:items-start
            sm:justify-between
          "
        >
          <div>
            <h2
              className="
                font-display
                text-xl
                text-coffee-dark
              "
            >
              Visitors
            </h2>

            <p
              className="
                mt-1
                text-xs
                text-coffee-muted
              "
            >
              Unique visitors by day
            </p>
          </div>

          <div className="flex items-center gap-2">
            <HiChartBar className="text-ethiopian-green" />

            <span
              className="
                text-[10px]
                text-coffee-muted
              "
            >
              {periods.find(
                (period) =>
                  period.days ===
                  selectedDays
              )?.label ||
                `Last ${selectedDays} days`}
            </span>
          </div>
        </div>


        {visitorData.length === 0 ? (
          <div
            className="
              flex
              h-72
              items-center
              justify-center
              text-center
            "
          >
            <div>
              <HiUsers
                className="
                  mx-auto
                  text-4xl
                  text-coffee-muted/25
                "
              />

              <p
                className="
                  mt-3
                  text-sm
                  font-medium
                  text-coffee-dark
                "
              >
                No visitor data yet
              </p>

              <p
                className="
                  mx-auto
                  mt-1
                  max-w-sm
                  text-xs
                  leading-5
                  text-coffee-muted
                "
              >
                Visitor activity will appear
                here once people visit your
                website.
              </p>
            </div>
          </div>
        ) : (
          <div
            className="
              mt-8
              flex
              h-72
              items-end
              gap-1.5

              sm:gap-2

              md:gap-3
            "
          >
            {visitorData.map(
              (item) => {
                const visitors =
                  Number(
                    item.visitors
                  ) || 0;

                const height =
                  maxVisitors > 0
                    ? Math.max(
                        (visitors /
                          maxVisitors) *
                          100,
                        visitors > 0
                          ? 4
                          : 0
                      )
                    : 0;

                return (
                  <div
                    key={item.date}
                    className="
                      group
                      flex
                      h-full
                      min-w-0
                      flex-1
                      flex-col
                      items-center
                      justify-end
                      gap-3
                    "
                  >
                    <div
                      className="
                        relative
                        flex
                        h-full
                        w-full
                        items-end
                      "
                    >
                      {/* Tooltip */}

                      <div
                        className="
                          pointer-events-none
                          absolute
                          bottom-full
                          left-1/2
                          z-10
                          mb-2
                          hidden
                          -translate-x-1/2
                          whitespace-nowrap
                          rounded-lg
                          bg-coffee-dark
                          px-2.5
                          py-1.5
                          text-[9px]
                          font-semibold
                          text-white
                          shadow-lg

                          group-hover:block
                        "
                      >
                        {formatShortDate(
                          item.date
                        )}
                        {" · "}
                        {formatNumber(
                          visitors
                        )}{" "}
                        visitors
                      </div>


                      {/* Bar */}

                      <div
                        className="
                          w-full
                          rounded-t-xl
                          bg-ethiopian-green
                          opacity-80
                          transition-all
                          duration-300

                          group-hover:opacity-100
                        "
                        style={{
                          height: `${height}%`,
                        }}
                      />
                    </div>

                    <span
                      className="
                        max-w-full
                        truncate
                        text-[8px]
                        text-coffee-muted

                        sm:text-[10px]
                      "
                    >
                      {formatShortDate(
                        item.date
                      )}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        )}
      </div>


      <div
        className="
          grid
          grid-cols-1
          gap-6

          xl:grid-cols-2
        "
      >

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]

            sm:p-6
          "
        >
          <div className="mb-6">
            <h2
              className="
                font-display
                text-xl
                text-coffee-dark
              "
            >
              Popular Pages
            </h2>

            <p
              className="
                mt-1
                text-xs
                text-coffee-muted
              "
            >
              Pages visitors view most often.
            </p>
          </div>

          {popularPages.length === 0 ? (
            <div
              className="
                py-12
                text-center
              "
            >
              <HiEye
                className="
                  mx-auto
                  text-4xl
                  text-coffee-muted/25
                "
              />

              <p
                className="
                  mt-3
                  text-sm
                  font-medium
                  text-coffee-dark
                "
              >
                No page data yet
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {popularPages.map(
                (page) => {
                  const percentage =
                    totalPopularPageViews >
                    0
                      ? Math.round(
                          (page.views /
                            totalPopularPageViews) *
                            100
                        )
                      : 0;

                  return (
                    <div
                      key={page.path}
                    >
                      <div
                        className="
                          mb-2
                          flex
                          items-center
                          justify-between
                          gap-4
                        "
                      >
                        <div className="min-w-0">
                          <p
                            className="
                              truncate
                              text-sm
                              font-semibold
                              text-coffee-dark
                            "
                          >
                            {formatPathName(
                              page.path
                            )}
                          </p>

                          <p
                            className="
                              truncate
                              text-[10px]
                              text-coffee-muted
                            "
                          >
                            {page.path}
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          <p
                            className="
                              text-xs
                              font-semibold
                              text-coffee-dark
                            "
                          >
                            {formatNumber(
                              page.views
                            )}
                          </p>

                          <p
                            className="
                              text-[9px]
                              text-coffee-muted
                            "
                          >
                            {percentage}%
                          </p>
                        </div>
                      </div>

                      <div
                        className="
                          h-2
                          overflow-hidden
                          rounded-full
                          bg-coffee-surface
                        "
                      >
                        <div
                          className="
                            h-full
                            rounded-full
                            bg-ethiopian-green
                          "
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>

        <div
          className="
            rounded-2xl
            border
            border-coffee-dark/10
            bg-white
            p-5
            shadow-[0_4px_20px_rgba(36,26,21,0.04)]

            sm:p-6
          "
        >
          <div className="mb-6">
            <h2
              className="
                font-display
                text-xl
                text-coffee-dark
              "
            >
              Traffic Sources
            </h2>

            <p
              className="
                mt-1
                text-xs
                text-coffee-muted
              "
            >
              Where your visitors are coming from.
            </p>
          </div>


          {trafficSources.length ===
          0 ? (
            <div
              className="
                py-12
                text-center
              "
            >
              <HiGlobeAlt
                className="
                  mx-auto
                  text-4xl
                  text-coffee-muted/25
                "
              />

              <p
                className="
                  mt-3
                  text-sm
                  font-medium
                  text-coffee-dark
                "
              >
                No traffic data yet
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {trafficSources.map(
                (source) => {
                  const percentage =
                    totalTrafficVisitors >
                    0
                      ? Math.round(
                          (source.visitors /
                            totalTrafficVisitors) *
                            100
                        )
                      : 0;

                  return (
                    <div
                      key={
                        source.name
                      }
                    >
                      <div
                        className="
                          mb-2
                          flex
                          items-center
                          justify-between
                          gap-4
                        "
                      >
                        <span
                          className="
                            min-w-0
                            truncate
                            text-sm
                            font-medium
                            text-coffee-dark
                          "
                        >
                          {source.name}
                        </span>

                        <div className="flex shrink-0 items-center gap-3">
                          <span
                            className="
                              text-xs
                              text-coffee-muted
                            "
                          >
                            {formatNumber(
                              source.visitors
                            )}
                          </span>

                          <span
                            className="
                              text-xs
                              font-semibold
                              text-coffee-dark
                            "
                          >
                            {percentage}%
                          </span>
                        </div>
                      </div>

                      <div
                        className="
                          h-2
                          overflow-hidden
                          rounded-full
                          bg-coffee-surface
                        "
                      >
                        <div
                          className="
                            h-full
                            rounded-full
                            bg-copper
                          "
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>

      <div
        className="
          flex
          flex-col
          gap-2
          rounded-xl
          border
          border-coffee-dark/10
          bg-white
          px-4
          py-4

          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <p
          className="
            text-[10px]
            leading-5
            text-coffee-muted
          "
        >
          Analytics are based on anonymous visitor
          activity collected by Wude Coffee.
        </p>

        <p
          className="
            shrink-0
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.15em]
            text-coffee-muted
          "
        >
          Last {selectedDays} days
        </p>
      </div>

    </div>
  );
};

export default AdminAnalytics;