import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../components/header'
import { isDosen } from '../../../services/auth/validation';
import { useProfileDosen } from '../../../services/dosen/dashboard';
import { Authentication } from '../../../utils/authentication';

export default function DashboardDosen() {
    const { getProfileDosen, editProfileDosen, getAkumulasiFile, listAkumulasi, listProfileDosen, loading } = useProfileDosen()
    const [form, setForm] = useState([])

    function handlerInput(e) {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handlerEdit = (e) => {
        e.preventDefault();
        editProfileDosen(form);
    }

    useEffect(() => {
        getProfileDosen(Authentication().nidn)
    }, [])

    useEffect(() => {
        getAkumulasiFile(Authentication().nidn)
    }, [])

    useEffect(() => {
        setForm(listProfileDosen)
    }, [listProfileDosen])

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <div className="az-dashboard-one-title">
                                <div>
                                    <h2 className="az-dashboard-title">Hi, selamat datang !</h2>
                                    <p className="az-dashboard-text">Di aplikasi sistem informasi penelitian dan pengabdian masyarakat Institut Asia.</p>
                                </div>
                            </div>

                            <div className='row'>
                                <div className="col-md-6">
                                    <form onSubmit={handlerEdit}>
                                        <div className="card card-dashboard-two">
                                            <div className="card-header pb-3">
                                                <div className="col-md-12">
                                                    <div className="row">
                                                        <h5 style={{ width: '50%', marginTop: '6px' }}>Profil Dosen</h5>
                                                        <p style={{ width: '50%' }} align="right">
                                                            <button className="btn btn-info btn-with-icon" type='submit' disabled={loading}>
                                                                <i className="typcn typcn-pencil" /> update
                                                            </button>
                                                        </p>
                                                    </div>
                                                </div>
                                                <hr />
                                                {loading ? <div className="loader mt-5 mb-5"></div> :
                                                    <div className='row'>
                                                        <div className='col-md-12 mb-3'>
                                                            <p className="az-dashboard-text">Nama Lengkap</p>
                                                            <input type='text' name="nama" onChange={handlerInput} value={form.nama} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">NIDN / NUPTK / NIDK</p>
                                                            <input type='text' name="nidn" onChange={handlerInput} value={form.nidn} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">No. KTP</p>
                                                            <input type='text' name="ktp" onChange={handlerInput} value={form.ktp} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Institusi</p>
                                                            <input type='text' name="institusi" onChange={handlerInput} value={form.institusi} className='form-control' disabled></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">No. HP</p>
                                                            <input type='text' name="nohp" onChange={handlerInput} value={form.nohp} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Fakultas</p>
                                                            <select name="fakultas" onChange={handlerInput} value={form.fakultas} className='form-control' >
                                                                <option hidden>pilih</option>
                                                                <option value="Fakultas Teknologi dan Desain">Fakultas Teknologi dan Desain</option>
                                                                <option value="Fakultas Ekonomi dan Bisnis">Fakultas Ekonomi dan Bisnis</option>
                                                                <option value="Pascasarjana">Pascasarjana</option>
                                                            </select>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Alamat E-Mail</p>
                                                            <input type='email' name="email" onChange={handlerInput} value={form.email} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Program Studi</p>
                                                            <input type='text' name="program_studi" onChange={handlerInput} value={form.program_studi} className='form-control' disabled></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Website</p>
                                                            <input type='text' name="website" onChange={handlerInput} value={form.website} className='form-control'></input>
                                                        </div>
                                                        <div className="col-md-6 mb-3">
                                                            <label>Jenjang Pendidikan</label>
                                                            <select className='form-control' name="jenjang" value={form.jenjang} onChange={handlerInput} required>
                                                                <option hidden>pilih</option>
                                                                <option value="S2">S2 - Magister</option>
                                                                <option value="S3">S3 - Doktor</option>
                                                            </select>
                                                        </div>
                                                        <div className="col-md-6 mb-3">
                                                            <label>Jabatan Akademik</label>
                                                            <select className='form-control' name="jabatan" value={form.jabatan} onChange={handlerInput} required>
                                                                <option hidden>pilih</option>
                                                                <option value="DOSEN">Dosen</option>
                                                                <option value="AD">Asisten Dosen</option>
                                                                <option value="AA">Asisten Ahli</option>
                                                                <option value="DM">Dosen Madya</option>
                                                                <option value="L">Lektor</option>
                                                                <option value="LK">Lektor Kepala</option>
                                                                <option value="GB">Guru Besar</option>
                                                            </select>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Tempat Lahir</p>
                                                            <input type='text' name="tempat_lahir" onChange={handlerInput} value={form.tempat_lahir} className='form-control' ></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Tanggal Lahir</p>
                                                            <input type='date' name="tanggal_lahir" onChange={handlerInput} value={form.tanggal_lahir} className='form-control' ></input>
                                                        </div>
                                                        <div className='col-md-12 mb-3'>
                                                            <p className="az-dashboard-text">Alamat</p>
                                                            <textarea name="alamat_rumah" onChange={handlerInput} value={form.alamat_rumah} className='form-control'></textarea>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">ID Google Scholar</p>
                                                            <input type='text' name="id_scholar" onChange={handlerInput} value={form.id_scholar} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">ID SINTA</p>
                                                            <input type='text' name="id_sinta" onChange={handlerInput} value={form.id_sinta} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">ID Scopus</p>
                                                            <input type='text' name="id_scopus" onChange={handlerInput} value={form.id_scopus} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">WOS</p>
                                                            <input type='text' name="wos" onChange={handlerInput} value={form.wos} className='form-control'></input>
                                                        </div>
                                                        <div className='col-md-6 mb-3'>
                                                            <p className="az-dashboard-text">Orchid</p>
                                                            <input type='text' name="orchid" onChange={handlerInput} value={form.orchid} className='form-control'></input>
                                                        </div>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div className="col-md-6">
                                    <div className="row">
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Penelitian}
                                                        <span className="icon"><i className="bi bi-binoculars-fill" /></span>
                                                    </h6>
                                                    <p>Penelitian</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Pengabdian}
                                                        <span className="icon"><i className="bi bi-award-fill" /></span>
                                                    </h6>
                                                    <p>Pengabdian</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.HKI}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>HKI</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Buku}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Buku</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Paten}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Paten</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Artikel_berputasiQ1Q2}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Artikel Pada Jurnal Internasional Berputasi Q1 – Q2</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Artikel_reputasiQ3Q4}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Artikel Pada Jurnal Internasional Bereputasi Q3 – Q4</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Artikel_internasional}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Artikel Pada Jurnal Internasional</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Artikel_nasionalS1S2}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Artikel Pada Jurnal Nasional S1 – S2</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <h6 className='mb-3'>
                                                        {listAkumulasi.Artikel_nasionalS5S6}
                                                        <span className="icon"><i className="bi bi-arrow-up-right-circle-fill" /></span>
                                                    </h6>
                                                    <p>Artikel Pada Jurnal Nasional S5 – S6</p>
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
