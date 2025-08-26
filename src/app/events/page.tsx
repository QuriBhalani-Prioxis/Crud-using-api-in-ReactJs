"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

type Meta = {
  page: number;
  page_size: number;
  total_results: number;
  total_page_num: number;
};

type Filter = {
  key: string;
  value: string | number;
  condition: string;
};

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchInput, setSearchInput] = useState("");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [sortColumn, setSortColumn] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [filters, setFilters] = useState<Filter[]>([]);
  const [meta, setMeta] = useState<Meta | null>(null);

  const [selectedFilterKey, setSelectedFilterKey] = useState("");
  const [filterValue, setFilterValue] = useState("");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");

  const router = useRouter();

  const fetchEvents = () => {
    setLoading(true);

    const queryParams: Record<string, string> = {
      SearchText: searchText,
      Page: page.toString(),
      PageSize: pageSize.toString(),
      SortColumn: sortColumn,
      SortOrder: sortOrder,
    };

    if (filters.length > 0) {
      queryParams.Filters = JSON.stringify(filters);
    }

    const query = new URLSearchParams(queryParams);

    console.log(
      "📡 Fetching:",
      `https://localhost:7176/api/Event?${query.toString()}`
    );

    fetch(`https://localhost:7176/api/Event?${query.toString()}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const text = await res.text();
        try {
          const json = JSON.parse(text);
          setEvents(json.result ?? []);
          setMeta(json.meta ?? null);
        } catch {
          console.error("Failed to parse JSON, response was:", text);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching events:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEvents();
  }, [searchText, page, pageSize, sortColumn, sortOrder, filters]);

  useEffect(() => {
    console.log("Filters changed:", filters);
  }, [filters]);

  const handleFilterApply = () => {
    if (selectedFilterKey === "DateRange" && startDateFilter && endDateFilter) {
      setFilters([
        { key: "StartDate", value: startDateFilter, condition: ">=" },
        { key: "EndDate", value: endDateFilter, condition: "<=" },
      ]);
      setPage(1);
    } else if (selectedFilterKey && filterValue) {
      setFilters([
        { key: selectedFilterKey, value: filterValue, condition: "=" },
      ]);
      setPage(1);
    }
  };

  const clearAllFilters = () => {
    setFilters([]);
    setSelectedFilterKey("");
    setFilterValue("");
    setStartDateFilter("");
    setEndDateFilter("");
    setSearchInput("");
    setSearchText("");
    setPage(1);
  };

  if (loading) return <p className="text-center mt-5">Loading events...</p>;

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">All Events</h1>
        <Link href="/events/addorupdate" className="btn btn-success">
          Add Event
        </Link>
      </div>

      <div className="row mb-3">
        <div className="col-md-4">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search events..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setSearchText(searchInput);
                  setPage(1);
                }
              }}
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => {
                setSearchText(searchInput);
                setPage(1);
              }}
            >
              Search
            </button>
          </div>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={selectedFilterKey}
            onChange={(e) => {
              setSelectedFilterKey(e.target.value);
              setFilterValue("");
              setStartDateFilter("");
              setEndDateFilter("");
            }}
          >
            <option value="">Select Filter</option>
            <option value="Location">Location</option>
            <option value="Organizer">Organizer</option>
            <option value="DateRange">Date Range</option>
          </select>
        </div>

        <div className="col-md-3">
          {selectedFilterKey === "DateRange" ? (
            <div className="row g-2">
              <div className="col-6">
                <input
                  type="date"
                  className="form-control"
                  placeholder="Start Date"
                  value={startDateFilter}
                  onChange={(e) => setStartDateFilter(e.target.value)}
                />
              </div>
              <div className="col-6">
                <input
                  type="date"
                  className="form-control"
                  placeholder="End Date"
                  value={endDateFilter}
                  onChange={(e) => setEndDateFilter(e.target.value)}
                />
              </div>
            </div>
          ) : (
            <input
              type="text"
              className="form-control"
              placeholder={`Enter ${selectedFilterKey.toLowerCase()}...`}
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              disabled={!selectedFilterKey}
            />
          )}
        </div>

        <div className="col-md-2 d-flex gap-2">
          <button
            className="btn btn-primary w-50"
            onClick={handleFilterApply}
            disabled={
              selectedFilterKey === "DateRange"
                ? !startDateFilter || !endDateFilter
                : !selectedFilterKey || !filterValue
            }
          >
            Apply
          </button>
          <button className="btn btn-secondary w-50" onClick={clearAllFilters}>
            Clear All
          </button>
        </div>
      </div>

      {filters.length > 0 && (
        <div className="row mb-3">
          <div className="col-12">
            <div className="d-flex align-items-center">
              <span className="me-2">Active filters:</span>
              {filters.map((filter, index) => (
                <span key={index} className="badge bg-info me-2">
                  {filter.key} {filter.condition} {filter.value}
                  <button
                    type="button"
                    className="btn-close btn-close-white ms-1"
                    aria-label="Close"
                    onClick={() => {
                      const newFilters = [...filters];
                      newFilters.splice(index, 1);
                      setFilters(newFilters);
                    }}
                  ></button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="row mb-3">
        <div className="col-md-3">
          <label htmlFor="sortColumn" className="form-label">
            Sort by:
          </label>
          <select
            id="sortColumn"
            className="form-select"
            value={sortColumn}
            onChange={(e) => {
              setSortColumn(e.target.value);
              setPage(1);
            }}
          >
            <option value="createdAt">Created Date</option>
            <option value="title">Title</option>
            <option value="location">Location</option>
            <option value="startDate">Start Date</option>
          </select>
        </div>

        <div className="col-md-2">
          <label htmlFor="sortOrder" className="form-label">
            Order:
          </label>
          <select
            id="sortOrder"
            className="form-select"
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setPage(1);
            }}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <div className="row g-4">
        {events.filter((e) => e.status === 1).length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info text-center">
              {filters.length > 0 || searchText
                ? "No active events match your search criteria."
                : "No active events found."}
            </div>
          </div>
        ) : (
          events
            .filter((event) => event.status === 1)
            .map((event) => (
              <div key={event.eventSid} className="col-12 col-md-6 col-lg-4">
                <div
                  className="card h-100 shadow-sm"
                  style={{ cursor: "pointer" }}
                  onClick={() => router.push(`/events/${event.eventSid}`)}
                >
                  <div className="card-body">
                    <h5 className="card-title">{event.title}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">
                      {event.location}
                    </h6>
                    <p className="card-text text-truncate">
                      {event.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="badge bg-success">Active</span>
                      <small className="text-muted">
                        {new Date(event.startDate).toLocaleDateString()} -{" "}
                        {new Date(event.endDate).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))
        )}
      </div>

      {meta && meta.total_page_num > 1 && (
        <div className="d-flex justify-content-center mt-4">
          <nav>
            <ul className="pagination">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => setPage(page - 1)}>
                  Previous
                </button>
              </li>
              {Array.from({ length: meta.total_page_num }, (_, i) => (
                <li
                  key={i + 1}
                  className={`page-item ${page === i + 1 ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => setPage(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${
                  page === meta.total_page_num ? "disabled" : ""
                }`}
              >
                <button className="page-link" onClick={() => setPage(page + 1)}>
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
