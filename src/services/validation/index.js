import axios from "../API";

export const useValidationPengajuan = async (nidn, jenis) => {
    try {
        const resValRange = await axios.get("validasi/range/pengajuan");
        const resValPenelitian = await axios.get(`validasi/pengajuan?nidn=${nidn}&usulan=${jenis}`);
        if (!resValRange.data.validasi_range) {
            return ({ status: false, message: "Melebihi tanggal pengajuan!" })
        } else if (!resValPenelitian.data.validasi_pengajuan) {
            return ({ status: false, message: "Masih ada proposal dalam proses!" })
        } else if (!resValRange.data.validasi_range && !resValPenelitian.data.validasi_pengajuan) {
            return ({ status: false, message: "Melebihi tanggal pengajuan & dalam proses!" })
        }
        return ({ status: true, message: "Bisa pengajuan" })
    } catch (error) {
        return ({ status: false, message: "Kesalahan pada koneksi/server!" })
    }
};

export const useValidationReview = async (nidn, jenis) => {
    try {
        const resValRange = await axios.get("validasi/range/review");
        if (!resValRange.data.validasi_range) {
            return ({ status: false, message: "Batas tanggal review telah lewat!" })
        }
        return ({ status: true, message: "Bisa mereview" })
    } catch (error) {
        return ({ status: false, message: "Kesalahan pada koneksi/server!" })
    }
};

export const useValidationVerifikasi = async (nidn, jenis) => {
    try {
        const resValRange = await axios.get("validasi/range/verifikasi");
        if (!resValRange.data.validasi_range) {
            return ({ status: false, message: "Batas tanggal verifikasi telah lewat!" })
        }
        return ({ status: true, message: "Bisa mereview" })
    } catch (error) {
        return ({ status: false, message: "Kesalahan pada koneksi/server!" })
    }
};