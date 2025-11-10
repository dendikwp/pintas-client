import { jwtDecode } from "jwt-decode";

export function isLoggedIn() {
  if (localStorage.getItem("token")) {
    const userdata = jwtDecode(localStorage.getItem("token"));
    if (userdata.data.akses == "operator") {
      window.location.replace("/dashboard-op");
      return true;
    } else if (
      userdata.data.akses == "dosen" ||
      userdata.data.akses == "reviewer" ||
      userdata.data.akses == "verifikator"
    ) {
      window.location.replace("/dashboard-dosen");
      return true;
    }
  } else {
    return false;
  }
}

export function isOperator() {
  if (localStorage.getItem("token")) {
    const userdata = jwtDecode(localStorage.getItem("token"));
    if (userdata.data.akses == "operator") {
      return true;
    } else {
      return false;
    }
  } else {
    localStorage.clear();
    window.location.replace("/");
    return false;
  }
}

export function isDosen() {
  if (localStorage.getItem("token")) {
    const userdata = jwtDecode(localStorage.getItem("token"));
    if (
      userdata.data.akses == "dosen" ||
      userdata.data.akses == "reviewer" ||
      userdata.data.akses == "verifikator"
    ) {
      return true;
    } else {
      return false;
    }
  } else {
    window.location.replace("/");
    return false;
  }
}
