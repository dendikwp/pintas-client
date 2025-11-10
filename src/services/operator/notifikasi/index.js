import { useState } from "react";
import axios from "../../API";
import swal from "sweetalert";

export const useNotifOperator = () => {
    const [loading, setLoading] = useState(false);
    const [listNotifUsulan, setListNotifUsulan] = useState([]);

    const getNotifUsulan = async () => {
        setLoading(true);
        try {
            const NotifUsulanRes = await axios.get("monitoring/notifikasi");
            setListNotifUsulan(NotifUsulanRes.data.data);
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
        getNotifUsulan,
        listNotifUsulan,
        loading
    };
};
