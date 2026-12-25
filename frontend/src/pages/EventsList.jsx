import { useEffect, useState } from "react";
import { MapPin, Calendar, Trash2 } from "lucide-react";
import api from "../api";
import Card3D from "../components/Card3d.jsx";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = () => {
    setLoading(true);
    api
      .get("/events")
      .then(({ data }) => setEvents(Array.isArray(data) ? data : data?.events || []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/events/${id}`);
      setEvents((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">All Events</h1>
          <p className="mt-1 text-sm text-slate-400">
            Browse upcoming schedules and manage your published listings.
          </p>
        </div>
        <span className="rounded-full border border-white/10 bg-slate-900/80 px-3.5 py-1 text-xs font-semibold text-sky-300">
          {events.length} total
        </span>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400">Loading events…</p>
      ) : events.length === 0 ? (
        <Card3D>
          <p className="text-center text-sm text-slate-400">
            No events yet. Head to <span className="text-sky-400">Create Event</span> to publish your first one.
          </p>
        </Card3D>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => (
            <Card3D key={ev._id} className="flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">{ev.title}</h2>
                {ev.description && (
                  <p className="mt-2 text-sm text-slate-400">{ev.description}</p>
                )}
              </div>

              <div className="space-y-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-sky-400" />
                  <span>{ev.date ? new Date(ev.date).toLocaleDateString() : "TBD"}</span>
                </div>
                {ev.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    <span>{ev.location}</span>
                  </div>
                )}
                <button
                  onClick={() => handleDelete(ev._id)}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </Card3D>
          ))}
        </div>
      )}
    </main>
  );
}
