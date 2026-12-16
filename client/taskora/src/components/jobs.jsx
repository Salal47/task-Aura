import { useState } from "react";
import Bids from "./bids";
import BidForm from "./addBid";
import { getApiUrl, GetToken } from "../../utlis/getToken";
import OfficePreview from "./filesView";

function JobsComponent({ props: job }) {
  const [showBids, setShowBids] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(null); // { key, url, name, type, canDelete }
  const [busyKey, setBusyKey] = useState(null);
  const [savedResources, setSavedResources] = useState(null); // set after a delete
  console.log("TRY FIXING === ");
  if (!job) return null;

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("User_detail") || "null");
  } catch {
    user = null;
  }

  const isWorker = user?.role_details?.role_name === "Worker";
  const isOpen = (job.Job_Status || job.Status) === "open";

  const resources = (() => {
    try {
      const raw = savedResources ?? job.resources;
      const parsed = typeof raw === "string" ? JSON.parse(raw || "[]") : raw;
      return Array.isArray(parsed) ? parsed : parsed ? [parsed] : [];
    } catch (error) {
      console.error("Invalid resources JSON:", error);
      return [];
    }
  })();

  async function fileRequest(path, key, method = "GET") {
    const token = await GetToken();
    const query = new URLSearchParams({ jobId: job.ROWID, key }).toString();
    const response = await fetch(getApiUrl(`${path}?${query}`), {
      method,
      headers: { Authorization: token }
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.error || `Request failed (${response.status})`);
    }
    return result;
  }

  async function openPreview(file) {
    try {
      setMessage("");
      setBusyKey(file.key);
      const result = await fileRequest("files/preview", file.key);
      setPreview({ ...result, key: file.key });
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusyKey(null);
    }
  }

  async function deleteFile() {
    if (!window.confirm(`Delete ${preview.name}?`)) return;

    try {
      setBusyKey(preview.key);
      const result = await fileRequest("files", preview.key, "DELETE");
      setSavedResources(result.resources);
      setPreview(null);
      setMessage("File deleted.");
    } catch (err) {
      setPreview(null);
      setMessage(err.message);
    } finally {
      setBusyKey(null);
    }
  }

  async function addBid(data) {
    try {
      const token = await GetToken();

      const response = await fetch(getApiUrl(`createBid/${job.ROWID}`), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${token}`
        },
        body: JSON.stringify({ Bid_Amount: data.Bid })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not place bid.");
      }

      setMessage("Bid placed successfully.");
      setShowForm(false);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="w-full max-w-md flex justify-center flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-md">

      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          {job.Job_Status || job.Status}
        </span>

        <span className="text-2xl font-bold text-green-600">
          {job.Budget}
        </span>
      </div>

      <div className="mb-5 space-y-2">
        <h2 className="text-xl font-bold text-gray-900">
          {job.Job_Title}
        </h2>

        <p className="text-sm leading-6 text-gray-500">
          {job.Description}
        </p>

        <p className="text-sm font-semibold text-blue-600">
          {job.Location}
        </p>
      </div>

      {/* Job files */}
      {resources.length > 0 && (
        <div className="mb-4 space-y-2">
          {resources.map((file) => (
            <button
              key={file.key}
              type="button"
              onClick={() => openPreview(file)}
              disabled={busyKey !== null}
              className="w-full truncate rounded-xl border border-gray-200 bg-gray-100 px-3 py-4 font-medium text-blue-600"
            >
              {busyKey === file.key ? "Loading..." : `Preview ${file.name}`}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-row gap-3">
        <button
          onClick={() => setShowBids(!showBids)}
          className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white"
        >
          {showBids ? "Hide Bids" : "Show Bids"}
        </button>

        {isWorker && isOpen && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white"
          >
            Place a bid
          </button>
        )}
      </div>

      {!isOpen && <div>The job has been closed.</div>}

      <p role="status">{message}</p>

      {showForm && isWorker && isOpen && (
        <BidForm data_callback={addBid} />
      )}

      {showBids && (
        <div className="Bid">
          Bid list
          {(job.All_Bids || []).map((bid) => (
            <Bids key={bid.ROWID} bider={bid} jobId={job.ROWID} />
          ))}
        </div>
      )}

      {/* File preview */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full text-center">
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setPreview(null)}
              className="absolute -top-10 right-0 text-white text-2xl"
            >
              &times;
            </button>

            {preview.type.startsWith("image/") && (
              <img
                src={preview.url}
                alt={preview.name}
                className="max-h-[75vh] w-full object-contain rounded-lg"
              />
            )}
            {preview.type.startsWith("video/") && (
              <video src={preview.url} controls className="max-h-[75vh] w-full rounded-lg" />
            )}
            {preview.type === "application/pdf" && (
              <a href={preview.url} target="_blank" rel="noreferrer" className="text-white underline">
                Open {preview.name}
              </a>
            )}

            {preview.type === "application/vnd.openxmlformats-officedocument.presentationml.presentation" && (
              <OfficePreview fileUrl={preview.url} />
            )}

            {preview.canDelete && (
              <button
                type="button"
                onClick={deleteFile}
                disabled={busyKey !== null}
                className="mt-4 rounded-xl bg-red-600 px-6 py-2 font-semibold text-white"
              >
                {busyKey ? "Deleting..." : "Delete file"}
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default JobsComponent;