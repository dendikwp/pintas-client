import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";
import { useValidationVerifikasi } from "../../validation";

export const useVerifikator = () => {
  const [loading, setLoading] = useState(false);
  const [list_verifikator, setListVerifikator] = useState([]);

  const dataVerifikator = async (filter) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `dosen/verifikator?usulan=${filter.jenis}&tahun=${filter.tahun}`
      );
      setListVerifikator(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const setValidasi = async (type, id, data) => {
    try {
      const resValVerifikasi = await useValidationVerifikasi()
      if (!resValVerifikasi.status) {
        swal({
          title: "Gagal verifikasi!",
          text: (await resValVerifikasi).message,
          icon: "error",
          timer: 3000,
          buttons: false,
        });
        return
      }
      await axios.post(`dosen/verifikator/aksi?usulan=${type}&id=${id}`, data);
      swal({
        title: "Berhasil disetujui!",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      });
    } catch (error) {
      swal({
        title: "Gagal disetujui!",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const setTolak = async (type, id, data) => {
    try {
      await axios.post(`dosen/verifikator/tolak?usulan=${type}&id=${id}`, data);
      swal({
        title: "Berhasil ditolak!",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      });
    } catch (error) {
      swal({
        title: "Gagal ditolak!",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  return {
    dataVerifikator,
    setValidasi,
    setTolak,
    list_verifikator,
    loading
  };
};
