import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";

export const useCabangIlmu = () => {
  const [loading, setLoading] = useState(false);
  const [loading_detail, setLoadingDetail] = useState(false);
  const [list_cabangilmu, setListCabangIlmu] = useState([]);
  const [list_rumpunilmu, setListRumpunIlmu] = useState([]);
  const [detail, setDetail] = useState([]);

  const dropdownRumpunIlmu = async () => {
    try {
      const res = await axios.get("setting/akses");
      setListRumpunIlmu(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const dataCabangIlmu = async () => {
    setLoading(true);
    try {
      const res = await axios.get("setting/");
      setListCabangIlmu(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const detailCabangIlmu = async (id) => {
    setLoadingDetail(true);
    try {
      const res = await axios.get(`data/cabangilmu?id=${id}`);
      setDetail(res.data.data[0]);
      setLoadingDetail(false);
    } catch (error) {
      setLoadingDetail(false);
      throw new Error("Gagal Fetch");
    }
  };

  const addCabangIlmu = async (data) => {
    setLoading(true);
    try {
      await axios.post(
        "",
        data
      );
      setLoading(false);
      swal({
        title: "Berhasil mengirim data",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      }).then(() => {
        dataRumpunIlmu()
      });
    } catch (error) {
      setLoading(false);
      swal({
        title: "Gagal mengirim data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const editCabangIlmu = async (data, modal) => {
    setLoadingDetail(true);
    try {
      await axios.post(`data/cabangilmu?id=${data.id}`, data);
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
    dropdownRumpunIlmu,
    dataCabangIlmu,
    detailCabangIlmu,
    addCabangIlmu,
    editCabangIlmu,
    list_rumpunilmu,
    list_cabangilmu,
    loading,
    loading_detail,
    detail
  };
};
