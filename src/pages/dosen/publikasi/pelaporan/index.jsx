import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../../components/header'
import { Link } from 'react-router-dom'
import { usePelaporanDosen } from '../../../../services/dosen/pelaporan';
import { Authentication } from '../../../../utils/authentication';
import SearchTable from '../../../../utils/searchTable';
import { isDosen } from '../../../../services/auth/validation';
import { addSeparator } from '../../../../utils/separator';

export default function ListPelaporanPublikasi() {

    const { GetListPelaporanPublikasi, deletePelaporanPublikasi, list_pelaporan_publikasi, loading } = usePelaporanDosen()
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedPelaporan = list_pelaporan_publikasi.slice(startIndex, endIndex);

    const totalItems = list_pelaporan_publikasi.length;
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
        deletePelaporanPublikasi(formData)
    }
    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        GetListPelaporanPublikasi(Authentication().nidn)
    }, [])

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title">Pelaporan Publikasi.</h2>
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="row mb-2">
                                        <div className="col-lg-2 mt-3">
                                            <Link to='/pelaporan-publikasi-add' className="btn btn-indigo btn-with-icon">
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
                                                        <th>Anggota</th>
                                                        <th>Kategori Publikasi</th>
                                                        <th>Jenis Pelaporan</th>
                                                        <th>Peran</th>
                                                        <th>Aksi</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {paginatedPelaporan.map((list, i) => {
                                                        return (
                                                            <tr key={i}>
                                                                <td>{startIndex + i + 1}</td>
                                                                <td>
                                                                    {list.anggota.map((item, index) => (
                                                                        <div key={index}>
                                                                            {item.nidn ? <p><b>Dosen</b> : <br /> {item.nama_dosen}</p> : <p><b>Non Dosen:</b> <br />{item.nama}</p>}
                                                                        </div>
                                                                    ))}
                                                                </td>
                                                                <td>{list.kategori_publikasi}</td>
                                                                <td>{list.jenis_pelaporan}</td>
                                                                <td>{list.peran}</td>
                                                                <td>
                                                                    <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                        <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                    </button>
                                                                    <div className="dropdown-menu">
                                                                        <Link target='_blank' to={`/pelaporan-publikasi-add/${list.id}`} className="dropdown-item">
                                                                            <i className="typcn typcn-eye" /> Lihat
                                                                        </Link>
                                                                        <button onClick={() => handleDelete(list.id)} className="dropdown-item">
                                                                            <i className="typcn typcn-trash" /> Hapus
                                                                        </button>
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
