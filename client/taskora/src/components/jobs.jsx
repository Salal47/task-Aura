import { useState } from "react";
import Bids from "./bids";
import BidForm from "./addBid";
import { getApiUrl, GetToken } from "../../utlis/getToken";

function JobsComponent({ props: job }) {
  const [showBids, setShowBids] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  if (!job) return null;
  let user = null;
  try { user = JSON.parse(localStorage.getItem("User_detail") || 'null'); } catch { user = null; }
  const isWorker = user?.role_details?.role_name === "Worker";
  const isOpen = (job.Job_Status || job.Status) === "Open";

  async function addBid(data) {
    try {
      const token = await GetToken();
      const response = await fetch(getApiUrl(`createBid/${job.ROWID}`), {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Zoho-oauthtoken ${token}` },
        body: JSON.stringify({ Bid_Amount: data.Bid }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not place bid.');
      setMessage('Bid placed successfully.');
      setShowForm(false);
    } catch (err) { setMessage(err.message); }
  }

  return (
    <div className="w-full max-w-md flex justify-center flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">{job.Job_Status || job.Status}</span>
        <span className="text-2xl font-bold text-green-600">{job.Budget}</span>
      </div>
      <div className="mb-5 space-y-2">
        <h2 className="text-xl font-bold text-gray-900">{job.Job_Title}</h2>
        <p className="text-sm leading-6 text-gray-500">{job.Description}</p>
        <p className="text-sm font-semibold text-blue-600">{job.Location}</p>
      </div>
      <div className="flex flex-row gap-3">
        <button onClick={() => setShowBids(!showBids)} className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white">{showBids ? "Hide Bids" : "Show Bids"}</button>
        {isWorker && isOpen && <button onClick={() => setShowForm(!showForm)} className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white">Place a bid</button>}
      </div>
      {!isOpen && <div>The job has been closed.</div>}
      {message && <p role="status">{message}</p>}
      {showForm && <BidForm data_callback={addBid} />}
      {showBids && <div className="Bid">Bid list{(job.All_Bids || []).map((bid) => <Bids key={bid.ROWID} bider={bid} jobId={job.ROWID} />)}</div>}
    </div>
  );
}

export default JobsComponent;
