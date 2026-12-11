function Bids({bider}){
    console.log("Bider Called!" );
    console.log(bider);
    return (
        <div className="flex m-2 px-8 py-5 justify-between shadow bg-amber-600 rounded-4xl ">
            <div className="text-white"> {bider.WorkerName} </div>
            <div className="text-green-500" > {bider.Bid} $ </div>
        </div>
    )
}

export default Bids;