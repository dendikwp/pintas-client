import React, { Fragment, useEffect, useRef, useState } from 'react'
import HeaderOp from '../components/header'
import { useHakAkses } from '../../../services/operator/hakAkses'
import SearchTable from '../../../utils/searchTable';
import { isOperator } from '../../../services/auth/validation';
import swal from "sweetalert";


export default function DataDosen() {
    const { dataDosen, updateAkses, detailDosen, editDosen,
        list_dosen, loading, detail, loading_detail } = useHakAkses();

    const modal = useRef(null)
    const [form, setForm] = useState([])



    const handleAkses = async (e) => {
        try {
            const targetId = e.target.name;
            const newHakAkses = e.target.value;

            console.log("Target ID:", targetId);
            console.log("New Hak Akses:", newHakAkses);

            if (newHakAkses === "verifikator") {
                // Check if there is already a verifikator
                const existingVerifikator = list_dosen.find(dosen => dosen.hak_akses === "verifikator");
                if (existingVerifikator) {
                    swal({
                        icon: 'warning',
                        title: 'Verifikator Already Selected',
                        text: `Telah terdeteksi dosen menjadi verifikator`,
                    });
                    return; 
                }
            }

            const targetElement = document.getElementById(targetId);
            const spinnerElement = document.getElementById("spinner" + targetId);

            if (!targetElement || !spinnerElement) {
                console.error("Target element or spinner element not found");
                return;
            }

            targetElement.style.display = "none";
            spinnerElement.classList.remove("hidden");

            const filteredData = list_dosen.filter(item => item.nidn === targetId);
            if (filteredData.length === 0) {
                console.error("No matching dosen found");
                return;
            }

            const data = {
                ...filteredData[0],
                hak_akses: newHakAkses
            };

            console.log("Data to update:", data);

            await updateAkses(data);

            targetElement.style.display = "block";
            spinnerElement.classList.add("hidden");
        } catch (error) {
            console.error(error);
            alert('gagal ubah akses');
        }
    };



    const getDetail = (nidn) => {
        detailDosen(nidn)
    }

    function handlerInput(e) {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handlerEdit = (e) => {
        e.preventDefault();
        editDosen(form, modal);
    }

    useEffect(() => {
        dataDosen()
    }, [])

    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        setForm(detail)
    }, [detail])

    if (isOperator()) {
        return (
            <Fragment>
                <HeaderOp />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title mb-4">Data Dosen.</h2>
                            {loading ? <div className="loader mt-5 mb-5"></div> :
                                <>
                                    <input
                                        className='form-control mb-4'
                                        type="text"
                                        placeholder="Cari Nama atau NIDN"
                                        id='search-table-input'
                                    />
                                    <div className="table-responsive">
                                        <table className="table table-hover mg-b-0" id='table-search'>
                                            <thead>
                                                <tr>
                                                    <th>No</th>
                                                    <th>Nama Lengkap</th>
                                                    <th>NIDN/NUPTK/NIDK</th>
                                                    <th>Akses</th>
                                                    <th>Aksi</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {list_dosen.map((list, i) => {
                                                    return (
                                                        <tr key={i}>
                                                            <th>{i + 1}</th>
                                                            <td>{list.nama}</td>
                                                            <td>{list.nidn}</td>
                                                            <td>
                                                                <select className='form-control'
                                                                    id={list.nidn}
                                                                    name={list.nidn}
                                                                    defaultValue={list.hak_akses}
                                                                    onChange={handleAkses}>
                                                                    <option hidden>Hak Akses</option>
                                                                    <option value="dosen">Dosen</option>
                                                                    <option value="reviewer">Reviewer</option>
                                                                    <option value="verifikator">Verifikator</option>
                                                                </select>
                                                                <div className="spinner hidden" id={`spinner${list.nidn}`}>
                                                                    <div className="bounce1" />
                                                                    <div className="bounce2" />
                                                                    <div className="bounce3" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <button className="btn btn-indigo btn-sm" data-toggle="modal" data-target=".bd-example-modal-xl"
                                                                    onClick={() => getDetail(list.nidn)}>
                                                                    <i className="bi bi-pencil" /> &nbsp; edit <span className="icon"></span>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    )
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            }
                        </div>
                    </div>
                </div>
                <div className="modal fade bd-example-modal-xl" id="modal" tabIndex="-1" role="dialog" aria-labelledby="myLargeModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-xl">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h4 className="modal-title">Edit Profil Dosen</h4>
                                <button type="button" className="close" data-dismiss="modal" ref={modal}>&times;</button>
                            </div>
                            {loading_detail ? <div className="loader mt-5 mb-5"></div> :
                                <div className="modal-body">
                                    <form onSubmit={handlerEdit}>
                                        <div className="row row-xl">
                                            <div className="col-md-4 mb-3">
                                                <label>Nama Dosen</label>
                                                <input className="form-control" name="nama" type="text" required
                                                    defaultValue={detail.nama} onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-4 mb-3">
                                                <label>NIDN/NUPTK/NIDK</label>
                                                <input className="form-control" name="nidn" type="text" required
                                                    defaultValue={detail.nidn} onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-4 mb-3">
                                                <label>Institusi</label>
                                                <input className="form-control" name="institusi" defaultValue={detail.institusi} onChange={handlerInput} type="text" disabled />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Fakultas</label>
                                                <input className="form-control" type="text" disabled name="fakultas"
                                                    defaultValue={detail.fakultas} onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Program Studi</label>
                                                <input className="form-control" type="text" disabled name="program_studi"
                                                    defaultValue={detail.program_studi} onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Jenjang Pendidikan</label>
                                                <select className='form-control' name="jenjang" defaultValue={detail.jenjang} onChange={handlerInput} required>
                                                    <option hidden>pilih</option>
                                                    <option value="S2">S2 - Magister</option>
                                                    <option value="S3">S3 - Doktor</option>
                                                </select>
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Jabatan Akademik</label>
                                                <select className='form-control' name="jabatan" defaultValue={detail.jabatan} onChange={handlerInput} required>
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
                                            <div className="col-md-12 mb-3">
                                                <label>Alamat Rumah</label>
                                                <input className="form-control" name="alamat_rumah" defaultValue={detail.alamat_rumah} onChange={handlerInput} placeholder="..." type="text" required />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Tempat Lahir</label>
                                                <input className="form-control" name="tempat_lahir" defaultValue={detail.tempat_lahir} onChange={handlerInput} placeholder="..." type="text" required />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Tanggal Lahir</label>
                                                <input className="form-control" name="tanggal_lahir" defaultValue={detail.tanggal_lahir} onChange={handlerInput} placeholder="..." type="date" required />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>No KTP</label>
                                                <input className="form-control" name="ktp" defaultValue={detail.ktp} onChange={handlerInput} placeholder="..." type="number" required />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>No HP</label>
                                                <input className="form-control" name="nohp" defaultValue={detail.nohp} onChange={handlerInput} placeholder="..." type="number" required />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Email</label>
                                                <input className="form-control" name="email" defaultValue={detail.email} onChange={handlerInput} placeholder="..." type="email" />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Website</label>
                                                <input className="form-control" name="website" defaultValue={detail.website} onChange={handlerInput} placeholder="..." type="text" />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>ID Scholar</label>
                                                <input className="form-control" name="id_scholar" defaultValue={detail.id_scholar} onChange={handlerInput} placeholder="..." type="text" />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>ID Scopus</label>
                                                <input className="form-control" name="id_scopus" defaultValue={detail.id_scopus} onChange={handlerInput} placeholder="..." type="text" />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>ID Sinta</label>
                                                <input className="form-control" name="id_sinta" defaultValue={detail.id_sinta} onChange={handlerInput} placeholder="..." type="text" />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>WOS</label>
                                                <input className="form-control" name="wos" defaultValue={detail.wos} onChange={handlerInput} placeholder="..." type="text" />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label>Orchid</label>
                                                <input className="form-control" name="orchid" defaultValue={detail.orchid} onChange={handlerInput} placeholder="..." type="text" />
                                            </div>
                                            <div className="col-md-12 mt-4">
                                                <p align="right" style={{ marginBottom: 0 }}>
                                                    <button className="btn btn-success btn-with-icon" type='submit'>
                                                        <i className="typcn typcn-archive" /> Simpan
                                                    </button>
                                                </p>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </Fragment >
        )
    }
}
