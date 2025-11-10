import { useState } from "react";
import axios from "../API";
import swal from "sweetalert";
import { jwtDecode } from "jwt-decode";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);

  const login = async (payload, recaptchaRef) => {
    setLoading(true);
    try {
      const res = await axios.post("login", payload);
      const userdata = jwtDecode(res.data.token);
      if (userdata.data.akses == "operator") {
        window.location.replace("/dashboard-op");
      }else{
        window.location.replace("/dashboard-dosen");
      }
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("dummyMitra", "null");
      setLoading(false);
    } catch (error) {
      setLoading(false);
      recaptchaRef.current.reset();
      swal({
        title: "Login Failed",
        text: error.response.data.message,
        icon: "warning",
        timer: 3000,
        buttons: false,
      })
    }
  };

  return {
    login,
    loading,
  };
};
