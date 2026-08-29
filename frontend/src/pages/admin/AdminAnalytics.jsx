import {
  HiArrowTrendingUp,
  HiArrowTrendingDown,
  HiEye,
  HiUsers,
  HiClock,
  HiGlobeAlt,
} from "react-icons/hi2";


// ========================================
// SIMULATED ANALYTICS DATA
// ========================================

const analyticsStats = [
  {
    title: "Total Visitors",
    value: "12,846",
    change: "+12.8%",
    positive: true,
    label: "vs. previous period",
    icon: HiUsers,
  },

  {
    title: "Page Views",
    value: "38,492",
    change: "+18.4%",
    positive: true,
    label: "vs. previous period",
    icon: HiEye,
  },

  {
    title: "Avg. Session",
    value: "2m 48s",
    change: "+8.2%",
    positive: true,
    label: "vs. previous period",
    icon: HiClock,
  },

  {
    title: "Returning Visitors",
    value: "34.6%",
    change: "-2.4%",
    positive: false,
    label: "vs. previous period",
    icon: HiGlobeAlt,
  },
];


// ========================================
// VISITOR DATA
// ========================================

const visitorData = [
  { day: "Mon", visitors: 820 },
  { day: "Tue", visitors: 940 },
  { day: "Wed", visitors: 760 },
  { day: "Thu", visitors: 1120 },
  { day: "Fri", visitors: 1340 },
  { day: "Sat", visitors: 1680 },
  { day: "Sun", visitors: 1420 },
];


// ========================================
// POPULAR PAGES
// ========================================

const popularPages = [
  {
    name: "Home",
    path: "/",
    views: 8420,
    percentage: 38,
  },

  {
    name: "Menu",
    path: "/menu",
    views: 6940,
    percentage: 31,
  },

  {
    name: "Visit",
    path: "/visit",
    views: 2960,
    percentage: 13,
  },

  {
    name: "Experience",
    path: "/experience",
    views: 2180,
    percentage: 10,
  },

  {
    name: "Our Story",
    path: "/story",
    views: 1760,
    percentage: 8,
  },
];


// ========================================
// TRAFFIC SOURCES
// ========================================

const trafficSources = [
  {
    name: "Google",
    visitors: 4820,
    percentage: 37.5,
  },

  {
    name: "Instagram",
    visitors: 3140,
    percentage: 24.4,
  },

  {
    name: "Direct",
    visitors: 2860,
    percentage: 22.3,
  },

  {
    name: "Facebook",
    visitors: 1240,
    percentage: 9.6,
  },

  {
    name: "Other",
    visitors: 786,
    percentage: 6.2,
  },
];


const AdminAnalytics = () => {
  const maxVisitors = Math.max(
    ...visitorData.map((item) => item.visitors)
  );


  return (
    <div className="space-y-8">

      {/* ========================================
          PAGE HEADER
      ======================================== */}

      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
          Website analytics
        </p>

        <h1 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
          Understand your visitors.
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-coffee-muted">
          See how people discover Wude, which pages they
          visit, and how your website is performing.
        </p>
      </div>


      {/* ========================================
          PERIOD FILTER
      ======================================== */}

      <div className="flex flex-wrap gap-2">
        {[
          "Last 7 days",
          "Last 30 days",
          "Last 90 days",
        ].map((period, index) => (
          <button
            key={period}
            type="button"
            className={`
              rounded-full
              px-4
              py-2
              text-xs
              font-semibold
              transition-all
              duration-200

              ${
                index === 0
                  ? "bg-coffee-dark text-white"
                  : "bg-white text-coffee-muted hover:bg-coffee-surface hover:text-coffee-dark"
              }
            `}
          >
            {period}
          </button>
        ))}
      </div>


      {/* ========================================
          STAT CARDS
      ======================================== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="
                rounded-2xl
                border
                border-coffee-dark/10
                bg-white
                p-5
                shadow-[0_4px_20px_rgba(36,26,21,0.04)]
              "
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coffee-muted">
                    {stat.title}
                  </p>

                  <p className="mt-3 font-display text-3xl text-coffee-dark">
                    {stat.value}
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ethiopian-green/10 text-ethiopian-green">
                  <Icon className="text-lg" />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                {stat.positive ? (
                  <HiArrowTrendingUp className="text-emerald-600" />
                ) : (
                  <HiArrowTrendingDown className="text-red-500" />
                )}

                <span
                  className={`text-xs font-semibold ${
                    stat.positive
                      ? "text-emerald-600"
                      : "text-red-500"
                  }`}
                >
                  {stat.change}
                </span>

                <span className="text-[10px] text-coffee-muted">
                  {stat.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>


      {/* ========================================
          VISITOR CHART
      ======================================== */}

      <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)] sm:p-6">

        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-xl text-coffee-dark">
              Visitors
            </h2>

            <p className="mt-1 text-xs text-coffee-muted">
              Visitors over the last 7 days
            </p>
          </div>

          <div className="text-right">
            <p className="font-display text-2xl text-coffee-dark">
              8,080
            </p>

            <p className="text-[10px] text-emerald-600">
              +12.8% this week
            </p>
          </div>
        </div>


        {/* Chart */}

        <div className="mt-8 flex h-64 items-end gap-3 sm:gap-5">
          {visitorData.map((item) => {
            const height =
              (item.visitors / maxVisitors) * 100;

            return (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex h-full w-full items-end">
                  <div
                    title={`${item.visitors.toLocaleString()} visitors`}
                    className="
                      w-full
                      rounded-t-xl
                      bg-ethiopian-green
                      opacity-80
                      transition-all
                      duration-300
                      hover:opacity-100
                    "
                    style={{
                      height: `${height}%`,
                    }}
                  />
                </div>

                <span className="text-[10px] text-coffee-muted">
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>


      {/* ========================================
          LOWER ANALYTICS
      ======================================== */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* ======================================
            POPULAR PAGES
        ====================================== */}

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)] sm:p-6">

          <div className="mb-6">
            <h2 className="font-display text-xl text-coffee-dark">
              Popular Pages
            </h2>

            <p className="mt-1 text-xs text-coffee-muted">
              Pages visitors view most often.
            </p>
          </div>


          <div className="space-y-5">
            {popularPages.map((page) => (
              <div key={page.path}>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-coffee-dark">
                      {page.name}
                    </p>

                    <p className="text-[10px] text-coffee-muted">
                      {page.path}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-semibold text-coffee-dark">
                      {page.views.toLocaleString()}
                    </p>

                    <p className="text-[9px] text-coffee-muted">
                      {page.percentage}%
                    </p>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-coffee-surface">
                  <div
                    className="h-full rounded-full bg-ethiopian-green"
                    style={{
                      width: `${page.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>


        {/* ======================================
            TRAFFIC SOURCES
        ====================================== */}

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)] sm:p-6">

          <div className="mb-6">
            <h2 className="font-display text-xl text-coffee-dark">
              Traffic Sources
            </h2>

            <p className="mt-1 text-xs text-coffee-muted">
              Where your visitors are coming from.
            </p>
          </div>


          <div className="space-y-5">
            {trafficSources.map((source) => (
              <div key={source.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-coffee-dark">
                    {source.name}
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-coffee-muted">
                      {source.visitors.toLocaleString()}
                    </span>

                    <span className="text-xs font-semibold text-coffee-dark">
                      {source.percentage}%
                    </span>
                  </div>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-coffee-surface">
                  <div
                    className="h-full rounded-full bg-copper"
                    style={{
                      width: `${source.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>


      {/* ========================================
          NOTE
      ======================================== */}

      <div className="rounded-xl border border-warm-gold/20 bg-warm-gold/5 p-4">
        <p className="text-xs leading-6 text-coffee-muted">
          These numbers are currently simulated for the
          dashboard prototype. Once we connect analytics,
          they will be populated from real website traffic.
        </p>
      </div>

    </div>
  );
};

export default AdminAnalytics;