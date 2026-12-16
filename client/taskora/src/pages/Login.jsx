import { useEffect } from "react";

function Login() {

  useEffect(() => {
    const config = {
      css_url: "/css/embedded_signin.css",
      service_url: "/Jobs",
      is_customize_forgot_password: true,
      forgot_password_id: "forgotPasswordDivElementId",
      forgot_password_css_url: "/css/forgotPwd.css"
    };

    if (window.catalyst) {
      window.catalyst.auth.signIn("loginDivElementId", config);
    }
  }, []);

  return (
    <>
      <div className="w-full h-lvw " id="loginDivElementId"></div>
    </>
  );
}

export default Login;