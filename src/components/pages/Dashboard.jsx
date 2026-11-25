import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Users,
  AlertCircle,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Interviews",
    value: "156",
    description: "Total interview bookings",
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Upcoming Interviews",
    value: "28",
    description: "Scheduled interviews",
    icon: CalendarDays,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "Completed Interviews",
    value: "98",
    description: "Successfully completed",
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Pending Feedback",
    value: "12",
    description: "Awaiting feedback",
    icon: AlertCircle,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

const upcomingInterviews = [
  {
    id: "AMP-000101",
    student: "Student A",
    country: "Australia",
    university: "University 1",
    subject: "Master of IT",
    date: "02 Dec 2026",
    time: "10:30 AM",
    agent: "Sunrise Education",
    status: "Upcoming",
  },
  {
    id: "AMP-000102",
    student: "Student B",
    country: "United Kingdom",
    university: "University 3",
    subject: "MBA",
    date: "02 Dec 2026",
    time: "12:00 PM",
    agent: "Everest Visa",
    status: "Upcoming",
  },
  {
    id: "AMP-000103",
    student: "Student C",
    country: "Australia",
    university: "University 2",
    subject: "Master of Business",
    date: "03 Dec 2026",
    time: "09:00 AM",
    agent: "Global Education",
    status: "Upcoming",
  },
  {
    id: "AMP-000104",
    student: "Student D",
    country: "Canada",
    university: "University 4",
    subject: "Computer Science",
    date: "03 Dec 2026",
    time: "02:30 PM",
    agent: "Sunrise Education",
    status: "Upcoming",
  },
];

const recentInterviews = [
  {
    id: "AMP-000105",
    student: "Student E",
    agent: "Sunrise Education",
    university: "University 1",
    date: "01 Dec 2026",
    status: "Completed",
  },
  {
    id: "AMP-000106",
    student: "Student F",
    agent: "Everest Visa",
    university: "University 2",
    date: "01 Dec 2026",
    status: "Not Joined",
  },
  {
    id: "AMP-000107",
    student: "Student G",
    agent: "Global Education",
    university: "University 3",
    date: "30 Nov 2026",
    status: "Completed",
  },
];

const statusStyles = {
  Upcoming: "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  "Not Joined": "bg-red-50 text-red-700",
  Cancelled: "bg-gray-100 text-gray-600",
};

const Dashboard = ({ role = "agent" }) => {
  const isOfficer = role.toLowerCase() === "officer";
  const interviews = isOfficer
    ? upcomingInterviews
    : upcomingInterviews.filter(
        (item) => item.agent === "Sunrise Education"
      );

  const recent = isOfficer
    ? recentInterviews
    : recentInterviews.filter(
        (item) => item.agent === "Sunrise Education"
      );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-4">
      <div className="mb-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 md:text-2xl">
              Dashboard Overview
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Welcome back! Here's an overview of interview activities.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5">
            <TrendingUp size={18} className="text-emerald-600" />
            <span className="text-sm font-medium text-gray-700">
              Interview Management
            </span>
          </div>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}>
                  <Icon size={23} className={item.color} />
                </div>

                <span className="text-xs font-medium text-gray-400">
                  Overview
                </span>
              </div>

              <h3 className="mt-5 text-sm font-medium text-gray-500">
                {item.title}
              </h3>

              <p className="mt-1 text-3xl font-bold text-gray-800">
                {item.value}
              </p>

              <p className="mt-2 text-xs text-gray-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* INTERVIEW SCHEDULE */}

      <div className="mb-7 rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Upcoming Interview Schedule
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Overview of scheduled student interviews.
            </p>
          </div>

          <Link
            to={isOfficer ? "/officer-view" : "/agent-view"}
            className="flex items-center gap-2 text-sm font-semibold text-[#05665A] hover:text-[#03473E]"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-212.5 text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                  Reference No.
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                  Student
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                  University
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                  Subject
                </th>
                {isOfficer && (
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Agent
                  </th>
                )}
                <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                  Date & Time
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {interviews.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 text-sm font-semibold text-[#05665A]">
                    {item.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {item.student}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.country}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {item.university}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {item.subject}
                  </td>

                  {isOfficer && (
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.agent}
                    </td>
                  )}

                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-700">{item.date}</p>
                    <p className="mt-1 text-xs text-gray-400">{item.time}</p>
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* BOTTOM SECTION */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* STATUS OVERVIEW */}

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">
            Interview Status Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Summary of interview booking statuses.
          </p>

          <div className="mt-6 space-y-5">
            {[
              { label: "Completed", value: 98, color: "bg-emerald-500", percent: 63 },
              { label: "Upcoming", value: 28, color: "bg-blue-500", percent: 18 },
              { label: "Not Joined", value: 18, color: "bg-red-500", percent: 12 },
              { label: "Cancelled", value: 12, color: "bg-gray-400", percent: 7 },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">
                    {item.label}
                  </span>

                  <span className="text-sm font-semibold text-gray-800">
                    {item.value}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT INTERVIEWS */}

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Recent Interviews
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Recently updated interview records.
              </p>
            </div>

            <ClipboardList size={22} className="text-gray-400" />
          </div>

          <div className="mt-5 space-y-4">
            {recent.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#05665A]">
                    <Users size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {item.student}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {item.id} · {item.date}
                    </p>
                  </div>
                </div>

                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.status]}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
