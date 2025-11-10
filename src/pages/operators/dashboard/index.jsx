// catatan
// jika dipilih penelitian/pengabdian maka ada 4 box, yaitu usulan penelitian/pengabdian, dinilai, disetujui, ditolak
// jika dipilih publikasi maka ada 3 box, yaitu usulan publikasi, disetujui, ditolak

import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { useViewProfile } from '../../../services/operator/dashboard';
import { isOperator } from '../../../services/auth/validation';
import { useNavigate } from 'react-router-dom';

export default function DashboardOperator() {
    const navigate = useNavigate();
    const { getProfileLembaga, dataAkumulasi, listProfileLembaga, list_akumulasi, loading } = useViewProfile()
    const [filter, setFilter] = useState({
        jenis: "",
        tahun: "",
    })

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setFilter({ ...filter, [name]: value });
    };

    const handlerFilter = (e) => {
        e.preventDefault()
        dataAkumulasi(filter)
    }

    useEffect(() => {
        getProfileLembaga()
    }, [])

    if (isOperator()) {
        return (
            <Fragment>
                <HeaderOp />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <div className="az-dashboard-one-title">
                                <div>
                                    <h2 className="az-dashboard-title">Hi, selamat datang !</h2>
                                    <p className="az-dashboard-text">Di aplikasi sistem informasi penelitian dan pengabdian masyarakat Institut Asia.</p>
                                </div>
                            </div>

                            <div className="row row-sm mg-b-20">
                                <form onSubmit={handlerFilter}>
                                    <div className='row'>
                                        <div className="col-lg-4 mb-3">
                                            <label className="mg-b-10">Jenis Kegiatan</label>
                                            <select name="jenis" className="form-control select2-no-search" onChange={handlerInput}>
                                                <option label="Jenis Usulan" />
                                                <option value="Penelitian">Penelitian</option>
                                                <option value="Pengabdian">Pengabdian</option>
                                                <option value="Publikasi">Publikasi</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-4">
                                            <label className="mg-b-10">Tahun Usulan</label>
                                            <input type="number" className='form-control' onChange={handlerInput} name='tahun' placeholder='Tahun Usulan' required />
                                        </div>
                                        <div className="col-lg-4">
                                            <label className="mg-b-10">.</label>
                                            <button className="btn btn-success btn-with-icon" type='submit' disabled={loading} >
                                                <i className="typcn typcn-zoom" /> Cek
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <div className="row row-sm mg-b-20">
                                <div className="col-lg-5 mg-t-20 mg-lg-t-0">
                                    <div className="row">
                                        <div className="col-md-6 mb-4"
                                            onClick={() => {
                                                if (list_akumulasi.usulan_baru > 0 && filter.jenis && filter.tahun) {
                                                    navigate(`/monitoring?jenis=${filter.jenis}&tahun=${filter.tahun}`);
                                                } else {
                                                    alert("tidak tersedia");
                                                }
                                            }}
                                            style={list_akumulasi.usulan_baru > 0 ? { cursor: 'pointer' } : { cursor: 'not-allowed' }}
                                        >
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6>
                                                        {list_akumulasi.usulan_baru ? list_akumulasi.usulan_baru : 0}
                                                        <i className="icon ion-md-trending-up" />
                                                    </h6>
                                                    <p>Usulan Penelitian</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4"
                                            onClick={() => {
                                                if (list_akumulasi.dinilai > 0 && filter.jenis && filter.tahun) {
                                                    navigate(`/monitoring?jenis=${filter.jenis}&tahun=${filter.tahun}`);
                                                } else {
                                                    alert("tidak tersedia");
                                                }
                                            }}
                                            style={list_akumulasi.dinilai > 0 ? { cursor: 'pointer' } : { cursor: 'not-allowed' }}
                                        >
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6>
                                                        {list_akumulasi.dinilai ? list_akumulasi.dinilai : 0}
                                                        <i className="icon ion-md-trending-up" />
                                                    </h6>
                                                    <p>Usulan Dinilai</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4"
                                            onClick={() => {
                                                if (list_akumulasi.setuju > 0 && filter.jenis && filter.tahun) {
                                                    navigate(`/monitoring?jenis=${filter.jenis}&tahun=${filter.tahun}`);
                                                } else {
                                                    alert("tidak tersedia");
                                                }
                                            }}
                                            style={list_akumulasi.setuju > 0 ? { cursor: 'pointer' } : { cursor: 'not-allowed' }}
                                        >
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6>
                                                        {list_akumulasi.setuju ? list_akumulasi.setuju : 0}
                                                        <i className="icon ion-md-trending-up" />
                                                    </h6>
                                                    <p>Usulan Disetujui</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4"
                                            onClick={() => {
                                                if (list_akumulasi.ditolak > 0 && filter.jenis && filter.tahun) {
                                                    navigate(`/monitoring?jenis=${filter.jenis}&tahun=${filter.tahun}`);
                                                } else {
                                                    alert("tidak tersedia");
                                                }
                                            }}
                                            style={list_akumulasi.ditolak > 0 ? { cursor: 'pointer' } : { cursor: 'not-allowed' }}
                                        >
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6>
                                                        {list_akumulasi.ditolak ? list_akumulasi.ditolak : 0}
                                                        <i className="icon ion-md-trending-up" />
                                                    </h6>
                                                    <p>Usulan Ditolak</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7 mg-t-20 mg-lg-t-0">
                                    <div className="row">
                                        <div className="col-md-12 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h5>Profil lembaga penelitian.</h5>
                                                    <hr />
                                                    <table width="100%">
                                                        <tbody><tr>
                                                            <td width="35%">Nomor SK Pendirian Lembaga</td>
                                                            <td width="5%">:</td>
                                                            <td width="50%">{listProfileLembaga.nomor_sk}</td>
                                                        </tr>
                                                            <tr>
                                                                <td width="35%">Nama Lembaga</td>
                                                                <td width="5%">:</td>
                                                                <td width="50%"> {listProfileLembaga.nama_lembaga}</td>
                                                            </tr>
                                                            <tr>
                                                                <td width="35%">Alamat Lembaga</td>
                                                                <td width="5%">:</td>
                                                                <td width="50%"> {listProfileLembaga.alamat} </td>
                                                            </tr>
                                                            <tr>
                                                                <td width="35%">Nomor Telefon</td>
                                                                <td width="5%">:</td>
                                                                <td width="50%">{listProfileLembaga.telfon}  </td>
                                                            </tr>
                                                            <tr>
                                                                <td width="35%">FAX</td>
                                                                <td width="5%">:</td>
                                                                <td width="50%">{listProfileLembaga.fax} </td>
                                                            </tr>
                                                            <tr>
                                                                <td width="35%">Email</td>
                                                                <td width="5%">:</td>
                                                                <td width="50%">{listProfileLembaga.email} </td>
                                                            </tr>
                                                            <tr>
                                                                <td width="35%">Website</td>
                                                                <td width="5%">:</td>
                                                                <td width="50%">{listProfileLembaga.website} </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Fragment>
        )
    }
}