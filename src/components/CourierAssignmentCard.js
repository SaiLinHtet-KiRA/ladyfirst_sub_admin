"use client";

import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "@/lib/api";

async function readApiResponse(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return text;
  }
}

function getErrorMessage(data, fallback) {
  if (typeof data === "string") {
    return data.trim().startsWith("<!DOCTYPE") ? fallback : data || fallback;
  }

  return data?.detail || data?.error || fallback;
}

function formatDate(value) {
  return value ? new Date(value).toLocaleString() : "-";
}

export default function CourierAssignmentCard({
  assignedCourierId,
  assignedCourierEmail,
  assignedAt,
  onAssignmentChange,
  title = "Courier Assignment",
  description = "Choose the courier responsible for this delivery.",
}) {
  const currentCourierId = assignedCourierId
    ? String(assignedCourierId)
    : "";
  const [couriers, setCouriers] = useState([]);
  const [selectedCourierId, setSelectedCourierId] = useState(currentCourierId);
  const [loadingCouriers, setLoadingCouriers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    setSelectedCourierId(currentCourierId);
  }, [currentCourierId]);

  useEffect(() => {
    let active = true;

    async function loadCouriers() {
      setLoadingCouriers(true);
      setError("");

      try {
        const response = await apiFetch("/users/", {
          headers: { Accept: "application/json" },
        });
        const data = await readApiResponse(response);

        if (!response.ok) {
          throw new Error(getErrorMessage(data, "Unable to load couriers."));
        }

        const users = Array.isArray(data)
          ? data
          : Array.isArray(data?.results)
            ? data.results
            : [];

        if (active) {
          setCouriers(users.filter((item) => item.is_courier));
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Unable to load couriers.");
        }
      } finally {
        if (active) {
          setLoadingCouriers(false);
        }
      }
    }

    loadCouriers();
    return () => {
      active = false;
    };
  }, []);

  const selectedCourier = useMemo(
    () =>
      couriers.find((courier) => String(courier.id) === selectedCourierId),
    [couriers, selectedCourierId],
  );

  async function saveAssignment(courierId) {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await onAssignmentChange(courierId);
      setSuccess(courierId ? "Courier assigned successfully." : "Courier unassigned successfully.");
    } catch (assignmentError) {
      setError(assignmentError.message || "Unable to update courier assignment.");
    } finally {
      setSubmitting(false);
    }
  }

  const hasCurrentCourierOption = couriers.some(
    (courier) => String(courier.id) === currentCourierId,
  );

  return (
    <div className="mt-6 rounded-[24px] border border-sky-200 bg-[linear-gradient(180deg,_#f0f9ff_0%,_#ffffff_100%)] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
        {title}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-slate-950">
        Assign A Courier
      </h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <select
          value={selectedCourierId}
          onChange={(event) => {
            setSelectedCourierId(event.target.value);
            setError("");
            setSuccess("");
          }}
          disabled={loadingCouriers || submitting}
          className="h-12 min-w-0 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none disabled:cursor-not-allowed disabled:bg-slate-100"
        >
          <option value="">
            {loadingCouriers ? "Loading couriers..." : "Select a courier"}
          </option>
          {currentCourierId && !hasCurrentCourierOption ? (
            <option value={currentCourierId}>
              {assignedCourierEmail || `Courier #${currentCourierId}`}
            </option>
          ) : null}
          {couriers.map((courier) => (
            <option key={courier.id} value={String(courier.id)}>
              {courier.email || courier.username || `Courier #${courier.id}`}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => saveAssignment(Number(selectedCourierId))}
          disabled={
            submitting ||
            loadingCouriers ||
            !selectedCourierId ||
            selectedCourierId === currentCourierId
          }
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-950 px-5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {submitting ? "Saving..." : "Assign Courier"}
        </button>
      </div>

      {!loadingCouriers && couriers.length === 0 && !error ? (
        <p className="mt-3 text-sm text-amber-700">
          No courier accounts are available. Mark a user as a courier first.
        </p>
      ) : null}

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Currently Assigned
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {assignedCourierEmail || "No courier assigned"}
            </p>
            {assignedCourierId ? (
              <p className="mt-1 text-xs text-slate-500">
                Assigned {formatDate(assignedAt)}
              </p>
            ) : null}
          </div>

          {assignedCourierId ? (
            <button
              type="button"
              onClick={() => saveAssignment(null)}
              disabled={submitting}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-rose-200 bg-white px-4 text-sm font-medium text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Unassign
            </button>
          ) : null}
        </div>
      </div>

      {selectedCourier && selectedCourierId !== currentCourierId ? (
        <p className="mt-3 text-xs text-slate-500">
          Ready to assign {selectedCourier.email || selectedCourier.username}.
        </p>
      ) : null}
      {error ? <p className="mt-3 text-sm text-rose-700">{error}</p> : null}
      {success ? <p className="mt-3 text-sm text-emerald-700">{success}</p> : null}
    </div>
  );
}
