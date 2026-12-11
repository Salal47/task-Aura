import { useState } from "react";
import Bids from "./bids";
import BidForm from "./addBid";

function JobsComponent() {
    const [bidStatus, SetBidStatus] = useState(false);
    const [bidForm, SetBidForm] = useState(false);
    const [bids, setBids] = useState([
        {WorkerName:"Salal" , Bid:250},
        {WorkerName:"Ahmad" , Bid:270},
        {WorkerName:"Jameel" , Bid:200},
    ]);
    function add_Bid(data){
        console.log("Data: " , data);
        setBids((prevBids) => [...prevBids, data]);
    }
    return (
        <div className="w-full max-w-md  flex justify-center flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-md transition-shadow hover:shadow-xl">

            <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                    Open Job
                </span>

                <span className="text-2xl font-bold text-green-600">
                    $200
                </span>
            </div>

            <div className="mb-5 space-y-2">
                <h2 className="text-xl font-bold text-gray-900">
                    Painter Required
                </h2>

                <p className="text-sm leading-6 text-gray-500">
                    Lorem ipsum dolor sit amet consectetur
                    adipisicing elit. Ab vero nisi, eius
                    adipisci culpa, fugit voluptatem nobis.
                </p>

                <p className="text-sm font-semibold text-blue-600">
                    Category: Painter
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 py-4">

                <div>
                    <p className="text-xs text-gray-400">Start Time</p>
                    <p className="font-semibold text-gray-800">
                        09:00 AM
                    </p>
                </div>

                <div>
                    <p className="text-xs text-gray-400">End Time</p>
                    <p className="font-semibold text-gray-800">
                        02:00 PM
                    </p>
                </div>

            </div>
            <div className="flex flex-row gap-3">
                <button onClick={()=>{SetBidStatus(!bidStatus)}} className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                    {bidStatus == false ? "Show Bids" : "Hide Bids"}
                </button>
                <button onClick={()=>{SetBidForm(!bidForm)}} className="w-full my-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                    Post a Bid
                </button>

            </div>
            {bidForm  && (<div>
                <div>Enter The Bid: </div>
                {<BidForm data_callback={add_Bid} />}
            </div>)}
            {bidStatus && (<div className="Bid"> Bid Lists
                {bids.map((ele , index)=> {
                    return  <Bids key={index} bider={ele} />
                })};
            </div>)}

        </div>
    );
}

export default JobsComponent;
