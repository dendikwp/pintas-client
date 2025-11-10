import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";
import { multipartheaders } from "../../../utils/setHeaders";

export const usePublikasiDosen = () => {
    const [loading, setLoading] = useState(false);
    const [list_dosen, setListDosen] = useState([]);
    const [listPublikasiInternal, setListPublikasiInternal] = useState([]);
    const [listPublikasiEksternal, setListPublikasiEksternal] = useState([]);
    const [listJudul, setListJudul] = useState([]);
    const [listJudulEks, setListJudulEks] = useState([]);
    const [detail_publikasi, setDetailPublikasi] = useState([]);


    const dropdownDosen = async () => {
        try {
            const res = await axios.get("setting/akses");
            setListDosen(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const GetListPublikasiInternal = async (nidn) => {
        setLoading(true);
        try {
            const res = await axios.get(`publikasi/view/internal?nidn=${nidn}`);
            setListPublikasiInternal(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const GetListPublikasiEksternal = async (nidn) => {
        setLoading(true);
        try {
            const res = await axios.get(`publikasi/view/eksternal?nidn=${nidn}`);
            setListPublikasiEksternal(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const getDetailPublikasi = async (id) => {
        setLoading(true);
        try {
            const res = await axios.get(
                `monitoring/detail?id=${id}&usulan=publikasi`
            );
            setDetailPublikasi(res.data.data[0]);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const searchJudul = async (nidn, jenisJudul) => {
        try {
            const res = await axios.get(`publikasi/judul/litabmas?nidn=${nidn}&jenis=${jenisJudul}`);
            setListJudul(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const searchJudulEks = async (nidn, jenisJudul) => {
        try {
            const res = await axios.get(`publikasi/judul/litabmas/eksternal?nidn=${nidn}&jenis=${jenisJudul}`);
            setListJudulEks(res.data.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
    };

    const addPublikasiInternal = async (data, nidn) => {
        setLoading(true);
        try {
            await axios.post(`publikasi/internal/usulan/baru?nidn=${nidn}`, data, multipartheaders);
            setLoading(false);
            swal({
                title: "Berhasil mengirim data",
                text: "menutup jendela...",
                icon: "success",
                timer: 3000,
                buttons: false,
            }).then(() => {
                window.location.replace("/list-publikasi");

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

    const addPublikasiEksternal = async (data, nidn) => {
        setLoading(true);
        try {
            await axios.post(`publikasi/eksternal/usulan/baru?nidn=${nidn}`, data, multipartheaders);
            setLoading(false);
            swal({
                title: "Berhasil mengirim data",
                text: "menutup jendela...",
                icon: "success",
                timer: 3000,
                buttons: false,
            }).then(() => {
                window.location.replace("/list-publikasi");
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

    const accDanaAdmin = async (data, id) => {
        setLoading(true);
        try {
            await axios.post(
                `publikasi/administrator/acc?id=${id}`,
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
        dropdownDosen,
        GetListPublikasiInternal,
        GetListPublikasiEksternal,
        getDetailPublikasi,
        searchJudul,
        searchJudulEks,
        addPublikasiInternal,
        addPublikasiEksternal,
        accDanaAdmin,
        detail_publikasi,
        listPublikasiInternal,
        listPublikasiEksternal,
        listJudul,
        listJudulEks,
        list_dosen,
        loading
    };
};