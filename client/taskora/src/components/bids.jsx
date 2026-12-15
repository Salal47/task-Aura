import { useState } from "react";
import { getApiUrl, GetToken } from "../../utlis/getToken";

function Bids({ bider, jobId }) {
  const [message, setMessage] = useState('');
  let user = null;
  try { user = JSON.parse(localStorage.getItem("User_detail") || 'null'); } catch { user = null; }
  const isWorker = user?.role_details?.role_name === "Worker";

  async function acceptBid() {
    try {
      const token = await GetToken();
      const response = await fetch(getApiUrl(`UpdateBIDStatus/${bider.ROWID}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Zoho-oauthtoken ${token}` },
        body: JSON.stringify({ Status: "Accepted" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not accept bid.');
      const closeResponse = await fetch(getApiUrl(`UpdateJobStatus/${jobId}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Zoho-oauthtoken ${token}` },
        body: JSON.stringify({ Job_Status: "Closed" }),
      });
      const closeResult = await closeResponse.json();
      if (!closeResponse.ok) throw new Error(closeResult.error || 'Bid accepted, but the job could not be closed.');
      setMessage('Bid accepted.');
    } catch (err) { setMessage(err.message); }
  }

  return (
    <div className="flex m-2 px-8 py-5 justify-between shadow bg-amber-600 rounded-4xl">
      <div className="text-white">{bider.worker_id}</div>
      <div className="text-green-100">{bider.Bid_Amount} $</div>
      {!isWorker && bider.Status !== 'Accepted' && <button onClick={acceptBid}>Accept bid</button>}
      {message && <span role="status">{message}</span>}
    </div>
  );
}

export default Bids;
