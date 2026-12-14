function GetToken(){
    window.catalyst.auth.generateAuthToken()
    .then((response) => {
        const token = response.access_token;

        console.log("TOKEN:", token);
        return token;
    })
    .catch((error) => {
        console.error("Token error:", error);
    });
    
}
export default GetToken;