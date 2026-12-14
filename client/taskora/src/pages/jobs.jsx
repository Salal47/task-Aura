
import { useState } from "react";
import { useEffect } from "react";
import JobsComponent from "../components/jobs";

function Jobs(){
    const [all_Jobs , SetAllJobs] = useState(null);
    useEffect(()=>{

        const getData =async ()=>{
            let data = await fetch(`${import.meta.env.BASE_URL}/GetJobs`);
            data = await data.json();
            SetAllJobs(data);
            console.log("Jobs: " , all_Jobs); 
        }
        getData();

    })
    if(all_Jobs == null){
        return (
            <div className="max-w-full w-full h-full flex justify-center"> <h1> Loading ... </h1></div>
        )
    }
    return (

        <div>
            <div>
                 {all_Jobs.map((e , index)=>{
                    <JobsComponent  key={index} props={e} />
                 })}
                
            </div>
        </div>
    )
}

export default Jobs;