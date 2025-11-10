import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../../components/header'
import { Link } from 'react-router-dom'
import { usePelaporanDosen } from '../../../../services/dosen/pelaporan';
import { Authentication } from '../../../../utils/authentication';
import SearchTable from '../../../../utils/searchTable';
import { isDosen } from '../../../../services/auth/validation';
import { addSeparator } from '../../../../utils/separator';

export default function ListPelaporanPenelitian() {

    const { GetListPelaporanPenelitian, deletePelaporanPenelitian,
        list_pelaporan_penelitian,
        loading } = usePelaporanDosen()

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedPelaporan = list_pelaporan_penelitian.slice(startIndex, endIndex);

    const totalItems = list_pelaporan_penelitian.length;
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
        console.log('menghapus', id)
        const formData = new FormData();
        formData.append("id", id);
        deletePelaporanPenelitian(formData)
    }
    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        GetListPelaporanPenelitian(Authentication().nidn)
    }, [])

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title">Pelaporan Penelitian.</h2>
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="row mb-2">
                                        <div className="col-lg-2 mt-3">
                                            <Link to='/pelaporan-penelitian-eksternal' className="btn btn-indigo btn-with-icon">
                                                <i className="typcn typcn-plus" /> Tambah
                                            </Link>
                                        </div>
                                    </div>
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
                                                        <th>Role</th>
                                                        <th>Anggota</th>
                                                        <th>Judul Penelitian</th>
                                                        <th>Pendanaan</th>
                                                        <th>Tahun</th>
                                                        <th>Luaran</th>
                                                        <th>Aksi</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {paginatedPelaporan.map((list, i) => {
                                                        return (
                                                            <tr key={i}>
                                                                <td>{startIndex + i + 1}</td>
                                                                <td>{list.keterangan}</td>
                                                                <td>
                                                                    {list.anggota.map((item, index) => (
                                                                        <div key={index}>
                                                                            {item.nidn ? <p><b>NIDN : {item.nidn}</b> <br /> {item.nama_dosen}</p> : <p><b>Non Dosen:</b> <br />{item.nama}</p>}
                                                                        </div>
                                                                    ))}
                                                                </td>
                                                                <td>{list.judul_penelitian}</td>
                                                                <td>{addSeparator(list.dana_disetujui)}</td>
                                                                <td>{list.tahun_usulan}</td>
                                                                <td>{list.luaran}</td>
                                                                <td>
                                                                    {list.keterangan !== "Anggota" && (
                                                                        <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                            <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                        </button>
                                                                    )}
                                                                    {list.keterangan !== "Anggota" && (
                                                                        <div className="dropdown-menu">
                                                                            <Link target='_blank' to={`/pelaporan-penelitian-eksternal/${list.id}`} className="dropdown-item">
                                                                                <i className="typcn typcn-eye" /> Lihat
                                                                            </Link>
                                                                            <button onClick={() => handleDelete(list.id)} className="dropdown-item">
                                                                                <i className="typcn typcn-trash" /> Hapus
                                                                            </button>
                                                                        </div>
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
                                        </div>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Fragment>
        )
    }
}
