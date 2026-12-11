import { useState } from 'react';

function CreateJobForm({data_callback}) {
  const [formData, setFormData] = useState({ WorkerName:'', Bid:0 });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    data_callback(formData);
  };

  return (
    <div>
        <form 
        className='max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-200 flex flex-col gap-4'
        onSubmit={handleSubmit}>
        <input
            name="WorkerName"
            value={formData.WorkerName}
            onChange={handleChange}
            placeholder="Item name"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Bid"
            type="number"
            value={formData.Bid}
            onChange={handleChange}
            placeholder="Bid amount"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Bid"
            type="text"
            value={formData.Bid}
            onChange={handleChange}
            placeholder="Location"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Bid"
            type="text"
            value={formData.Bid}
            onChange={handleChange}
            placeholder="amount"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Bid"
            type="datetime-local"
            value={formData.Bid}
            onChange={handleChange}
            placeholder="Start Date"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Bid"
            type="datetime-local"
            value={formData.Bid}
            onChange={handleChange}
            placeholder="Completed Date"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <button
            className='w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200 cursor-pointer'
            type="submit">Post A Job</button>
        </form>
    </div>
  );
}


export default CreateJobForm;