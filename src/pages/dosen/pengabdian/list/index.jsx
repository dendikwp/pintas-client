import React, { Fragment, useEffect, useRef, useState } from 'react'
import { isDosen } from '../../../../services/auth/validation';
import HeaderDosen from '../../components/header';
import { Authentication } from '../../../../utils/authentication';
import { addSeparator } from '../../../../utils/separator';
import StatusUsulan from '../../../../utils/statusUsulan';
import { Link } from 'react-router-dom';
import { usePengabdianDosen } from '../../../../services/dosen/pengabdian';
import SearchTable from '../../../../utils/searchTable';

export default function ListPengabdian() {
    const { GetListPengabdian, getTahapanPengabdian, deletePengabdianInternal, list_tahapan_pengabdian, list_pengabdian, loading } = usePengabdianDosen()

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedPengabdian = list_pengabdian.slice(startIndex, endIndex);

    const totalItems = list_pengabdian.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    }

    const handleDelete = (id) => {
        const formData = new FormData();
        formData.append("id", id);
        deletePengabdianInternal(formData)
    }

    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        GetListPengabdian(Authentication().nidn)
        getTahapanPengabdian(Authentication().nidn)
    }, [])

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <p className='text-center m-0 fw-semibold'>Status usulan terakhir:</p>
                            <p className='text-center m-0 mt-1 mb-3'>{list_tahapan_pengabdian.judul}</p>
                            <ul className="nav nav-pills justify-content-center text-center custom">
                                <li className="nav-item">
                                    <div className={list_tahapan_pengabdian.tahapan1 ? "step-line active" : "step-line"} />
                                    <a className={list_tahapan_pengabdian.tahapan1 ? "nav-link active custom" : "nav-link custom"} >
                                        <span className="icon"><i className="bi bi-check-circle" /></span>
                                        <span className="text">Tahap Seleksi/Usulan</span>
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <div className={list_tahapan_pengabdian.tahapan2 ? "step-line active" : "step-line"} />
                                    <a className={list_tahapan_pengabdian.tahapan2 ? "nav-link active custom" : "nav-link custom"} >
                                        <span className="icon"><i className="bi bi-check-circle" /></span>
                                        <span className="text">Tahap Pelaksanaan</span>
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <div className={list_tahapan_pengabdian.tahapan3 ? "step-line active" : "step-line"} />
                                    <a className={list_tahapan_pengabdian.tahapan3 ? "nav-link active custom" : "nav-link custom"} >
                                        <span className="icon"><i className="bi bi-check-circle" /></span>
                                        <span className="text">Tahap Pasca Pelaksanaan</span>
                                    </a>
                                </li>
                            </ul>
                            <h2 className="az-dashboard-title mb-1 mt-2">Usulan Pengabdian.</h2>
                            <div className="row">
                                <div className="col-lg-12 mt-4">
                                    <input
                                        className='form-control mb-4'
                                        type="text"
                                        placeholder="Pencarian..."
                                        id='search-table-input'
                                    />
                                    {loading ? <div className="loader mt-5 mb-5"></div> :
                                        <div className="table-responsive">
                                            <table className="table table-hover mg-b-0" id='table-search'>
                                                <thead>
                                                    <tr>
                                                        <th>No</th>
                                                        <th>Judul</th>
                                                        <th>Role</th>
                                                        <th>Anggota</th>
                                                        <th>Reviewer</th>
                                                        <th>Skor</th>
                                                        <th>Status</th>
                                                        <th>Dana Disetujui</th>
                                                        <th>Aksi</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {list_pengabdian.map((list, i) => {
                                                        return (
                                                            <tr key={i}>
                                                                <th>{i + 1}</th>
                                                                <td>{list.judul}</td>
                                                                <td>{list.keterangan}</td>
                                                                <td>
                                                                    {list.pengusul.map((item, index) => (
                                                                        <div key={index}>
                                                                            {item.nidn ? <p><b>NIDN : {item.nidn}</b> <br /> {item.nama_dosen}</p> : <p><b>Non Dosen:</b> <br />{item.nama}</p>}
                                                                        </div>
                                                                    ))}
                                                                </td>
                                                                <td>
                                                                    <p className='m-0'>
                                                                        <span className='fw-semibold'>Reviewer 1</span>
                                                                        <br />
                                                                        <i className="bi bi-eye-slash"></i> tidak ditampilkan
                                                                    </p>
                                                                    <p className='m-0 mt-1'>
                                                                        <span className='fw-semibold'>Reviewer 2</span>
                                                                        <br />
                                                                        <i className="bi bi-eye-slash"></i> tidak ditampilkan
                                                                    </p>
                                                                </td>
                                                                <td>
                                                                    <p className='badge badge-pill badge-info'>Proposal : {list.skor_proposal.toFixed(2)}</p>
                                                                    <br />
                                                                    <p className='badge badge-pill badge-primary'>Monev : {list.skor_monev.toFixed(2)}</p>
                                                                    <br />
                                                                    <p className='badge badge-pill badge-success'>Semhas : {list.skor_semhas.toFixed(2)}</p>
                                                                </td>
                                                                <td>
                                                                    <StatusUsulan status={list.status_pengabdian} />
                                                                </td>
                                                                <td>
                                                                    Rp. {addSeparator(list.total_anggaran)}
                                                                </td>
                                                                <td>
                                                                    {list.keterangan !== 'Anggota' && (
                                                                        <>
                                                                            <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                                <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                            </button>
                                                                            <div className="dropdown-menu">
                                                                                <Link target='_blank' to={`/progress-pengabdian/${list.id}`} className="dropdown-item">
                                                                                    <i className="typcn typcn-eye" /> Lihat Progress
                                                                                </Link>
                                                                                {list.status_edit ? <Link target='_blank' to={`/pengajuan-pengabdian/${list.id}`} className="dropdown-item"><i className="typcn typcn-pencil" /> Edit</Link> : null}
                                                                                {list.status_edit ?
                                                                                    <button onClick={() => handleDelete(list.id)} className="dropdown-item">
                                                                                        <i className="typcn typcn-trash" /> Hapus
                                                                                    </button>
                                                                                    : null}
                                                                                <Link target='_blank' to={`/laporan-kemajuan-pengabdian/${list.id}`} className="dropdown-item"><i className="typcn typcn-stopwatch" /> Laporan Kemajuan</Link>
                                                                                <Link target='_blank' to={`/laporan-akhir-pengabdian/${list.id}`} className="dropdown-item"><i className="typcn typcn-document-text" /> Laporan Akhir</Link>
                                                                                {list.surat_tugas ? (
                                                                                    <a href={list.surat_tugas} target='_blank' className="dropdown-item">
                                                                                        <i className="typcn typcn-printer" /> Cetak Surat Tugas
                                                                                    </a>
                                                                                ) : (
                                                                                    <span className="dropdown-item">
                                                                                        <i className="typcn typcn-times" /> Surat Tugas Belum Tersedia
                                                                                    </span>
                                                                                )}
                                                                                {list.surat_kontrak ? (
                                                                                    <a href={list.surat_kontrak} target='_blank' className="dropdown-item">
                                                                                        <i className="typcn typcn-printer" /> Cetak Surat Kontrak
                                                                                    </a>
                                                                                ) : (
                                                                                    <span className="dropdown-item">
                                                                                        <i className="typcn typcn-times" /> Surat Kontrak Belum Tersedia
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        )
                                                    })}
                                                </tbody>
                                            </table>
                                            <div className="form-inline float-left mt-2">
                                                <span className="mr-2">Total Data: {totalItems}</span>
                                                <select value={itemsPerPage} onChange={handleItemsPerPageChange} className="form-control">
                                                    <option value={10}>10</option>
                                                    <option value={25}>25</option>
                                                    <option value={50}>50</option>
                                                </select>
                                                &nbsp;
                                                <button className="btn btn-indigo" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                                                    Previous
                                                </button>
                                                <span className="mx-2">Page {currentPage} of {totalPages}</span>
                                                <button className="btn btn-indigo" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                                                    Next
                                                </button>
                                            </div>
                                        </div>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Fragment >
        )
    }
}