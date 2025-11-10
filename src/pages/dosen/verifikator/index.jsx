import React, { Fragment, useEffect, useRef, useState } from 'react'
import HeaderDosen from '../components/header'
import { isDosen } from '../../../services/auth/validation';
import { useVerifikator } from '../../../services/dosen/verifikator'
import SearchTable from '../../../utils/searchTable';
import StatusUsulan from '../../../utils/statusUsulan'
import { Link, useLocation } from 'react-router-dom';
import { addSeparator } from '../../../utils/separator';
import StatusPublikasi from '../../../utils/statusPublikasi';
import JenisPublikasi from '../../../utils/jenisPublikasi';

export default function VerifikatorDosen() {
    const location = useLocation();
    const { dataVerifikator, setValidasi,
        list_verifikator, loading, loading_set } = useVerifikator();

    const [filter, setFilter] = useState({
        jenis: "",
        tahun: "",
    })
    const modal = useRef(null)
    const [jenisUsulan, setJenisUsulan] = useState('');

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedMVerifikasiData = list_verifikator.slice(startIndex, endIndex);
    const paginatedPublicationData = list_verifikator.slice(startIndex, endIndex);

    const totalItems = jenisUsulan === 'penelitian' || jenisUsulan === 'pengabdian' ? list_verifikator.length : list_verifikator.length;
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


    function handlerInput(e) {
        setFilter((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))

    }

    const handlerFilter = (e) => {
        e.preventDefault()
        if (filter.jenis) {
            setJenisUsulan(filter.jenis);
        }
        dataVerifikator(filter)
    }

    const saveValidasi = async () => {
        let data = {
            id: idPengajuan
        }
        await setValidasi(data, filter, modal)
    };


    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const jenis = params.get("jenis") ? params.get("jenis").charAt(0).toLowerCase() + params.get("jenis").slice(1) : "";
        const tahun = params.get("tahun") || "";
        setFilter({ jenis, tahun });

        if (jenis) {
            setJenisUsulan(jenis);
        }

        if (jenis || tahun) {
            dataVerifikator({ jenis, tahun });
        }
    }, [location]);


    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title mb-4">Verifikator.</h2>
                            <div className="row">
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
                                                {jenisUsulan === 'penelitian' || jenisUsulan === 'pengabdian' ? (
                                                    <>
                                                        <table className="table table-hover mg-b-0" id='table-search'>
                                                            <thead>
                                                                <tr>
                                                                    <th>No</th>
                                                                    <th>Pengusul</th>
                                                                    <th>Judul</th>
                                                                    <th>Skor Proposal</th>
                                                                    <th>Skor Monev</th>
                                                                    <th>Skor Semhas</th>
                                                                    <th>Status</th>
                                                                    <th>Aksi</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {paginatedMVerifikasiData.map((list, i) => {
                                                                    return (
                                                                        <tr key={i}>
                                                                            <th>{startIndex + i + 1}</th>
                                                                            <td>{list.pengusul}</td>
                                                                            <td>{list.judul}</td>
                                                                            <td>
                                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                                    skor : {list.skor_proposal.toFixed(2)}
                                                                                </span>
                                                                            </td>
                                                                            <td>
                                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                                    skor : {list.skor_monev.toFixed(2)}
                                                                                </span>
                                                                            </td>
                                                                            <td>
                                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                                    skor : {list.skor_semhas.toFixed(2)}
                                                                                </span>
                                                                            </td>
                                                                            <td>
                                                                                <StatusUsulan status={list.status} />
                                                                            </td>
                                                                            <td>
                                                                                <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                                    <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                                </button>
                                                                                <div className="dropdown-menu">
                                                                                    <Link to={`/verifikasi-usulan-${filter.jenis == "penelitian" ? "1" : "2"}/${list.id}`} target="_blank" className="dropdown-item"><i className="typcn typcn-eye" /> Lihat & Verifikasi</Link>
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
                                                                <option value={5}>5</option>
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
                                                                    <th>No</th>
                                                                    <th>Judul Publikasi</th>
                                                                    <th>Jenis Publikasi</th>
                                                                    <th>Kategori</th>
                                                                    <th>Kegiatan Litabmas</th>
                                                                    <th>Judul Penelitian</th>
                                                                    <th>Status</th>
                                                                    <th>Dana Dosen</th>
                                                                    <th>Dana Admin</th>
                                                                    <th>Aksi</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {paginatedPublicationData.map((list, i) => {
                                                                    return (
                                                                        <tr key={i}>
                                                                            <th>{startIndex + i + 1}</th>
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
                                                                                Rp. {addSeparator(list.dana_dosen)}
                                                                            </td>
                                                                            <td>
                                                                                Rp. {addSeparator(list.dana_admin)}
                                                                            </td>
                                                                            <td>
                                                                                <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                                    <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                                </button>
                                                                                <div className="dropdown-menu">
                                                                                    <Link to={`/verifikasi-usulan-${filter.jenis == "publikasi" ? "3" : null}/${list.id}`} target="_blank" className="dropdown-item"><i className="typcn typcn-eye" /> Lihat & Verifikasi</Link>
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
                                                                <option value={5}>5</option>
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
                                                ) : null}
                                            </div>
                                        }
                                    </>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </Fragment >
        )
    }
}