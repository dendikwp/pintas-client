import { jwtDecode } from "jwt-decode";

export function Authentication() {
  if (localStorage.getItem("token")) {
    const userdata = jwtDecode(localStorage.getItem("token"));
    return userdata.data;
  }else{
    return false
  }
}
