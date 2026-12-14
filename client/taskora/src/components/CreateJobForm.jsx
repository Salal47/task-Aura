import { useState } from 'react';
import GetToken from '../../utlis/getToken';
function CreateJobForm() {
  const [formData, setFormData] = useState({ Job_Title:'', Skill:0, Duration_Hours:0 , Budget:100 , Location: "" , Description:"" , "id":''});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    let user = JSON.parse(localStorage.getItem("User_detail"));
    setFormData((prev) => ({...prev , ['id'] : user.id}));
    let response = await fetch(`${import.meta.env.BASE_URL}/CreateJobs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Zoho-oauthtoken ${GetToken()}`
            },
        body:formData

    });
    alert(response.message);

  };

  return (
    <div>
        <form 
        className='max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-200 flex flex-col gap-4'
        onSubmit={handleSubmit}>
        <input
            name="Job_Title"
            value={formData.Job_Title}
            onChange={handleChange}
            placeholder="Job Title"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Skill"
            type="number"
            value={formData.Skill}
            onChange={handleChange}
            placeholder="Skill"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Duration_Hours"
            type="number"
            value={formData.Duration_Hours}
            onChange={handleChange}
            placeholder="Location"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Budget"
            type="number"
            value={formData.Budget}
            onChange={handleChange}
            placeholder="amount"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Location"
            type="text"
            value={formData.Bid}
            onChange={handleChange}
            placeholder="Start Date"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Description"
            type="text"
            value={formData.Description}
            onChange={handleChange}
            placeholder="Text"
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <input
            name="Start Time"
            type="datetime-local"
            value={formData.StartTime}
            onChange={handleChange}
            placeholder="StartTime"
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