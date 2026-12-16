import { useEffect, useState } from "react";
import NavBar from "../components/navbar";
import Footer from "../components/footer";
import { useNavigate } from "react-router-dom";
import { useLocation, Outlet } from "react-router-dom";

function Public_layout() {
  const navigate = useNavigate();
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

  function navigationsToLogin(){
    navigate("/LogIn");
  }

  if (status === "loading") return <div>Loading ...</div>;


  const location = useLocation();

  if (status === "anon" && location.pathname !== "/LogIn") {
    return (
      <div>
        <p>Please sign in to continue.</p>
        <button onClick={() => navigate("/LogIn")}>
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
