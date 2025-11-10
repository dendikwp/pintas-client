import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { useViewRangeTanggal } from '../../../services/operator/rangeTanggal'
import { isOperator } from '../../../services/auth/validation';

export default function RangeTanggal() {
    const { getRangeTanggal, editRangeTanggal, listRangeTanggal, loading } = useViewRangeTanggal()
    const [form, setForm] = useState([])

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };

    const handlerSubmit = (e) => {
        e.preventDefault()
        editRangeTanggal(form)
    }

    useEffect(() => {
        getRangeTanggal()
    }, [])

    useEffect(() => {
        setForm(listRangeTanggal)
    }, [listRangeTanggal])

    if (isOperator()) {
        return (
            <Fragment>
                <HeaderOp />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title mb-4">Setting Range Tanggal.</h2>
                            <form onSubmit={handlerSubmit}>
                                <div className="row row-xl">
                                    <div className="col-md-6 mb-3">
                                        <label>Pengajuan Mulai</label>
                                        <input className="form-control" name="pengajuan_mulai" type="date" value={form.pengajuan_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Pengajuan Akhir</label>
                                        <input className="form-control" name="pengajuan_akhir" type="date" value={form.pengajuan_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Review Mulai Proposal</label>
                                        <input className="form-control" name="review_mulai" type="date" value={form.review_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Review Akhir Proposal</label>
                                        <input className="form-control" name="review_akhir" type="date" value={form.review_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Verifkasi Mulai</label>
                                        <input className="form-control" name="verifikasi_mulai" type="date" value={form.verifikasi_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Verifikasi Akhir</label>
                                        <input className="form-control" name="verifikasi_akhir" type="date" value={form.verifikasi_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Pengumuman Mulai</label>
                                        <input className="form-control" name="pengumuman_mulai" type="date" value={form.pengumuman_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Pengumuman Akhir</label>
                                        <input className="form-control" name="pengumuman_akhir" type="date" value={form.pengumuman_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Laporan Kemajuan Mulai</label>
                                        <input className="form-control" name="lap_kemajuan_mulai" type="date" value={form.lap_kemajuan_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Laporan Kemajuan Akhir</label>
                                        <input className="form-control" name="lap_kemajuan_akhir" type="date" value={form.lap_kemajuan_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Monev Mulai</label>
                                        <input className="form-control" name="monev_mulai" type="date" value={form.monev_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Monev Akhir</label>
                                        <input className="form-control" name="monev_akhir" type="date" value={form.monev_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Laporan Akhir Mulai</label>
                                        <input className="form-control" name="lap_akhir_mulai" type="date" value={form.lap_akhir_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Laporan Akhir Akhir</label>
                                        <input className="form-control" name="lap_akhir_akhir" type="date" value={form.lap_akhir_akhir} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Seminar Hasil Mulai</label>
                                        <input className="form-control" name="semhas_mulai" type="date" value={form.semhas_mulai} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Seminar Hasil Akhir</label>
                                        <input className="form-control" name="semhas_akhir" type="date" value={form.semhas_akhir} onChange={handlerInput} required />
                                    </div>
                                </div>
                                <p align="right">
                                    <button className="btn btn-indigo btn-with-icon mt-4 mb-4" disabled={loading}>
                                        {loading ? "Loading..." : "Simpan"}
                                    </button>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </Fragment >
        )
    }
}
