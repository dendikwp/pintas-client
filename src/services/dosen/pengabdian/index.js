import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";
import { multipartheaders } from "../../../utils/setHeaders";

export const usePengabdianDosen = () => {
  const [loading, setLoading] = useState(false);
  const [list_dosen, setListDosen] = useState([]);
  const [detail_pengabdian, setDetailPengabdian] = useState([]);
  const [list_pengabdian, setListPengabdian] = useState([]);
  const [list_laporan, setListLaporan] = useState([]);
  const [list_luaran_tambahan, setListLuaranTambahan] = useState([]);
  const [list_luaran_tambahan_akhir, setListLuaranTambahanAkhir] = useState([]);

  const [list_tahapan_pengabdian, setListTahapanPengabndian] = useState([]);

  const getTahapanPengabdian = async (nidn) => {
    setLoading(true);
    try {
      const res = await axios.get(`dosen/tahapan?jenis=Pengabdian&nidn=${nidn}`);
      setListTahapanPengabndian(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const dropdownDosen = async () => {
    try {
      const res = await axios.get("setting/akses");
      setListDosen(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const addPengabdianInternal = async (data) => {
    setLoading(true);
    try {
      await axios.post(
        "pengabdian/internal/usulan/baru",
        data,
        multipartheaders
      );
      setLoading(false);
      swal({
        title: "Berhasil mengirim data",
        text: "menutup jendela...",
        icon: "success",
        timer: 3000,
        buttons: false,
      }).then(() => {
        window.location.replace("/list-pengabdian");
      });
    } catch (error) {
      setLoading(false);
      const errorMsg = `File Belum Diunggah`;
      swal({
        title: "Gagal mengirim data",
        text: `${error.response?.data.message ? error.response.data.message : ""} ${errorMsg}`,
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const editPengabdianInternal = async (data, id) => {
    setLoading(true);
    try {
      await axios.post(
        `pengabdian/internal/edit?id=${id}`,
        data,
        multipartheaders
      );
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
      if (error.response.status === 401) {
        swal({
          title: "Gagal mengirim data",
          text: "Data tidak dapat diubah, karena telah dinilai reviewer",
          icon: "warning",
          timer: 3000,
          buttons: false,
        });
      } else {
        swal({
          title: "Gagal mengirim data",
          text: error.response.data.message ?? "menutup jendela...",
          icon: "warning",
          timer: 3000,
          buttons: false,
        });
      }
    }
  };

  const deletePengabdianInternal = async (id) => {
    swal({
      title: "Apakah Anda Yakin menghapus ?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then(async (okey) => {
      if (okey) {
        setLoading(true);
        try {
          await axios.post(`pengabdian/internal/hapus`, id);
          setLoading(false);
          localStorage.setItem("dummyMitra", "false");
          swal({
            title: "Berhasil menghapus data",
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
            title: "Gagal menghapus data",
            text: error.response.data.message ?? "menutup jendela...",
            icon: "warning",
            timer: 3000,
            buttons: false,
          });
        }
      }
    });
  };

  const detailPengabdian = async (id) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `monitoring/detail?id=${id}&usulan=pengabdian`
      );
      setDetailPengabdian(res.data.data[0]);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const GetListPengabdian = async (nidn) => {
    setLoading(true);
    try {
      const res = await axios.get(`pengabdian/internal/view?nidn=${nidn}`);
      setListPengabdian(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const detailLaporanKemajuanAkhir = async (id) => {
    setLoading(true);
    try {
      const res = await axios.get(`detail/pengajuan/dosen?usulan=Pengabdian&id=${id}`);
      setListLaporan(res.data.data[0]);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const addLaporanKemajuan = async (data, id) => {
    setLoading(true);
    try {
      await axios.post(
        `pengabdian/internal/laporan/kemajuan?id=${id}`,
        data,
        multipartheaders
      );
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
      const errorMsg = `File Belum Diunggah`;
      swal({
        title: "Gagal mengirim data",
        text: `${error.response?.data.message ? error.response.data.message : ""} ${errorMsg}`,
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const addLaporanAkhir = async (data, id) => {
    setLoading(true);
    try {
      await axios.post(
        `pengabdian/internal/laporan/akhir?id=${id}`,
        data,
        multipartheaders
      );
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
      const errorMsg = `File Belum Diunggah`;
      swal({
        title: "Gagal mengirim data",
        text: `${error.response?.data.message ? error.response.data.message : ""} ${errorMsg}`,
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const addLuaranTambahan = async (data) => {
    setLoading(true);
    try {
      await axios.post(
        `pengabdian/internal/luaran/tambahan`,
        data,
        multipartheaders
      );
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
      const errorMsg = `File Belum Diunggah`;
      swal({
        title: "Gagal mengirim data",
        text: `${error.response?.data.message ? error.response.data.message : ""} ${errorMsg}`,
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const deleteLuaranTambahan = async (idLuaran) => {
    swal({
      title: "Yakin menghapus ?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then(async (okey) => {
      if (okey) {
        setLoading(true);
        try {
          await axios.post(`delete/luaran/tambahan?idLuaran=${idLuaran}`);
          setLoading(false);
          swal({
            title: "Berhasil Hapus ",
            text: "menutup jendela...",
            icon: "success",
            timer: 3000,
            buttons: false,
          }).then(function () {
            window.location.reload();
          });
        } catch (error) {
          console.log(error.message || "API request failed");
          setLoading(false);
        }
      }
    });
  };

  const GetListLuaranTambahan = async (id, jenisLaporan) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `pengabdian/internal/view/luarantambahan?idPengabdian=${id}&jenis_laporan=${jenisLaporan}`
      );
      setListLuaranTambahan(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };

  const GetListLuaranTambahanAkhir = async (id, jenisLaporan) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `pengabdian/internal/view/luarantambahan?idPengabdian=${id}&jenis_laporan=${jenisLaporan}`
      );
      setListLuaranTambahanAkhir(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  };


  return {
    getTahapanPengabdian,
    dropdownDosen,
    list_dosen,
    addPengabdianInternal,
    editPengabdianInternal,
    deletePengabdianInternal,
    detailPengabdian,
    detail_pengabdian,
    GetListPengabdian,
    list_pengabdian,
    addLaporanKemajuan,
    addLaporanAkhir,
    addLuaranTambahan,
    deleteLuaranTambahan,
    detailLaporanKemajuanAkhir,
    GetListLuaranTambahan,
    GetListLuaranTambahanAkhir,
    list_luaran_tambahan_akhir,
    list_luaran_tambahan,
    list_laporan,
    list_tahapan_pengabdian,
    loading,
  };
};
