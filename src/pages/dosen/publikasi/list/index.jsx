import React, { Fragment, useEffect, useRef, useState } from 'react'
import { isDosen } from '../../../../services/auth/validation';
import HeaderDosen from '../../components/header';
import { Authentication } from '../../../../utils/authentication';
import { addSeparator } from '../../../../utils/separator';
import { Link } from 'react-router-dom';
import { usePublikasiDosen } from '../../../../services/dosen/publikasi';
import StatusPublikasi from '../../../../utils/statusPublikasi';
import SearchTable from '../../../../utils/searchTable';

export default function ListPublikasi() {

    const { GetListPublikasiInternal, GetListPublikasiEksternal, listPublikasiInternal, listPublikasiEksternal, loading } = usePublikasiDosen()
    const [activeTab, setActiveTab] = useState('internal');
    const [searchTerm, setSearchTerm] = useState('');

    // pagination internal    
    const [currentPageInternal, setCurrentPageInternal] = useState(1);
    const [itemsPerPageInternal, setItemsPerPageInternal] = useState(10);
    const startIndexInternal = (currentPageInternal - 1) * itemsPerPageInternal;
    const endIndexInternal = startIndexInternal + itemsPerPageInternal;
    const paginatedPenelitianInternal = listPublikasiInternal.slice(startIndexInternal, endIndexInternal);

    const totalItemsInternal = listPublikasiInternal.length;
    const totalPagesInternal = Math.ceil(totalItemsInternal / itemsPerPageInternal);

    const handlePageChangeInternal = (newPageInternal) => {
        if (newPageInternal >= 1 && newPageInternal <= totalPagesInternal) {
            setCurrentPageInternal(newPageInternal);
        }
    };

    const handleItemsPerPageChangeInternal = (e) => {
        setItemsPerPageInternal(Number(e.target.value));
        setCurrentPageInternal(1);
    }
    // pagination internal   


    // pagination eksternal    
    const [currentPageEksternal, setCurrentPageEksternal] = useState(1);
    const [itemsPerPageEksternal, setItemsPerPageEksternal] = useState(10);
    const startIndexEksternal = (currentPageEksternal - 1) * itemsPerPageEksternal;
    const endIndexEksternal = startIndexEksternal + itemsPerPageEksternal;
    const paginatedPenelitianEksternal = listPublikasiEksternal.slice(startIndexEksternal, endIndexEksternal);

    const totalItemsEksternal = listPublikasiEksternal.length;
    const totalPagesEksternal = Math.ceil(totalItemsEksternal / itemsPerPageEksternal);

    const handlePageChangeEksternal = (newPageEksternal) => {
        if (newPageEksternal >= 1 && newPageEksternal <= totalPagesEksternal) {
            setCurrentPageEksternal(newPageEksternal);
        }
    };

    const handleItemsPerPageChangeEksternal = (e) => {
        setItemsPerPageEksternal(Number(e.target.value));
        setCurrentPageEksternal(1);
    }
    // pagination eksternal 

    const handleSearch = (e) => {
        setSearchTerm(e.target.value.toLowerCase());
    };

    const filteredPenelitianInternal = paginatedPenelitianInternal.filter(list =>
        list.judul_publikasi.toLowerCase().includes(searchTerm) ||
        list.kategori_publikasi.toLowerCase().includes(searchTerm) ||
        list.kegiatan_litabmas.toLowerCase().includes(searchTerm)
    );

    const filteredPenelitianEksternal = paginatedPenelitianEksternal.filter(list =>
        list.judul_publikasi.toLowerCase().includes(searchTerm) ||
        list.kategori_publikasi.toLowerCase().includes(searchTerm) ||
        list.kegiatan_litabmas.toLowerCase().includes(searchTerm)
    );


    useEffect(() => {
        GetListPublikasiInternal(Authentication().nidn)
        GetListPublikasiEksternal(Authentication().nidn)
    }, [])

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title">Publikasi.</h2>
                            <div className="tab-navigation d-flex justify-content-center">
                                <button
                                    className={`btn btn-outline-info ${activeTab === 'internal' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('internal')}
                                >
                                    Internal
                                </button>
                                <button
                                    className={`btn btn-outline-primary ${activeTab === 'eksternal' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('eksternal')}
                                >
                                    Eksternal
                                </button>
                            </div>

                            {activeTab === 'internal' && (
                                <div className="row">
                                    <div className="col-lg-12 mt-4">
                                        <input
                                            className='form-control mb-4'
                                            type="text"
                                            placeholder="Pencarian..."
                                            value={searchTerm}
                                            onChange={handleSearch}
                                        />
                                        {loading ? <div className="loader mt-5 mb-5"></div> :
                                            <div className="table-responsive">
                                                <table className="table table-hover mg-b-0" >
                                                    <thead>
                                                        <tr>
                                                            <th>No</th>
                                                            <th>Judul Publikasi</th>
                                                            <th>Kategori</th>
                                                            <th>Kegiatan Litabmas</th>
                                                            <th>Judul Penelitian</th>
                                                            <th>Status</th>
                                                            <th>Sumber Dana</th>
                                                            <th>Aksi</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredPenelitianInternal.map((list, i) => {
                                                            return (
                                                                <tr key={i}>
                                                                    <th>{startIndexInternal + i + 1}</th>
                                                                    <td>{list.judul_publikasi}</td>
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
                                                                        <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                            <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                        </button>
                                                                        <div className="dropdown-menu">
                                                                            <Link target='_blank' to={`/detail-publikasi/${list.id}`} className="dropdown-item">
                                                                                <i className="typcn typcn-eye" /> Lihat
                                                                            </Link>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            )
                                                        })}
                                                    </tbody>
                                                </table>
                                                <div className="form-inline float-left mt-2">
                                                    <span className="mr-2">Total Data: {totalItemsInternal}</span>
                                                    <select value={itemsPerPageInternal} onChange={handleItemsPerPageChangeInternal} className="form-control">
                                                        <option value={5}>5</option>
                                                        <option value={10}>10</option>
                                                        <option value={25}>25</option>
                                                        <option value={50}>50</option>
                                                    </select>
                                                    &nbsp;
                                                    <button className="btn btn-indigo" onClick={() => handlePageChangeInternal(currentPageInternal - 1)} disabled={currentPageInternal === 1}>
                                                        Previous
                                                    </button>
                                                    <span className="mx-2">Page {currentPageInternal} of {totalPagesInternal}</span>
                                                    <button className="btn btn-indigo" onClick={() => handlePageChangeInternal(currentPageInternal + 1)} disabled={currentPageInternal === totalPagesInternal}>
                                                        Next
                                                    </button>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                            )}

                            {activeTab === 'eksternal' && (
                                <div className="row">
                                    <div className="col-lg-12 mt-4">
                                        <input
                                            className='form-control mb-4'
                                            type="text"
                                            placeholder="Pencarian..."
                                            value={searchTerm}
                                            onChange={handleSearch}
                                        />
                                        {loading ? <div className="loader mt-5 mb-5"></div> :
                                            <div className="table-responsive">
                                                <table className="table table-hover mg-b-0" >
                                                    <thead>
                                                        <tr>
                                                            <th>No</th>
                                                            <th>Judul Publikasi</th>
                                                            <th>Kategori</th>
                                                            <th>Kegiatan Litabmas</th>
                                                            <th>Judul Penelitian</th>
                                                            <th>Status</th>
                                                            <th>Sumber Dana</th>
                                                            <th>Aksi</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredPenelitianEksternal.map((list, i) => {
                                                            return (
                                                                <tr key={i}>
                                                                    <th>{startIndexEksternal + i + 1}</th>
                                                                    <td>{list.judul_publikasi}</td>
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
                                                                        <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                            <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                                        </button>
                                                                        <div className="dropdown-menu">
                                                                            <Link target='_blank' to={`/detail-publikasi/${list.id}`} className="dropdown-item">
                                                                                <i className="typcn typcn-eye" /> Lihat
                                                                            </Link>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            )
                                                        })}
                                                    </tbody>
                                                </table>
                                                <div className="form-inline float-left mt-2">
                                                    <span className="mr-2">Total Data: {totalItemsEksternal}</span>
                                                    <select value={itemsPerPageEksternal} onChange={handleItemsPerPageChangeEksternal} className="form-control">
                                                        <option value={5}>5</option>
                                                        <option value={10}>10</option>
                                                        <option value={25}>25</option>
                                                        <option value={50}>50</option>
                                                    </select>
                                                    &nbsp;
                                                    <button className="btn btn-indigo" onClick={() => handlePageChangeEksternal(currentPageEksternal - 1)} disabled={currentPageEksternal === 1}>
                                                        Previous
                                                    </button>
                                                    <span className="mx-2">Page {currentPageEksternal} of {totalPagesEksternal}</span>
                                                    <button className="btn btn-indigo" onClick={() => handlePageChangeEksternal(currentPageEksternal + 1)} disabled={currentPageEksternal === totalPagesEksternal}>
                                                        Next
                                                    </button>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Fragment >
        )
    }
}