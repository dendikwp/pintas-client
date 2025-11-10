import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";


export const useProfileDosen = () => {
  const [loading, setLoading] = useState(false);
  const [listProfileDosen, setListProfileDosen] = useState([]);
  const [listAkumulasi, setListAkumulasi] = useState([]);


  const getProfileDosen = async (nidn) => {
    setLoading(true);
    try {
      const res = await axios.get(`data/dosen?nidn=${nidn}`);
      setListProfileDosen(res.data.data[0]);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      throw new Error("Gagal Fetch");
    }
  };

  const editProfileDosen = async (data) => {
    setLoading(true);
    try {
      await axios.post(`data/dosen?id=${data.id}`, data);
      setLoading(false);
      swal({
        title: "Data berhasil berubah",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      })
    } catch (error) {
      swal({
        title: "Gagal merubah data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
      setLoading(false);
    }
  };

  const getAkumulasiFile = async (nidn) => {
    setLoading(true);
    try {
      const res = await axios.get(`dosen/akumulasi/pengajuan?nidn=${nidn}`);
      setListAkumulasi(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      throw new Error("Gagal Fetch");
    }
  };

  return {
    getProfileDosen,
    editProfileDosen,
    getAkumulasiFile,
    loading,
    listProfileDosen,
    listAkumulasi,
  };
};
