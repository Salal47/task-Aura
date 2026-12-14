import { useState } from "react";
import Bids from "./bids";
import BidForm from "./addBid";
import GetToken from "../../utlis/getToken";

function JobsComponent({props}) {
    console.log("Props : " , props);
    let is_open = props.Status == "Open";
    let user = JSON.parse(localStorage.getItem("User_detail"));
    console.log("User: " , user);
    let is_worker = user.role_details.role_name == "Worker";
    const [bidStatus, SetBidStatus] = useState(false);
    const [bidForm, SetBidForm] = useState(false);
    async function add_Bid(data){
        console.log("Data: " , data);
        let bid = {};
        bid["job_id"] = props.ROWID;
        bid["worker_id"] = user.id;
        let response = await fetch(`${import.meta.env.BASE_URL}/createBid/${props.job_id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Zoho-oauthtoken ${GetToken()}`
            },
            body:bid

        });
        console.log("Response: " , response);
        console.log(response);
    }
    return (
        <div className="w-full max-w-md  flex justify-center flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-shadow hover:shadow-xl">

            <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                    {props.Status}
                </span>

                <span className="text-2xl font-bold text-green-600">
                    {props.Budget}
                </span>
            </div>

            <div className="mb-5 space-y-2">
                <h2 className="text-xl font-bold text-gray-900">
                    {props.Skill}
                </h2>

                <p className="text-sm leading-6 text-gray-500">
                    {props.Description}.
                </p>

                <p className="text-sm font-semibold text-blue-600">
                    {props.Skill}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 py-4">

                <div>
                    <p className="text-xs text-gray-400">Start Time</p>
                    <p className="font-semibold text-gray-800">
                        {props.StartTime}
                    </p>
                </div>

                <div>
                    <p className="text-xs text-gray-400">End Time</p>
                    <p className="font-semibold text-gray-800">
                        {props.Duration_Hours} Hours
                    </p>
                </div>

            </div>
            <div className="flex flex-row gap-3">
                <button onClick={()=>{SetBidStatus(!bidStatus)}} className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                    {bidStatus == false ? "Show Bids" : "Hide Bids"}
                </button>
                <button onClick={()=>{SetBidForm(!bidForm)}}  className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                    Post a Bid
                </button>

            </div>
                {!is_open &&<div>The Deal Has Been Closed!</div>}
                {bidForm && is_open  && (<div>
                    <div>Enter The Bid: </div>
                    {is_worker && <BidForm data_callback={add_Bid} />}
                </div>)}
                {bidStatus && is_open && (<div className="Bid"> Bid Lists
                    {props.All_Bids.map((ele , index)=> {
                        return  <Bids key={index} bider={ele} />
                    })};
                </div>)}

        </div>
    );
}

export default JobsComponent;
