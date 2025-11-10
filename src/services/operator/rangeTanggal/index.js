import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";

export const useViewRangeTanggal = () => {
  const [loading, setLoading] = useState(false);
  const [listRangeTanggal, setListRangeTanggal] = useState([]);

  const getRangeTanggal = async () => {
    setLoading(true);
    try {
      const RangeTanggalRes = await axios.get("setting/range");
      setListRangeTanggal(RangeTanggalRes.data.data[0]);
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

  const editRangeTanggal = async (data) => {
    setLoading(true);
    try {
      await axios.post("setting/range", data);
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

  return {
    getRangeTanggal,
    editRangeTanggal,
    loading,
    listRangeTanggal,
  };
};
