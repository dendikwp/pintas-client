import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";
import { multipartheaders } from "../../../utils/setHeaders";

export const useMonitoring = () => {
  const [loading, setLoading] = useState(false);
  const [list_monitoring, setListMonitoring] = useState([]);
  const [list_dosen, setListDosen] = useState([]);
  const [loading_list, setLoadingList] = useState(false);
  const [loading_set, setLoadingSet] = useState(false);
  const [loading_reminder, setLoadingReminder] = useState(false);

  const dropdownDosen = async () => {
    setLoadingList(true);
    try {
      const res = await axios.get("setting/akses");
      const filter_data = res.data.data.filter((dosen) => dosen.hak_akses == "reviewer");
      setListDosen(filter_data);
      setLoadingList(false);
    } catch (error) {
      console.error(error);
      setLoadingList(false);
    }
  };

  const dataMonitoring = async (filter) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `monitoring/view?usulan=${filter.jenis}&tahun=${filter.tahun}`
      );
      setListMonitoring(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const setReviewer = async (data, filter, modal) => {
    setLoadingSet(true);
    try {
      await axios.post(`monitoring/reviewer?usulan=${filter.jenis}`, data);
      setLoadingSet(false);
      modal.current.click();
      const res = await axios.get(`monitoring/view?usulan=${filter.jenis}&tahun=${filter.tahun}`);
      setListMonitoring(res.data.data);
    } catch (error) {
      setLoadingSet(false);
      modal.current.click();
      swal({
        title: "Gagal set reviewer",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const sendReminder = async () => {
    setLoadingReminder(true)
    try {
      await axios.get("reminder");
      setLoadingReminder(false)
    } catch (error) {
      console.error(error);
      setLoadingReminder(false)
      swal({
        title: "Gagal send reminder",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const UnggahSuratPenelitian = async (data) => {
    setLoading(true);
    try {
      await axios.post(`penelitian/internal/upload/surat`, data, multipartheaders);
      setLoading(false);
      swal({
        title: "Berhasil mengirim data",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      }).then(() => {
        window.location.reload();
      });
    } catch (error) {
      setLoading(false);
      swal({
        title: "Gagal mengirim data",
        text: error.response.data.message ?? "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const UnggahSuratPengabdian = async (data) => {
    setLoading(true);
    try {
      await axios.post(`pengabdian/internal/upload/surat`, data, multipartheaders);
      setLoading(false);
      swal({
        title: "Berhasil mengirim data",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      }).then(() => {
        window.location.reload();
      });
    } catch (error) {
      setLoading(false);
      swal({
        title: "Gagal mengirim data",
        text: error.response.data.message ?? "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  return {
    dataMonitoring,
    dropdownDosen,
    setReviewer,
    sendReminder,
    UnggahSuratPenelitian,
    UnggahSuratPengabdian,
    list_dosen,
    list_monitoring,
    loading_list,
    loading,
    loading_set,
    loading_reminder
  };
};
