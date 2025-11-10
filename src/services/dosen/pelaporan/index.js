import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";
import { multipartheaders } from "../../../utils/setHeaders";

export const usePelaporanDosen = () => {
    const [loading, setLoading] = useState(false);
    const [list_dosen, setListDosen] = useState([]);

    const [list_pelaporan_penelitian, setListPelaporanPenelitian] = useState([]);
    const [list_detail_pelaporan_penelitian, setListDetailPelaporanPenelitian] = useState([]);

    const [list_pelaporan_pengabdian, setListPelaporanPengabdian] = useState([]);
    const [list_detail_pelaporan_pengabdian, setListDetailPelaporanPengabdian] = useState([]);

    const [list_pelaporan_publikasi, setListPelaporanPublikasi] =
        useState([]);
    const [list_detail_pelaporan_publikasi, setListDetailPelaporanPublikasi] = useState([]);


    const dropdownDosen = async () => {
        try {
            const res = await axios.get("setting/akses");
            setListDosen(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    // penelitian

    const GetListPelaporanPenelitian = async (nidn) => {
        setLoading(true);
        try {
            const res = await axios.get(`penelitian/eksternal/view?nidn=${nidn}`);
            setListPelaporanPenelitian(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const getDetailPelaporanPenelitian = async (id) => {
        setLoading(true);
        try {
            const res = await axios.get(
                `penelitian/eksternal/detail?id=${id}`
            );
            setListDetailPelaporanPenelitian(res.data.data[0]);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const addPelaporanPenelitian = async (data, nidn) => {
        setLoading(true);
        try {
            await axios.post(`penelitian/eksternal/pelaporan?nidn=${nidn}`, data, multipartheaders);
            setLoading(false);
            swal({
                title: "Berhasil mengirim data",
                text: "menutup jendela...",
                icon: "success",
                timer: 3000,
                buttons: false,
            }).then(() => {
                window.location.replace("/list-pelaporan-penelitian");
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

    const updatePelaporanPenelitian = async (data) => {
        setLoading(true);
        try {
            await axios.post(`penelitian/eksternal/update`, data, multipartheaders);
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

    const deletePelaporanPenelitian = async (id) => {
        swal({
            title: "Apakah Anda Yakin menghapus ?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then(async (okey) => {
            if (okey) {
                setLoading(true);
                try {
                    await axios.post(`penelitian/eksternal/delete`, id);
                    setLoading(false);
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

    //pengabdian

    const GetListPelaporanPengabdian = async (nidn) => {
        setLoading(true);
        try {
            const res = await axios.get(`pengabdian/eksternal/view?nidn=${nidn}`);
            setListPelaporanPengabdian(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const getDetailPelaporanPengabdian = async (id) => {
        setLoading(true);
        try {
            const res = await axios.get(
                `pengabdian/eksternal/detail?id=${id}`
            );
            setListDetailPelaporanPengabdian(res.data.data[0]);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const addPelaporanPengabdian = async (data, nidn) => {
        setLoading(true);
        try {
            await axios.post(`pengabdian/eksternal/pelaporan?nidn=${nidn}`, data, multipartheaders);
            setLoading(false);
            swal({
                title: "Berhasil mengirim data",
                text: "menutup jendela...",
                icon: "success",
                timer: 3000,
                buttons: false,
            }).then(() => {
                window.location.replace("/list-pelaporan-pengabdian");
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

    const updatePelaporanPengabdian = async (data) => {
        setLoading(true);
        try {
            await axios.post(`pengabdian/eksternal/update`, data, multipartheaders);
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

    const deletePelaporanPengabdian = async (id) => {
        swal({
            title: "Apakah Anda Yakin menghapus ?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then(async (okey) => {
            if (okey) {
                setLoading(true);
                try {
                    await axios.post(`pengabdian/eksternal/delete`, id);
                    setLoading(false);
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

    //publikasi

    const GetListPelaporanPublikasi = async (nidn) => {
        setLoading(true);
        try {
            const res = await axios.get(`pelaporan/publikasi/view?nidn=${nidn}`);
            setListPelaporanPublikasi(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const getDetailPelaporanPublikasi = async (id) => {
        setLoading(true);
        try {
            const res = await axios.get(
                `pelaporan/publikasi/detail?id=${id}`
            );
            setListDetailPelaporanPublikasi(res.data.data[0]);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const addPelaporanPublikasi = async (data, nidn) => {
        setLoading(true);
        try {
            await axios.post(`pelaporan/publikasi/pengajuan?nidn=${nidn}`, data, multipartheaders);
            setLoading(false);
            swal({
                title: "Berhasil mengirim data",
                text: "menutup jendela...",
                icon: "success",
                timer: 3000,
                buttons: false,
            }).then(() => {
                window.location.replace("/list-pelaporan-publikasi");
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

    const updatePelaporanPublikasi = async (data) => {
        setLoading(true);
        try {
            await axios.post(`pelaporan/publikasi/update`, data, multipartheaders);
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

    const deletePelaporanPublikasi = async (id) => {
        swal({
            title: "Apakah Anda Yakin menghapus ?",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then(async (okey) => {
            if (okey) {
                setLoading(true);
                try {
                    await axios.post(`pelaporan/publikasi/delete`, id);
                    setLoading(false);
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

    return {
        dropdownDosen,
        GetListPelaporanPenelitian,
        getDetailPelaporanPenelitian,
        addPelaporanPenelitian,
        deletePelaporanPenelitian,
        updatePelaporanPenelitian,
        GetListPelaporanPengabdian,
        getDetailPelaporanPengabdian,
        addPelaporanPengabdian,
        updatePelaporanPengabdian,
        deletePelaporanPengabdian,
        GetListPelaporanPublikasi,
        getDetailPelaporanPublikasi,
        addPelaporanPublikasi,
        updatePelaporanPublikasi,
        deletePelaporanPublikasi,
        list_pelaporan_penelitian,
        list_detail_pelaporan_penelitian,
        list_pelaporan_pengabdian,
        list_detail_pelaporan_pengabdian,
        list_pelaporan_publikasi,
        list_detail_pelaporan_publikasi,
        list_dosen,
        loading,
    };

};