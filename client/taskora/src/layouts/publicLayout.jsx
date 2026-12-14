import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import NavBar from "../components/navbar";
import Footer from "../components/footer";


function Public_layout() {
  const [status, setStatus] = useState("loading"); // loading | authed | anon
  const [user, setUser] = useState(null);
    console.log("Started!");
  
  useEffect(() => {
    window.catalyst?.auth.isUserAuthenticated()
      .then((d) => {
        setUser(d);
        setStatus("authed");
        console.log("Status : " , status);
        console.log("Data: " , user, "UseR: " ,d );
        localStorage.setItem("User_detail" , JSON.stringify(d.content));
      })
      .catch((e) => {
        console.log("Auth check failed:", e);
        setStatus("anon");
      });
      
      
    });

    window.catalyst.auth.generateAuthToken()
    .then((response) => {
        const token = response.access_token;

        console.log("TOKEN:", token);
    })
    .catch((error) => {
        console.error("Token error:", error);
    });

  if (status === "loading") return <div>Loadin--222--g...</div>;
    console.log("Ended!");
  if (status === "anon") {
    return (
      <div>
        <p>Please sign in to continue.</p>
        <button onClick={() => (window.location.href = "/__catalyst/auth/login")}>
          Sign in
        </button>
      </div>
    );
  }

  return (
    <div>
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Public_layout;