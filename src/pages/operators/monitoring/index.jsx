// catatan
// pada publikasi, jika operator klik ajukan, maka akan dikirkm ke verifikator untuk persetujuan pendanaan
// pada penelitian dan pengabdian, pada status persetujuan, maka operator akan memilih reviewer 1 dan 2 untuk memberikan penilaian, dan
// nanti akan diteruskan ke verifikator untuk persetujuan pendanaan

import React, { Fragment, useEffect, useRef, useState } from 'react'
import HeaderOp from '../components/header'
import { isOperator } from '../../../services/auth/validation';
import { useMonitoring } from '../../../services/operator/monitoring'
import SearchTable from '../../../utils/searchTable';
import StatusUsulan from '../../../utils/statusUsulan'
import { addSeparator } from '../../../utils/separator';
import { Link, useLocation } from 'react-router-dom';
import StatusPublikasi from '../../../utils/statusPublikasi';
import JenisPublikasi from '../../../utils/jenisPublikasi';
import { sortData } from '../../../utils/sortingTable';

export default function MonitoringOP() {
    const location = useLocation();
    const { dropdownDosen, dataMonitoring, setReviewer, sendReminder, uploadSurat, list_monitoring, list_dosen, loading, loading_list, loading_set, loading_reminder } = useMonitoring();
    const [selectedReviewer, setSelectedReviewer] = useState(null);
    const [selectedId, setSelectedId] = useState('');
    const [idPengajuan, setIdPengajuan] = useState('');
    const [filter, setFilter] = useState({
        jenis: "",
        tahun: "",
    })

    const modal = useRef(null)
    const [jenisUsulan, setJenisUsulan] = useState('');

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedMonitoringData = list_monitoring.slice(startIndex, endIndex);
    const paginatedPublicationData = list_monitoring.slice(startIndex, endIndex);

    const totalItems = jenisUsulan === 'penelitian' || jenisUsulan === 'pengabdian' ? list_monitoring.length : list_monitoring.length;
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

    const [sortConfig, setSortConfig] = useState({ key: '', direction: 'ascending' });

    const handleSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const sortedMonitoringData = sortData(paginatedMonitoringData, sortConfig);
    const sortedPublicationData = sortData(paginatedPublicationData, sortConfig);

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setFilter({ ...filter, [name]: value });
    };

    const handlerFilter = (e) => {
        e.preventDefault()
        if (filter.jenis) {
            setJenisUsulan(filter.jenis);
        }
        dataMonitoring(filter)
    }

    const handleReviewerChange = (reviewerNumber, id, id_pengajuan) => {
        setSelectedReviewer(reviewerNumber);
        setSelectedId(id)
        setIdPengajuan(id_pengajuan)
    };

    const saveReviewer = async () => {
        let data = {
            id: idPengajuan,
            reviewer: selectedId,
            status: selectedReviewer === 1 ? "R1" : selectedReviewer === 2 ? "R2" : ""
        }
        await setReviewer(data, filter, modal)
    };

    const getNamaDosen = (id) => {
        if (id != "" && !loading_list) {
            const data = list_dosen.find(dosen => dosen.id === id)
            if (data) {
                return data.nama
            } else {
                return ""
            }
        } else {
            return ""
        }
    }

    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        dropdownDosen()
    }, [])

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const jenis = params.get("jenis") ? params.get("jenis").charAt(0).toLowerCase() + params.get("jenis").slice(1) : "";
        const tahun = params.get("tahun") || "";
        setFilter({ jenis, tahun });

        if (jenis) {
            setJenisUsulan(jenis);
        }

        if (jenis || tahun) {
            dataMonitoring({ jenis, tahun });
        }
    }, [location]);

    if (isOperator()) {
        return (
            <Fragment>
                <HeaderOp />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <div className="row">
                                <div className='col-lg-12'>
                                    <h2 className="az-dashboard-title mb-4">Monitoring.</h2>
                                    <h6 style={{ position: 'absolute', right: '12px', top: '5px', cursor: 'pointer' }} onClick={loading_reminder ? null : sendReminder}>
                                        <i className="typcn typcn-location-arrow" /><i className="typcn typcn-calendar" />&nbsp; {loading_reminder ? "loading..." : "send reminder"}
                                    </h6>
                                </div>
                                <div className="col-lg-12">
                                    <form onSubmit={handlerFilter}>
                                        <div className="row">
                                            <div className="col-lg-2 mb-3">
                                                <label className="mg-b-10">Jenis Usulan</label>
                                                <select name="jenis" onChange={handlerInput} className="form-control" value={filter.jenis} required>
                                                    <option label="Jenis Usulan" />
                                                    <option value="penelitian">Penelitian</option>
                                                    <option value="pengabdian">Pengabdian</option>
                                                    <option value="publikasi">Publikasi</option>
                                                </select>
                                            </div>
                                            <div className="col-lg-2">
                                                <label className="mg-b-10">Tahun Usulan</label>
                                                <input type="number" className='form-control' name='tahun' onChange={handlerInput} placeholder='Tahun Usulan' value={filter.tahun} required />
                                            </div>
                                            <div className="col-lg-2 mb-3">
                                                <button className="btn btn-success btn-with-icon" type='submit' disabled={loading} style={{ marginTop: '30.7px' }}>
                                                    <i className="typcn typcn-zoom" /> Cari Data
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div className="col-lg-12 mt-4">
                                    <input
                                        className='form-control mb-4'
                                        type="text"
                                        placeholder="Pencarian..."
                                        id='search-table-input'
                                    />
                                    <>
                                        {loading ? <div className="loader mt-5 mb-5"></div> :
                                            <div className="table-responsive">
                                                {loading || list_monitoring.length > 0 ? (
                                                    jenisUsulan === 'penelitian' || jenisUsulan === 'pengabdian' ? (
                                                        <>
                                                            <table className="table table-hover mg-b-0" id='table-search'>
                                                                <thead>
                                                                    <tr>
                                                                        <th onClick={() => handleSort('no')} style={{ cursor: 'pointer' }}> <i className="typcn typcn-arrow-unsorted" /> No</th>
                                                                        <th onClick={() => handleSort('pengusul')} style={{ cursor: 'pointer' }}>Pengusul</th>
                                                                        <th onClick={() => handleSort('judul')} style={{ cursor: 'pointer' }}>Judul</th>
                                                                        <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }}> <i className="typcn typcn-arrow-unsorted" /> Status</th>
                                                                        <th>Reviewer</th>
                                                                        <th onClick={() => handleSort('skor_proposal')} style={{ cursor: 'pointer' }}>Skor</th>
                                                                        <th>Aksi</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {sortedMonitoringData.map((list, i) => {
                                                                        return (
                                                                            <tr key={i}>
                                                                                <td>{startIndex + i + 1}</td>
                                                                                <td>
                                                                                    {list.pengusul}
                                                                                </td>
                                                                                <td>{list.judul}</td>
                                                                                <td>
                                                                                    <StatusUsulan status={list.status} />
                                                                                </td>
                                                                                <td>
                                                                                    <span className="badge badge-pill badge-secondary" style={{ cursor: 'pointer' }}
                                                                                        data-toggle="modal" data-target="#reviewer-modal"
                                                                                        onClick={() => handleReviewerChange(1, list.reviewer1, list.id)}>
                                                                                        {getNamaDosen(list.reviewer1) != "" ? getNamaDosen(list.reviewer1) : "Reviewer 1"}
                                                                                    </span>
                                                                                    <br />
                                                                                    <span className="badge badge-pill badge-secondary" style={{ cursor: 'pointer' }}
                                                                                        data-toggle="modal" data-target="#reviewer-modal"
                                                                                        onClick={() => handleReviewerChange(2, list.reviewer2, list.id)}>
                                                                                        {getNamaDosen(list.reviewer2) != "" ? getNamaDosen(list.reviewer2) : "Reviewer 2"}
                                                                                    </span>
                                                                                </td>
                                                                                <td>
                                                                                    <p className='badge badge-pill badge-info'>Proposal : {list.skor_proposal.toFixed(2)}</p>
                                                                                    <p className='badge badge-pill badge-primary'>Monev : {list.skor_monev.toFixed(2)}</p>
                                                                                    <p className='badge badge-pill badge-success'>Semhas : {list.skor_semhas.toFixed(2)}</p>
                                                                                </td>
                                                                                <td>
                                                                                    <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                                        <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                                    </button>
                                                                                    <div className="dropdown-menu">
                                                                                        <Link target='_blank' to={filter.jenis == "penelitian" ? `/detail-penelitian/${list.id}` : filter.jenis == "pengabdian" ? `/detail-pengabdian/${list.id}` : null} className="dropdown-item"><i className="typcn typcn-eye" /> Lihat</Link>
                                                                                        <Link target='_blank' to={filter.jenis == "penelitian" ? `/surat-penelitian/${list.id}` : filter.jenis == "pengabdian" ? `/surat-pengabdian/${list.id}` : null} className="dropdown-item"><i className="typcn typcn-upload" /> Upload Surat</Link>
                                                                                    </div>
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
                                                        </>
                                                    ) : jenisUsulan === 'publikasi' ? (
                                                        <>
                                                            <table className="table table-hover mg-b-0" id='table-search'>
                                                                <thead>
                                                                    <tr>
                                                                        <th onClick={() => handleSort('no')} style={{ cursor: 'pointer' }}> <i className="typcn typcn-arrow-unsorted" /> No</th>
                                                                        <th onClick={() => handleSort('judul_publikasi')} style={{ cursor: 'pointer' }}>Judul Publikasi</th>
                                                                        <th onClick={() => handleSort('jenis')} style={{ cursor: 'pointer' }}>Jenis Publikasi</th>
                                                                        <th onClick={() => handleSort('kategori_publikasi')} style={{ cursor: 'pointer' }}>Kategori</th>
                                                                        <th onClick={() => handleSort('kegiatan_litabmas')} style={{ cursor: 'pointer' }}>Kegiatan Litabmas</th>
                                                                        <th onClick={() => handleSort('judul_litabmas')} style={{ cursor: 'pointer' }}>Judul Penelitian</th>
                                                                        <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }}> <i className="typcn typcn-arrow-unsorted" /> Status</th>
                                                                        <th onClick={() => handleSort('sumber_dana')} style={{ cursor: 'pointer' }}>Dana Dosen</th>
                                                                        <th onClick={() => handleSort('sumber_dana')} style={{ cursor: 'pointer' }}>Dana Admin</th>
                                                                        <th>Aksi</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {sortedPublicationData.map((list, i) => {
                                                                        return (
                                                                            <tr key={i}>
                                                                                <td>{startIndex + i + 1}</td>
                                                                                <td>{list.judul_publikasi}</td>
                                                                                <td>
                                                                                    <JenisPublikasi jenis={list.jenis} />
                                                                                </td>
                                                                                <td>{list.kategori_publikasi}</td>
                                                                                <td>{list.kegiatan_litabmas}</td>
                                                                                <td>{list.judul_litabmas}</td>
                                                                                <td>
                                                                                    <StatusPublikasi status={list.status} />
                                                                                </td>
                                                                                <td>
                                                                                    Rp. {addSeparator(list.sumber_dana)}
                                                                                </td>
                                                                                <td>
                                                                                    Rp. {addSeparator(list.dana_admin)}
                                                                                </td>
                                                                                <td>
                                                                                    <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                                        <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                                    </button>
                                                                                    <div className="dropdown-menu">
                                                                                        <Link target='_blank' to={filter.jenis == "publikasi" ? `/detail-publikasi/${list.id}` : null} className="dropdown-item"><i className="typcn typcn-eye" /> Lihat</Link>
                                                                                    </div>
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
                                                        </>
                                                    ) : null
                                                ) : <p className='text-center'>Silahkan Pilih filter dulu!</p>}
                                            </div>
                                        }
                                    </>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="reviewer-modal" className="modal bd-example-modal-md" tabIndex={-1} role="dialog" aria-labelledby="mySmallModalLabel" aria-hidden="true">
                    <div className="modal-dialog modal-md">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="exampleModalLabel">Reviewer {selectedReviewer}</h5>
                                <button type="button" className="close" data-dismiss="modal" aria-label="Close" ref={modal}>
                                    <span aria-hidden="true">×</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <div className='row'>
                                    <div className="col-lg-12 mb-3">
                                        <label className="mg-b-10">list dosen :</label>
                                        <select
                                            name="daftar_usulan"
                                            value={selectedId}
                                            onChange={(e) => setSelectedId(e.target.value)}
                                            className="form-control">
                                            <option value="" label="- pilih reviewer -" />
                                            {
                                                list_dosen.map((dosen, index) => (
                                                    <option key={index} value={dosen.id}>{dosen.nama}</option>
                                                ))
                                            }
                                        </select>
                                        <p align="right" style={{ marginBottom: 0 }}>
                                            <button className="btn btn-success btn-with-icon mt-3" onClick={saveReviewer} type="submit" disabled={loading_set}>
                                                <i className="typcn typcn-archive" />{loading_set ? "Loading..." : " Set Reviewer"}
                                            </button>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </Fragment >
        )
    }
}