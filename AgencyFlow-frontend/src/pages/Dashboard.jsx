import { stats, recentProjects } from "../assets/data/stats";

export default function Dashboard() {
  return (
    <div>
      {/* Welcome */}
      <div className="mb-7">
        <p className="m-0 text-sm text-[var(--text-secondary)]">
          Welcome back 👋
        </p>

        <h2 className="mt-1 font-['Syne'] text-2xl font-bold text-[var(--text-primary)] md:text-[26px]">
          Here's what's happening
        </h2>
      </div>

      {/* Stat Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="cursor-default rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-shadow duration-150 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          >
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-secondary)] md:text-xs">
              {stat.label}
            </p>

            <p className="mb-2 font-['Syne'] text-3xl font-bold leading-none text-[var(--text-primary)] md:text-[32px]">
              {stat.value}
            </p>

            <span
              className={`rounded-full px-2 py-1 text-[11px] font-semibold md:text-xs ${
                stat.trend === "up"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-500"
              }`}
            >
              {stat.change} this week
            </span>
          </div>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card-bg)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4 md:px-6 md:py-5">
          <h3 className="font-['Syne'] text-sm font-semibold text-[var(--text-primary)] md:text-[15px]">
            Recent Projects
          </h3>

          <button className="text-xs font-medium text-[var(--accent)] md:text-[13px]">
            View all →
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[var(--hover-bg)]">
                {["Project", "Client", "Progress", "Due", "Status"].map((h) => (
                  <th
                    key={h}
                    className="px-6 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.05em] text-[var(--text-secondary)]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {recentProjects.map((proj, i) => (
                <tr
                  key={proj.id}
                  className={`transition-colors hover:bg-[var(--hover-bg)] ${
                    i > 0 ? "border-t border-[var(--border)]" : ""
                  }`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-[var(--text-primary)]">
                    {proj.name}
                  </td>

                  <td className="px-6 py-4 text-[13px] text-[var(--text-secondary)]">
                    {proj.client}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="h-1.5 max-w-[100px] flex-1 overflow-hidden rounded-full bg-[var(--border)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${proj.progress}%` }}
                        />
                      </div>

                      <span className="text-xs text-[var(--text-secondary)]">
                        {proj.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-[13px] text-[var(--text-secondary)]">
                    {proj.due}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={proj.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 p-4 md:hidden">
          {recentProjects.map((proj) => (
            <div
              key={proj.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {proj.name}
                  </h4>

                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {proj.client}
                  </p>
                </div>

                <StatusBadge status={proj.status} />
              </div>

              <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Progress</span>
                <span>{proj.progress}%</span>
              </div>

              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-[var(--accent)]"
                  style={{ width: `${proj.progress}%` }}
                />
              </div>

              <p className="text-xs text-[var(--text-secondary)]">
                Due: {proj.due}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const config = {
    active: {
      bg: "bg-green-100",
      color: "text-green-700",
      label: "Active",
    },

    review: {
      bg: "bg-yellow-100",
      color: "text-yellow-700",
      label: "In Review",
    },

    pending: {
      bg: "bg-indigo-100",
      color: "text-indigo-700",
      label: "Pending",
    },
  };

  const s = config[status] || config.pending;

  return (
    <span
      className={`${s.bg} ${s.color} rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize`}
    >
      {s.label}
    </span>
  );
}