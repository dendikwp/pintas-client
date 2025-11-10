import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";

export const useHakAkses = () => {
  const [loading, setLoading] = useState(false);
  const [list_dosen, setListDosen] = useState([]);
  const [loading_detail, setLoadingDetail] = useState(false);
  const [detail, setDetail] = useState([]);

  const dataDosen = async () => {
    setLoading(true);
    try {
      const res = await axios.get("setting/akses");
      setListDosen(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const updateAkses = async (data) => {
    try {
      await axios.post("setting/akses", data);
    } catch (error) {
      throw new Error("Gagal mengupdate akses");
    }
  };

  const detailDosen = async (nidn) => {
    setLoadingDetail(true);
    try {
      const res = await axios.get(`data/dosen?nidn=${nidn}`);
      setDetail(res.data.data[0]);
      setLoadingDetail(false);
    } catch (error) {
      setLoadingDetail(false);
      throw new Error("Gagal Fetch");
    }
  };

  const editDosen = async (data, modal) => {
    setLoadingDetail(true);
    try {
      await axios.post(`data/dosen?id=${data.id}`, data);
      setLoadingDetail(false);
      modal.current.click();
      swal({
        title: "Berhasil di Edit",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      }).then(() => {
        dataDosen();
      });
    } catch (error) {
      swal({
        title: "Gagal merubah data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
      setLoadingDetail(false);
      modal.current.click();
    }
  };

  return {
    dataDosen,
    updateAkses,
    detailDosen,
    editDosen,
    loading,
    list_dosen,
    loading_detail,
    detail,
  };
};
