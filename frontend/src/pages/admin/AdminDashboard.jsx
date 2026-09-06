import { useTranslation } from "react-i18next";
import {
  HiChatBubbleLeftRight,
  HiEye,
  HiCake,
  HiArrowTrendingUp,
} from "react-icons/hi2";

import { dashboardStats, messages } from "../../data/adminData";

const AdminDashboard = () => {
  const { t } = useTranslation();

  const statCards = [
    {
      title: t("adminDashboard.stats.totalVisitors"),
      value: dashboardStats.totalVisitors.toLocaleString(),
      subtitle: t("adminDashboard.stats.visitorsToday", {
        count: dashboardStats.visitorsToday,
      }),
      icon: HiEye,
    },
    {
      title: t("adminDashboard.stats.messages"),
      value: dashboardStats.totalMessages,
      subtitle: t("adminDashboard.stats.unread", {
        count: dashboardStats.unreadMessages,
      }),
      icon: HiChatBubbleLeftRight,
    },
    {
      title: t("adminDashboard.stats.menuItems"),
      value: dashboardStats.totalMenuItems,
      subtitle: t("adminDashboard.stats.currentlyListed"),
      icon: HiCake,
    },
    {
      title: t("adminDashboard.stats.popularItem"),
      value: dashboardStats.popularItem,
      subtitle: t("adminDashboard.stats.mostViewed"),
      icon: HiArrowTrendingUp,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
          {t("adminDashboard.overview")}
        </p>

        <h2 className="mt-2 font-display text-3xl text-coffee-dark sm:text-4xl">
          {t("adminDashboard.greeting")}
        </h2>

        <p className="mt-2 text-sm text-coffee-muted">
          {t("adminDashboard.description")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-coffee-dark/10 bg-white p-5 shadow-[0_4px_20px_rgba(36,26,21,0.04)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-coffee-muted">
                    {stat.title}
                  </p>

                  <p className="mt-3 max-w-[180px] truncate font-display text-2xl text-coffee-dark">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-xs text-coffee-muted">
                    {stat.subtitle}
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ethiopian-green/10 text-ethiopian-green">
                  <Icon className="text-lg" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-coffee-dark/10 bg-white">
          <div className="flex items-center justify-between border-b border-coffee-dark/10 p-5">
            <div>
              <h3 className="font-display text-xl text-coffee-dark">
                {t("adminDashboard.messages.title")}
              </h3>

              <p className="mt-1 text-xs text-coffee-muted">
                {t("adminDashboard.messages.description")}
              </p>
            </div>

            <a
              href="/admin/messages"
              className="text-xs font-semibold text-ethiopian-green transition-colors hover:text-coffee-dark"
            >
              {t("adminDashboard.messages.viewAll")}
            </a>
          </div>

          <div>
            {messages.slice(0, 4).map((message) => (
              <div
                key={message.id}
                className="flex items-center gap-4 border-b border-coffee-dark/10 px-5 py-4 last:border-b-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coffee-surface text-sm font-semibold text-coffee-dark">
                  {message.name.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-coffee-dark">
                      {message.name}
                    </p>

                    {message.status === "unread" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                    )}
                  </div>

                  <p className="truncate text-xs text-coffee-muted">
                    {message.subject}
                  </p>
                </div>

                <span className="hidden text-[10px] text-coffee-muted sm:block">
                  {message.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-coffee-dark/10 bg-coffee-dark p-6 text-white">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-copper">
            {t("adminDashboard.quickActions.title")}
          </p>

          <h3 className="mt-3 font-display text-2xl">
            {t("adminDashboard.quickActions.heading")}
          </h3>

          <p className="mt-2 text-sm leading-6 text-white/60">
            {t("adminDashboard.quickActions.description")}
          </p>

          <div className="mt-6 grid gap-3">
            <a
              href="/admin/menu"
              className="rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-coffee-dark transition-transform hover:-translate-y-0.5"
            >
              {t("adminDashboard.quickActions.manageMenu")}
            </a>

            <a
              href="/admin/messages"
              className="rounded-xl border border-white/20 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t("adminDashboard.quickActions.viewMessages")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;