"use client";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type Event = {
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  organizer: string;
  status: number;
};

export default function AddOrUpdateEvent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sid = searchParams.get("sid");

  const [formData, setFormData] = useState<Event>({
    title: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
    organizer: "",
    status: 1,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sid) {
      setLoading(true);
      fetch(`https://localhost:7176/api/Event/${sid}`)
        .then((res) => res.json())
        .then((data) => {
          setFormData({
            title: data.title,
            location: data.location,
            startDate: data.startDate.split("T")[0],
            endDate: data.endDate.split("T")[0],
            description: data.description,
            organizer: data.organizer,
            status: data.status,
          });
        })
        .catch((err) => console.error("Failed to fetch event:", err))
        .finally(() => setLoading(false));
    }
  }, [sid]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "status" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = sid
        ? `https://localhost:7176/api/Event/${sid}`
        : "https://localhost:7176/api/Event";

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to save event");

      router.push("/events");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">{sid ? "Update Event" : "Add Event"}</h2>

      {loading && <p>Loading...</p>}

      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-12">
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            name="organizer"
            placeholder="Organizer"
            value={formData.organizer}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="col-md-6">
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="form-select"
          >
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {sid ? "Update Event" : "Add Event"}
          </button>
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => router.push("/events")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
