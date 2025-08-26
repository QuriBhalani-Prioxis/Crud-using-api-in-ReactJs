"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Event = {
  eventSid: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  organizer: string;
  status: number;
  createdAt: string;
  lastModifiedAt: string;
};

export default function EventDetails() {
  const { sid } = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchEvent = () => {
    if (!sid) return;

    fetch(`https://localhost:7176/api/Event/${sid}`)
      .then(async (res) => {
        const text = await res.text();
        try {
          const json = JSON.parse(text);
          setEvent(json);
        } catch {
          console.error("Failed to parse JSON:", text);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching event:", err);
        setLoading(false);
      });
  };

  const handleDelete = async () => {
    if (!event) return;
    if (
      !confirm(
        `Are you sure you want to delete the event at "${event.location}"?`
      )
    )
      return;

    try {
      const res = await fetch(
        `https://localhost:7176/api/Event/${event.location}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to delete event");
      }

      alert("Event deleted successfully!");
      router.push("/events");
    } catch (err) {
      console.error(err);
      alert("Failed to delete event");
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [sid]);

  if (loading) return <p className="text-center mt-5">Loading event...</p>;
  if (!event) return <p className="text-center mt-5">Event not found.</p>;

  return (
    <div className="container my-5">
      <div className="mb-3">
        <button
          className="btn btn-light"
          onClick={() => router.push("/events")}
        >
          ← Back to Events
        </button>
      </div>

      <div className="card shadow-lg">
        <div className="card-body">
          <h2 className="card-title">{event.title}</h2>
          <h6 className="card-subtitle mb-3 text-muted">{event.location}</h6>
          <p>
            <strong>Start:</strong> {new Date(event.startDate).toLocaleString()}
          </p>
          <p>
            <strong>End:</strong> {new Date(event.endDate).toLocaleString()}
          </p>
          <p>{event.description}</p>
          <p>
            <strong>Organizer:</strong> {event.organizer}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`badge ${
                event.status === 1 ? "bg-success" : "bg-secondary"
              }`}
            >
              {event.status === 1 ? "Active" : "Inactive"}
            </span>
          </p>
          <p className="text-muted">
            <small>
              Created: {new Date(event.createdAt).toLocaleString()} <br />
              Last Modified: {new Date(event.lastModifiedAt).toLocaleString()}
            </small>
          </p>

          <div className="mt-3">
            <button
              className="btn btn-outline-danger me-2"
              onClick={handleDelete}
            >
              Delete
            </button>
            <button
              className="btn btn-outline-primary"
              onClick={() =>
                router.push(`/events/addorupdate?sid=${event.eventSid}`)
              }
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
