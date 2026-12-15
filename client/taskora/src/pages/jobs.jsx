import { useEffect, useState } from "react";
import JobsComponent from "../components/jobs";
import { getApiUrl, GetToken } from "../../utlis/getToken";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function getData() {
      try {
        const token = await GetToken();
        const response = await fetch(getApiUrl("GetJobs"), {
          headers: { Authorization: `Zoho-oauthtoken ${token}` },
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Unable to load jobs.");
        if (!cancelled) setJobs(payload.data2 || []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    getData();
    return () => { cancelled = true; };
  }, []);

  if (loading) return <div className="flex w-full justify-center">Loading jobs…</div>;
  if (error) return <div role="alert" className="p-4 text-red-700">{error}</div>;
  return <div className="flex flex-wrap justify-center gap-4">{jobs.map((job) => <JobsComponent key={job.ROWID} props={job} />)}</div>;
}

export default Jobs;
