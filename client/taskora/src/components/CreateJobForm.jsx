import { useState } from 'react';
import { getApiUrl, GetToken } from '../../utlis/getToken';

function CreateJobForm() {
  const [formData, setFormData] = useState({ Job_Title: '', Budget: '', Location: '', Description: '', Skill:'', StartTime:'' , Duration_Hours:'' });
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [resources, setResources] = useState([]);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const token = await GetToken();
      const body = new FormData();
      Object.entries(formData).forEach(([key, value]) => body.append(key, value));
      resources.forEach((file) => body.append('resources', file));
      const response = await fetch(getApiUrl('CreateJob'), {
        method: 'POST',
        headers: { Authorization: `${token}` },
        body,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || result.Error || 'Could not create the job.');
      setMessage('Job posted successfully.');
      setFormData({ Job_Title: '', Budget: '', Location: '', Description: '' });
      setResources([]);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <form className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-200 flex flex-col gap-4" onSubmit={handleSubmit}>
        <input required name="Job_Title" value={formData.Job_Title} onChange={handleChange} placeholder="Job title" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <input required name="Budget" type="number" min="1" value={formData.Budget} onChange={handleChange} placeholder="Budget" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <input name="Location" value={formData.Location} onChange={handleChange} placeholder="Location" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <input name="Skill" value={formData.Skill} onChange={handleChange} placeholder="Skills" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <input name="StartTime" type='datetime-local' value={formData.StartTime} onChange={handleChange} placeholder="Start Time" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <input name="Duration_Hours" type='number' value={formData.Duration_Hours} onChange={handleChange} placeholder="Duration_Hours" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <textarea name="Description" value={formData.Description} onChange={handleChange} placeholder="Description" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
        <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
          Attach images, videos, or PDFs (up to 5 files, 25 MB each)
          <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,video/mp4,video/webm,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation" multiple onChange={(e) => setResources(Array.from(e.target.files || []))} className="w-full text-sm" />
        </label>
        {resources.length > 0 && <ul className="text-sm text-gray-600">{resources.map((file) => <li key={`${file.name}-${file.lastModified}`}>{file.name}</li>)}</ul>}
        <button disabled={saving} className="w-full py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg disabled:opacity-60" type="submit">{saving ? 'Posting…' : 'Post a job'}</button>
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  );
}

export default CreateJobForm;
