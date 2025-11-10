import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";

export const useRumpunIlmu = () => {
  const [list_rumpunilmu, setListRumpunIlmu] = useState([]);
  const [loading, setLoading] = useState([]);

  const dataRumpunIlmu = async () => {
    try {
      const res = await axios.get("setting/rumpunIlmu");
      setListRumpunIlmu(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // rumpun ilmu
  const addRumpunIllmu = async (data) => {
    try {
      await axios.post("setting/rumpunIlmu", data);
    } catch (error) {
      swal({
        title: "Gagal mengirim data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const editRumpunIlmu = async (id, data) => {
    try {
      await axios.post(`setting/rumpunIlmu?id_rumpun_ilmu=${id}`, data);
    } catch (error) {
      swal({
        title: "Gagal merubah data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };
  const deleteRumpunIlmu = async (id) => {
    swal({
      title: "Yakin menghapus ?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then(async (okey) => {
      if (okey) {
        try {
          await axios.post(
            `setting/rumpunIlmu?id_rumpun_ilmu=${id}&action=delete`
          );
          const res = await axios.get("setting/rumpunIlmu");
          setListRumpunIlmu(res.data.data);
        } catch (error) {
          console.log(error.message || "API request failed");
        }
      }
    });
  };
  // end rumpun ilmu

  // pohon ilmu
  const addPohonIllmu = async (id, data) => {
    try {
      await axios.post(`setting/pohonIlmu?id_rumpun_ilmu=${id}`, data);
    } catch (error) {
      swal({
        title: "Gagal mengirim data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const editPohonIlmu = async (id, data) => {
    try {
      await axios.post(`setting/pohonIlmu?id_pohon_ilmu=${id}`, data);
    } catch (error) {
      swal({
        title: "Gagal merubah data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const deletePohonIlmu = async (id) => {
    swal({
      title: "Yakin menghapus ?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then(async (okey) => {
      if (okey) {
        try {
          await axios.post(
            `setting/pohonIlmu?id_pohon_ilmu=${id}&action=delete`
          );
          const res = await axios.get("setting/rumpunIlmu");
          setListRumpunIlmu(res.data.data);
        } catch (error) {
          console.log(error.message || "API request failed");
        }
      }
    });
  };
  // end pohon ilmu

  // cabang ilmu
  const addCabangIllmu = async (id, data) => {
    try {
      await axios.post(`setting/cabangIlmu?id_pohon_ilmu=${id}`, data);
    } catch (error) {
      swal({
        title: "Gagal mengirim data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const editCabangIlmu = async (id, data) => {
    try {
      await axios.post(`setting/cabangIlmu?id_cabang_ilmu=${id}`, data);
    } catch (error) {
      swal({
        title: "Gagal merubah data",
        text: "menutup jendela...",
        icon: "warning",
        timer: 3000,
        buttons: false,
      });
    }
  };
  const deleteCabangIlmu = async (id) => {
    swal({
      title: "Yakin menghapus ?",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then(async (okey) => {
      if (okey) {
        try {
          await axios.post(
            `setting/cabangIlmu?id_cabang_ilmu=${id}&action=delete`
          );
          const res = await axios.get("setting/rumpunIlmu");
          setListRumpunIlmu(res.data.data);
        } catch (error) {
          console.log(error.message || "API request failed");
        }
      }
    });
  };
  // end  cabang ilmu

  return {
    dataRumpunIlmu,
    addRumpunIllmu,
    deleteRumpunIlmu,
    editRumpunIlmu,
    addPohonIllmu,
    editPohonIlmu,
    deletePohonIlmu,
    addCabangIllmu,
    editCabangIlmu,
    deleteCabangIlmu,
    list_rumpunilmu,
    loading,
  };
};
