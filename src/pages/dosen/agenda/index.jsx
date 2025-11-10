import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../components/header'
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useViewRangeTanggal } from '../../../services/operator/rangeTanggal';

const localizer = momentLocalizer(moment);

export default function Agenda() {

    const { getRangeTanggal, listRangeTanggal } = useViewRangeTanggal()

    const events = [
        {
            title: 'Pengajuan',
            start: new Date(listRangeTanggal.pengajuan_mulai),
            end: new Date(listRangeTanggal.pengajuan_akhir),
        },
        {
            title: 'Review',
            start: new Date(listRangeTanggal.review_mulai),
            end: new Date(listRangeTanggal.review_akhir),
        },
        {
            title: 'Verifikasi',
            start: new Date(listRangeTanggal.verifikasi_mulai),
            end: new Date(listRangeTanggal.verifikasi_akhir),
        },
        {
            title: 'Review',
            start: new Date(listRangeTanggal.pengumuman_mulai),
            end: new Date(listRangeTanggal.pengumuman_akhir),
        },
        {
            title: 'Laporan Kemajuam',
            start: new Date(listRangeTanggal.laporan_kemajuan_awal),
            end: new Date(listRangeTanggal.laporan_kemajuan_akhir),
        },
        {
            title: 'Monev',
            start: new Date(listRangeTanggal.monev_mulai),
            end: new Date(listRangeTanggal.monev_akhir),
        },
        {
            title: 'Laporan Akhir',
            start: new Date(listRangeTanggal.lap_akhir_mulai),
            end: new Date(listRangeTanggal.lap_akhir_akhir),
        },
        {
            title: 'Seminar Hasil',
            start: new Date(listRangeTanggal.semhas_mulai),
            end: new Date(listRangeTanggal.semhas_akhir),
        }
    ];

    useEffect(() => {
        getRangeTanggal()
    }, [])

    return (
        <Fragment>
            <HeaderDosen />
            <div className="az-content az-content-dashboard">
                <div className="container">
                    <div className="az-content-body">
                        <h2 className="az-dashboard-title mb-3 mt-3">Daftar Agenda</h2>
                        <Calendar
                            localizer={localizer}
                            events={events}
                            startAccessor="start"
                            endAccessor="end"
                            style={{ height: 700 }}
                        />
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
