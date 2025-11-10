import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";

export const useNotifDosen = () => {
    const [loading, setLoading] = useState(false);
    const [listNotifVerifikator, setListNotifVerifikator] = useState([]);
    const [listNotifReviewer, setListNotifReviewer] = useState([]);

    const getNotifVerifikator = async () => {
        setLoading(true);
        try {
            const NotifVerifikatorRes = await axios.get("notifikasi/verifikator");
            setListNotifVerifikator(NotifVerifikatorRes.data.data);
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


    const getNotifReviewer = async (idDosen) => {
        setLoading(true);
        try {
            const NotifReviewerRes =  await axios.get(`notifikasi/reviewer?iddosen=${idDosen}`);
            setListNotifReviewer(NotifReviewerRes.data.data);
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


    return {
        getNotifVerifikator,
        getNotifReviewer,
        listNotifVerifikator,
        listNotifReviewer,
        loading
    };
};
