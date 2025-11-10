import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";


export const useViewProfile = () => {
  const [loading, setLoading] = useState(false);
  const [listProfileLembaga, setListProfileLembaga] = useState([]);
  const [list_akumulasi, setListAkumulasi] = useState([]);


  const getProfileLembaga = async () => {
    setLoading(true);
    try {
      const ProfileLembagaRes = await axios.get("profile/lembaga");
      setListProfileLembaga(ProfileLembagaRes.data.data[0]);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      swal({
        title: "Data tidak dapat ditemukan",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const dataAkumulasi = async (filter) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `monitoring/akumulasi/kegiatan?usulan=${filter.jenis}&tahun=${filter.tahun}`
      );
      setListAkumulasi(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };


  return {
    getProfileLembaga,
    dataAkumulasi,
    loading,
    listProfileLembaga,
    list_akumulasi
  };
};
