import GetToken from "../../utlis/getToken";

function Bids({bider}){
    console.log("Bider Called!" );
    console.log(bider);
    localStorage.getItem("");
    let user = JSON.parse(localStorage.getItem("User_detail"));
    console.log("User: " , user);
    let is_worker = user.role_details.role_name == "Worker";
    async function Accept_bids(){
        let response = await fetch(`${import.meta.env.BASE_URL}/UpdateJobStatus/${bider.bids.job_id}`, {
            method: "POST",
            headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Authorization": `Zoho-oauthtoken ${GetToken()}`
                },
            body:{
                Status: "Closed"
            }

        });
        alert(response.message);
    }
    return (
        <div className="flex m-2 px-8 py-5 justify-between shadow bg-amber-600 rounded-4xl ">
            <div className="text-white"> {bider.bids.worker_id} </div>
            <div className="text-green-500" > {bider.Bids.Bid_Amount} $ </div>
            {!is_worker && <button onClick={Accept_bids}> Accept Bid </button>}
        </div>
    )
}

export default Bids;