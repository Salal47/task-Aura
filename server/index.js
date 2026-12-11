const catalyst = require('zcatalyst-sdk-node')
const express = require('express')
const app = express()

app.get("/health" , (req, res)=>{
    res.send("Sending Status Back!");
})

app.get("/GetJobs", (req, res) => {
    let catalystApp = catalyst.initialize(req); 
    let datastore = catalystApp.datastore();
    let table = datastore.table(195000000042025)
    table.getPagedRows({ nextToken, maxRows: 100 }).then(({ data, next_token, more_records}) => { console.log('rows : ', data)})
    res.json(data);
});


app.listen(process.env("X_ZOHO_CATALYST_LISTEN_PORT") || 9000);