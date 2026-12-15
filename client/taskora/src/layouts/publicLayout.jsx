import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import NavBar from "../components/navbar";
import Footer from "../components/footer";


function Public_layout() {
  const [status, setStatus] = useState("loading"); // loading | authed | anon
  useEffect(() => {
    if (!window.catalyst?.auth) {
      setStatus("anon");
      return undefined;
    }
    window.catalyst.auth.isUserAuthenticated()
      .then((d) => {
        const details = d?.content || d;
        setStatus("authed");
        localStorage.setItem("User_detail", JSON.stringify(details));
      })
      .catch((e) => {
        console.log("Auth check failed:", e);
        setStatus("anon");
      });
  }, []);

  if (status === "loading") return <div>Loadin--222--g...</div>;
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
