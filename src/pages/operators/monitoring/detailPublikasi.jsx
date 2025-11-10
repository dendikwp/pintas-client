import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { isDosen, isOperator } from '../../../services/auth/validation';
import HeaderDosen from '../../dosen/components/header';
import { usePublikasiDosen } from '../../../services/dosen/publikasi';
import { useParams } from 'react-router-dom';
import { addSeparator, removeSeparator } from '../../../utils/separator';
import { Authentication } from '../../../utils/authentication';

export default function DetailPublikasi() {
    const { getDetailPublikasi, accDanaAdmin, detail_publikasi, loading } = usePublikasiDosen()
    let { id } = useParams();
    const [danaAdmin, setDanaAdmin] = useState('')

    useEffect(() => {
        if (id != null) {
            getDetailPublikasi(id)
        }
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let data = {
                idPublikasi: id,
                dana_admin: removeSeparator(danaAdmin)
            }
            console.log(data)
            await accDanaAdmin(data, id)
            await getDetailPublikasi(id)
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };

    if (isOperator() || isDosen()) {
        const list_pengusul = detail_publikasi.pengusul ?? []
        return (
            <Fragment>
                {isOperator() ? <HeaderOp /> : isDosen() ? <HeaderDosen /> : null}
                {loading ? <div className="loader mt-5 mb-5"></div> :
                    <div className="az-content az-content-dashboard">
                        <div className="container">
                            <form onSubmit={handleSubmit}>
                                <div className="az-content-body">
                                    <h2 className="az-dashboard-title mt-3 mb-5">Detail Publikasi {detail_publikasi.jenis}.</h2>
                                    <div className="table-responsive mb-2">
                                        <table className="table table-hover mg-b-0" id='table-search'>
                                            <thead>
                                                <tr>
                                                    <th width="5%">No</th>
                                                    <th width="15%">NIDN / NIM</th>
                                                    <th width="40%">Nama Pengusul</th>
                                                    <th width="20%">Status Pengusul</th>
                                                    <th width="20%">Afiliasi</th>
                                                    <th width="20%">Status</th>
                                                    <th width="20%">Peran</th>
                                                </tr>
                                            </thead>
                                            {list_pengusul.map((list, i) => {
                                                return (
                                                    <tr key={i}>
                                                        <td>{i + 1}</td>
                                                        <td>{list.nidn} {list.nim}</td>
                                                        <td>{list.nama_dosen} {list.nama_mahasiswa}</td>
                                                        <td>{list.status_pengusul}</td>
                                                        <td>{list.afiliasi}</td>
                                                        <td>{list.role}</td>
                                                        <td>{list.peran}</td>
                                                    </tr>
                                                )
                                            })}
                                        </table>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-9  mb-3">
                                            <label><b>Judul Publikasi</b></label>
                                            <br />
                                            {detail_publikasi.judul_publikasi}
                                        </div>
                                        <div className="col-md-3 mb-3">
                                            <label><b>Kegiatan Litabmas</b></label>
                                            <br />
                                            {detail_publikasi.kegiatan_litabmas}
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-9 mb-3">
                                            <label><b>Judul Litabmas</b></label>
                                            <br />
                                            {detail_publikasi.judul_litabmas}
                                        </div>
                                    </div>
                                    <h2 className="az-dashboard-title mt-3 mb-3">Jenis Publikasi.</h2>
                                    <div className="table-responsive mb-2">
                                        <table className="table table-hover mg-b-0 " id="table-search">
                                            <thead>
                                                <tr>
                                                    <th>No</th>
                                                    <th>Kategori Publikasi</th>
                                                    <th>Judul</th>
                                                    <th>File</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>1</td>
                                                    <td>{detail_publikasi.jenis_publikasi}</td>
                                                    <td>
                                                        {(detail_publikasi.judul_artikel || detail_publikasi.judul_buku || detail_publikasi.judul_hki || detail_publikasi.judul_seminar)}
                                                    </td>
                                                    <td>
                                                        {detail_publikasi.bukti_buku ? (
                                                            <a href={detail_publikasi.bukti_buku} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${detail_publikasi.bukti_buku}`}>
                                                                <i className="typcn typcn-download" /> unduh buku
                                                            </a>
                                                        ) : (
                                                            null
                                                        )}
                                                        {detail_publikasi.bukti_hki ? (
                                                            <a href={detail_publikasi.bukti_hki} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${detail_publikasi.bkti_hki}`}>
                                                                <i className="typcn typcn-download" /> unduh hki
                                                            </a>
                                                        ) : (
                                                            null
                                                        )}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <h2 className="az-dashboard-title mt-3 mb-3">Sumber Dana.</h2>
                                    <div className='row'>
                                        <div className="col-md-3 mb-3">
                                            <label><b>Dana Dari Dosen</b></label>
                                            <br />
                                            Rp. {addSeparator(detail_publikasi.sumber_dana)}
                                        </div>
                                        <div className="col-md-3 mb-3">
                                            <label><b>Revisi Dana Admin</b></label>
                                            <br />
                                            {detail_publikasi.dana_admin ? (
                                                <><b>Rp. {addSeparator(detail_publikasi.dana_admin)}</b></>
                                            ) : (
                                                <i>-</i>
                                            )}
                                            {isOperator() ? (
                                                <input
                                                    className='form-control'
                                                    type="text"
                                                    name='dana_admin'
                                                    value={addSeparator(danaAdmin)}
                                                    onChange={(event) => setDanaAdmin(event.target.value)}
                                                    placeholder='masukan nominalnya disini'
                                                />
                                            ) : null}
                                        </div>
                                    </div>

                                    {isOperator() ? (
                                        <p align="right">
                                            <button className="btn btn-success btn-with-icon mb-4" type='submit' >
                                                <i className="typcn typcn-archive" /> Simpan
                                            </button>
                                        </p>
                                    ) : null}

                                </div>
                            </form>
                        </div>
                    </div >
                }
            </Fragment >
        )
    }
}