import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, PlusCircle, Sparkles, ArrowRight } from "lucide-react";
import api from "../api";
import Card3D from "../components/Card3d.jsx";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    api
      .get("/events")
      .then(({ data }) => setEvents(Array.isArray(data) ? data : data?.events || []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);

  const now = new Date();
  const upcomingCount = events.filter((e) => new Date(e.date) >= now).length;
  const createdByYou = events.filter((e) => {
    if (!user?._id && !user?.id) return false;
    const owner = e.createdBy?._id || e.createdBy;
    return owner === user._id || owner === user.id;
  }).length;

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Welcome back,{" "}
          <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
            {user?.name || "Organizer"}
          </span>
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Your 3D Event Command Center — manage schedules, venues, and listings.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Card3D>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Events
          </p>
          <p className="mt-3 text-4xl font-bold text-white">
            {loading ? "…" : events.length}
          </p>
        </Card3D>

        <Card3D>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Upcoming Events
          </p>
          <p className="mt-3 text-4xl font-bold text-sky-400">
            {loading ? "…" : upcomingCount}
          </p>
        </Card3D>

        <Card3D>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Created by You
          </p>
          <p className="mt-3 text-4xl font-bold text-indigo-400">
            {loading ? "…" : createdByYou}
          </p>
        </Card3D>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card3D className="flex flex-col justify-between gap-6">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-400/20">
              <PlusCircle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white">Launch a New Event</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Add title, schedule, venue, and description in seconds.
            </p>
          </div>
          <Link
            to="/create"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <Sparkles className="h-4 w-4" />
            Create Event
          </Link>
        </Card3D>

        <Card3D className="flex flex-col justify-between gap-6">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-400/20">
              <Calendar className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white">Browse All Events</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              View upcoming schedules, inspect details, and manage your listings.
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            See Events
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card3D>
      </div>
    </main>
  );
}
