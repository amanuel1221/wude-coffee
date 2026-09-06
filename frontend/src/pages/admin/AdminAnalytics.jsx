import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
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
  { key: "last7Days", days: 7 },
  { key: "last30Days", days: 30 },
  { key: "last90Days", days: 90 },
];

const formatNumber = (value = 0) => {
  return Number(value || 0).toLocaleString();
};

const formatDuration = (seconds = 0, t) => {
  const totalSeconds = Math.max(0, Math.round(Number(seconds) || 0));

  if (totalSeconds < 60) {
    return t("adminAnalytics.time.seconds", {
      count: totalSeconds,
    });
  }

  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  if (remainingSeconds === 0) {
    return t("adminAnalytics.time.minutes", {
      count: minutes,
    });
  }

  return t("adminAnalytics.time.minutesSeconds", {
    minutes,
    seconds: remainingSeconds,
  });
};

const formatChange = (value = 0) => {
  const change = Number(value) || 0;

  if (change > 0) {
    return `+${change.toFixed(1)}%`;
  }

  return `${change.toFixed(1)}%`;
};

const formatShortDate = (date, language, t) => {
  if (!date) {
    return t("adminAnalytics.time.noData");
  }

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return t("adminAnalytics.time.noData");
  }

  return parsed.toLocaleDateString(language === "am" ? "am-ET" : "en-US", {
    month: "short",
    day: "numeric",
  });
};

const formatLongDate = (date, language, t) => {
  if (!date) {
    return t("adminAnalytics.time.noData");
  }

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return t("adminAnalytics.time.noData");
  }

  return parsed.toLocaleDateString(language === "am" ? "am-ET" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatPathName = (path = "/", t) => {
  if (path === "/") {
    return t("adminAnalytics.path.home");
  }

  const cleanPath = path
    .split("?")[0]
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");

  if (!cleanPath) {
    return t("adminAnalytics.path.home");
  }

  return cleanPath
    .split("/")
    .map((part) =>
      part
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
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
  previousPeriodLabel,
}) => {
  const positive = isPositive(change);

  return (
    <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coffee-muted">
            {title}
          </p>

          <p className="mt-3 truncate font-display text-3xl text-coffee-dark">
            {value}
          </p>
        </div>

        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}>
          <Icon className="text-lg" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {positive ? (
          <HiArrowTrendingUp className="text-emerald-600" />
        ) : (
          <HiArrowTrendingDown className="text-red-500" />
        )}

        <span className={positive ? "text-xs font-semibold text-emerald-600" : "text-xs font-semibold text-red-500"}>
          {formatChange(change)}
        </span>

        <span className="text-[10px] text-coffee-muted">
          {previousPeriodLabel}
        </span>
      </div>

      <p className="mt-2 text-[10px] leading-5 text-coffee-muted">
        {subtitle}
      </p>
    </div>
  );
};

const AdminAnalytics = () => {
  const { t, i18n } = useTranslation();

  const [analytics, setAnalytics] = useState(null);
  const [selectedDays, setSelectedDays] = useState(7);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAnalytics = async (days = selectedDays) => {
    try {
      setError("");
      setIsLoading(true);

      const data = await getAnalytics(days);

      setAnalytics(data);
    } catch (requestError) {
      console.error("Failed to load analytics:", requestError);

      setError(
        requestError.message || t("adminAnalytics.error.fallback")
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

  const highestViewDay = analytics?.highestViewDay || {
    date: null,
    visitors: 0,
  };

  const visitorData = analytics?.visitorData || [];
  const popularPages = analytics?.popularPages || [];
  const trafficSources = analytics?.trafficSources || [];

  const maxVisitors = useMemo(() => {
    if (!visitorData.length) {
      return 0;
    }

    return Math.max(
      ...visitorData.map((item) => Number(item.visitors) || 0)
    );
  }, [visitorData]);

  const totalPopularPageViews = useMemo(() => {
    return popularPages.reduce(
      (total, page) => total + (Number(page.views) || 0),
      0
    );
  }, [popularPages]);

  const totalTrafficVisitors = useMemo(() => {
    return trafficSources.reduce(
      (total, source) => total + (Number(source.visitors) || 0),
      0
    );
  }, [trafficSources]);

  const selectedPeriod =
    periods.find((period) => period.days === selectedDays)?.key ||
    "last7Days";

  if (isLoading && !analytics) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-2xl border border-coffee-dark/10 bg-white">
        <div className="flex flex-col items-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-coffee-dark/15 border-t-ethiopian-green" />

          <p className="mt-4 text-xs text-coffee-muted">
            {t("adminAnalytics.header.eyebrow")}...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
            {t("adminAnalytics.header.eyebrow")}
          </p>

          <h1 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
            {t("adminAnalytics.header.title")}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-coffee-muted">
            {t("adminAnalytics.header.description")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadAnalytics(selectedDays)}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-coffee-dark/10 bg-white px-4 py-3 text-xs font-semibold text-coffee-muted transition-all hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50 lg:self-auto"
        >
          <HiArrowPath className={isLoading ? "animate-spin" : ""} />
          {t("adminAnalytics.header.refresh")}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {periods.map((period) => (
          <button
            key={period.days}
            type="button"
            onClick={() => setSelectedDays(period.days)}
            disabled={isLoading}
            className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${selectedDays === period.days ? "bg-coffee-dark text-white" : "bg-white text-coffee-muted hover:bg-coffee-surface hover:text-coffee-dark"}`}
          >
            {t(`adminAnalytics.periods.${period.key}`)}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-4 text-xs leading-5 text-red-600 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => loadAnalytics(selectedDays)}
            className="shrink-0 font-semibold text-red-700 hover:underline"
          >
            {t("adminAnalytics.error.tryAgain")}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t("adminAnalytics.stats.totalVisitors")}
          value={formatNumber(stats.totalVisitors)}
          change={stats.changes.totalVisitors}
          subtitle={t("adminAnalytics.stats.totalVisitorsSubtitle")}
          icon={HiUsers}
          iconClassName="bg-ethiopian-green/10 text-ethiopian-green"
          previousPeriodLabel={t("adminAnalytics.stats.previousPeriod")}
        />

        <StatCard
          title={t("adminAnalytics.stats.pageViews")}
          value={formatNumber(stats.pageviews)}
          change={stats.changes.pageviews}
          subtitle={t("adminAnalytics.stats.pageViewsSubtitle")}
          icon={HiEye}
          iconClassName="bg-copper/10 text-copper"
          previousPeriodLabel={t("adminAnalytics.stats.previousPeriod")}
        />

        <StatCard
          title={t("adminAnalytics.stats.averageSession")}
          value={formatDuration(stats.averageSession, t)}
          change={stats.changes.averageSession}
          subtitle={t("adminAnalytics.stats.averageSessionSubtitle")}
          icon={HiClock}
          iconClassName="bg-warm-gold/10 text-warm-gold"
          previousPeriodLabel={t("adminAnalytics.stats.previousPeriod")}
        />

        <StatCard
          title={t("adminAnalytics.stats.returningVisitors")}
          value={`${Number(stats.returningVisitors || 0).toFixed(1)}%`}
          change={stats.changes.returningVisitors}
          subtitle={t("adminAnalytics.stats.returningVisitorsSubtitle")}
          icon={HiGlobeAlt}
          iconClassName="bg-ethiopian-green/10 text-ethiopian-green"
          previousPeriodLabel={t("adminAnalytics.stats.previousPeriod")}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coffee-muted">
                {t("adminAnalytics.summary.todayVisitors")}
              </p>

              <p className="mt-3 font-display text-4xl text-coffee-dark">
                {formatNumber(today.visitors)}
              </p>

              <p className="mt-1 text-xs text-coffee-muted">
                {t("adminAnalytics.summary.uniqueVisitorsToday")}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ethiopian-green/10 text-ethiopian-green">
              <HiUsers className="text-lg" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coffee-muted">
                {t("adminAnalytics.summary.highestViewDay")}
              </p>

              <p className="mt-3 font-display text-3xl text-coffee-dark">
                {formatShortDate(
                  highestViewDay.date,
                  i18n.language,
                  t
                )}
              </p>

              <p className="mt-1 text-xs text-coffee-muted">
                {formatNumber(highestViewDay.visitors)}{" "}
                {t("adminAnalytics.summary.uniqueVisitors")}
              </p>

              {highestViewDay.date && (
                <p className="mt-1 text-[10px] text-coffee-muted/70">
                  {formatLongDate(
                    highestViewDay.date,
                    i18n.language,
                    t
                  )}
                </p>
              )}
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-copper/10 text-copper">
              <HiChartBar className="text-lg" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-display text-xl text-coffee-dark">
              {t("adminAnalytics.visitors.title")}
            </h2>

            <p className="mt-1 text-xs text-coffee-muted">
              {t("adminAnalytics.visitors.description")}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <HiChartBar className="text-ethiopian-green" />

            <span className="text-[10px] text-coffee-muted">
              {t(`adminAnalytics.periods.${selectedPeriod}`)}
            </span>
          </div>
        </div>

        {visitorData.length === 0 ? (
          <div className="flex h-72 items-center justify-center text-center">
            <div>
              <HiUsers className="mx-auto text-4xl text-coffee-muted/25" />

              <p className="mt-3 text-sm font-medium text-coffee-dark">
                {t("adminAnalytics.visitors.noDataTitle")}
              </p>

              <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-coffee-muted">
                {t("adminAnalytics.visitors.noDataDescription")}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8 flex h-72 items-end gap-1.5 sm:gap-2 md:gap-3">
            {visitorData.map((item) => {
              const visitors = Number(item.visitors) || 0;

              const height =
                maxVisitors > 0
                  ? Math.max(
                      (visitors / maxVisitors) * 100,
                      visitors > 0 ? 4 : 0
                    )
                  : 0;

              return (
                <div
                  key={item.date}
                  className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
                >
                  <div className="relative flex h-full w-full items-end">
                    <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-coffee-dark px-2.5 py-1.5 text-[9px] font-semibold text-white shadow-lg group-hover:block">
                      {formatShortDate(
                        item.date,
                        i18n.language,
                        t
                      )}{" "}
                      · {formatNumber(visitors)}{" "}
                      {visitors === 1
                        ? t("adminAnalytics.visitors.visitor")
                        : t("adminAnalytics.visitors.visitors")}
                    </div>

                    <div
                      className="w-full rounded-t-xl bg-ethiopian-green opacity-80 transition-all duration-300 group-hover:opacity-100"
                      style={{ height: `${height}%` }}
                    />
                  </div>

                  <span className="max-w-full truncate text-[8px] text-coffee-muted sm:text-[10px]">
                    {formatShortDate(
                      item.date,
                      i18n.language,
                      t
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)] sm:p-6">
          <div className="mb-6">
            <h2 className="font-display text-xl text-coffee-dark">
              {t("adminAnalytics.popularPages.title")}
            </h2>

            <p className="mt-1 text-xs text-coffee-muted">
              {t("adminAnalytics.popularPages.description")}
            </p>
          </div>

          {popularPages.length === 0 ? (
            <div className="py-12 text-center">
              <HiEye className="mx-auto text-4xl text-coffee-muted/25" />

              <p className="mt-3 text-sm font-medium text-coffee-dark">
                {t("adminAnalytics.popularPages.noData")}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {popularPages.map((page) => {
                const percentage =
                  totalPopularPageViews > 0
                    ? Math.round(
                        (page.views / totalPopularPageViews) * 100
                      )
                    : 0;

                return (
                  <div key={page.path}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-coffee-dark">
                          {formatPathName(page.path, t)}
                        </p>

                        <p className="truncate text-[10px] text-coffee-muted">
                          {page.path}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-xs font-semibold text-coffee-dark">
                          {formatNumber(page.views)}
                        </p>

                        <p className="text-[9px] text-coffee-muted">
                          {percentage}%
                        </p>
                      </div>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-coffee-surface">
                      <div
                        className="h-full rounded-full bg-ethiopian-green"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)] sm:p-6">
          <div className="mb-6">
            <h2 className="font-display text-xl text-coffee-dark">
              {t("adminAnalytics.trafficSources.title")}
            </h2>

            <p className="mt-1 text-xs text-coffee-muted">
              {t("adminAnalytics.trafficSources.description")}
            </p>
          </div>

          {trafficSources.length === 0 ? (
            <div className="py-12 text-center">
              <HiGlobeAlt className="mx-auto text-4xl text-coffee-muted/25" />

              <p className="mt-3 text-sm font-medium text-coffee-dark">
                {t("adminAnalytics.trafficSources.noData")}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {trafficSources.map((source) => {
                const percentage =
                  totalTrafficVisitors > 0
                    ? Math.round(
                        (source.visitors / totalTrafficVisitors) * 100
                      )
                    : 0;

                return (
                  <div key={source.name}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <span className="min-w-0 truncate text-sm font-medium text-coffee-dark">
                        {source.name}
                      </span>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-xs text-coffee-muted">
                          {formatNumber(source.visitors)}
                        </span>

                        <span className="text-xs font-semibold text-coffee-dark">
                          {percentage}%
                        </span>
                      </div>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-coffee-surface">
                      <div
                        className="h-full rounded-full bg-copper"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border border-coffee-dark/10 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[10px] leading-5 text-coffee-muted">
          {t("adminAnalytics.footer.privacy")}
        </p>

        <p className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.15em] text-coffee-muted">
          {t("adminAnalytics.footer.lastDays", {
            count: selectedDays,
          })}
        </p>
      </div>
    </div>
  );
};

export default AdminAnalytics;