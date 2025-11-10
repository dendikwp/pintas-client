import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";
import { useValidationReview } from "../../validation";

export const useReviewUsulan = () => {
  const [loading, setLoading] = useState(false);
  const [list_review, setListReview] = useState([]);
  const [list_questions, setListQuestions] = useState([]);

  const dataReview = async (filter, id_reviewer) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `dosen/review?usulan=${filter.jenis}&tahun=${filter.tahun}&reviewer=${id_reviewer}`
      );
      setListReview(res.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const ListQuestion = async (jenis) => {
    try {
      const res = await axios.get(`penilaian/kriteria?jenis=${jenis}`);
      setListQuestions(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const postPenelitian = async (id_reviewer, data, filter, status_reviewer) => {
    try {
      const resValReview = await useValidationReview()
      if (!resValReview.status) {
        swal({
          title: "Gagal set skor",
          text: resValReview.message,
          icon: "error",
          timer: 3000,
          buttons: false,
        });
      } else {
        await axios.post(
          `penilaian/penelitian/${status_reviewer}?id=${data.id}`,
          data
        );
        const res = await axios.get(
          `dosen/review?usulan=${filter.jenis}&tahun=${filter.tahun}&reviewer=${id_reviewer}`
        );
        setListReview(res.data.data);
      }
    } catch (error) {
      swal({
        title: "Gagal set skor",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const postPengabdian = async (id_reviewer, data, filter, status_reviewer) => {
    try {
      const resValReview = await useValidationReview()
      if (!resValReview.status) {
        swal({
          title: "Gagal set skor",
          text: resValReview.message,
          icon: "error",
          timer: 3000,
          buttons: false,
        });
      } else {
        await axios.post(
          `penilaian/pengabdian/${status_reviewer}?id=${data.id}`,
          data
        );
        const res = await axios.get(
          `dosen/review?usulan=${filter.jenis}&tahun=${filter.tahun}&reviewer=${id_reviewer}`
        );
        setListReview(res.data.data);
      }
    } catch (error) {
      swal({
        title: "Gagal set skor",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const postMonev = async (id_reviewer, data, filter, status_reviewer) => {
    try {
      const resValReview = await useValidationReview()
      if (!resValReview.status) {
        swal({
          title: "Gagal set skor",
          text: resValReview.message,
          icon: "error",
          timer: 3000,
          buttons: false,
        });
      } else {
        await axios.post(
          `penilaian/${filter.jenis == "penelitian"
            ? ""
            : filter.jenis == "pengabdian"
              ? "pengabdian/"
              : null
          }monev/${status_reviewer}?id=${data.id}`,
          data
        );
        const res = await axios.get(
          `dosen/review?usulan=${filter.jenis}&tahun=${filter.tahun}&reviewer=${id_reviewer}`
        );
        setListReview(res.data.data);
      }
    } catch (error) {
      swal({
        title: "Gagal set skor",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  const postSemhas = async (id_reviewer, data, filter, status_reviewer) => {
    try {
      const resValReview = await useValidationReview()
      if (!resValReview.status) {
        swal({
          title: "Gagal set skor",
          text: resValReview.message,
          icon: "error",
          timer: 3000,
          buttons: false,
        });
      } else {
        await axios.post(
          `penilaian/${filter.jenis == "penelitian"
            ? ""
            : filter.jenis == "pengabdian"
              ? "pengabdian/"
              : null
          }semhas/${status_reviewer}?id=${data.id}`,
          data
        );
        const res = await axios.get(
          `dosen/review?usulan=${filter.jenis}&tahun=${filter.tahun}&reviewer=${id_reviewer}`
        );
        setListReview(res.data.data);
      }
    } catch (error) {
      swal({
        title: "Gagal set skor",
        text: "menutup jendela...",
        icon: "error",
        timer: 3000,
        buttons: false,
      });
    }
  };

  return {
    dataReview,
    ListQuestion,
    postPenelitian,
    postPengabdian,
    postMonev,
    postSemhas,
    list_review,
    list_questions,
    loading,
  };
};
