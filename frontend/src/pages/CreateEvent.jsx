import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import api from "../api";
import Card3D from "../components/Card3d.jsx";

export default function CreateEvent() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) {
      setError("Title and date are required.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/events", {
        title: form.title.trim(),
        date: form.date,
        location: form.location.trim(),
        description: form.description.trim(),
      });
      navigate("/events");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create event.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400";

  return (
    <main className="relative z-10 mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">Create New Event</h1>
        <p className="mt-1 text-sm text-slate-400">
          Fill in the details below to publish your event to the command center.
        </p>
      </div>

      <Card3D>
        {error && (
          <div className="mb-5 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Event Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={onChange}
              placeholder="e.g., Annual Tech Summit"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={onChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Venue / Location
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={onChange}
                placeholder="e.g., Main Auditorium"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              value={form.description}
              onChange={onChange}
              placeholder="Brief overview of the event..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
          >
            <PlusCircle className="h-4 w-4" />
            {loading ? "Publishing..." : "Publish Event"}
          </button>
        </form>
      </Card3D>
    </main>
  );
}
