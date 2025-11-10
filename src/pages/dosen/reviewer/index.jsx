
import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../components/header'
import { isDosen } from '../../../services/auth/validation'
import { useReviewUsulan } from '../../../services/dosen/reviewer';
import SearchTable from '../../../utils/searchTable';
import { Link, useLocation } from 'react-router-dom';
import PenilaianMonev from './penilaianMonev';
import PenilaianSemhas from './penilaianSemhas';
import ProposalPenelitian from './penilaianPenelitian';
import ProposalPengabdian from './penilaianPengabdian';
import { Authentication } from '../../../utils/authentication';

export default function ReviewUsulan() {
    const location = useLocation();
    const [jenisUsulan, setJenisUsulan] = useState('');
    const { dataReview, postPenelitian, postPengabdian, postMonev, postSemhas, ListQuestion, list_review, list_questions, loading } = useReviewUsulan();
    const [filter, setFilter] = useState({
        jenis: "",
        tahun: "",
    })
    const [modal_data, setModalData] = useState([])
    const [loading_question, setloading_question] = useState(false)
    const [sudah_review, setsudah_review] = useState(0)
    const [belum_review, setbelum_review] = useState(0)

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedReview = list_review.slice(startIndex, endIndex);

    const totalItems = list_review.length;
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

    const handlerFilter = async (e) => {
        // e.preventDefault()
        // await dataReview(filter, Authentication().id)
        e.preventDefault()
        if (filter.jenis) {
            setJenisUsulan(filter.jenis);
        }
        dataReview(filter, Authentication().id)
    }

    const handleGetQuestions = async (jenis, id, status) => {
        setloading_question(true)
        await ListQuestion(jenis)
        setModalData({
            filter: filter,
            id_reviewer: Authentication().id,
            id: id,
            status_reviewer: status
        })
        setloading_question(false)
    }

    useEffect(() => {
        if (!loading) {
            SearchTable()
        }
    }, [loading])

    useEffect(() => {
        const sudahDireview = list_review.filter(item => item.status_akumulasi === true).length;
        const belumDireview = list_review.filter(item => item.status_akumulasi === false).length;
        setsudah_review(sudahDireview)
        setbelum_review(belumDireview)
    }, [list_review])


    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const jenis = params.get("jenis") ? params.get("jenis").charAt(0).toLowerCase() + params.get("jenis").slice(1) : "";
        const tahun = params.get("tahun") || "";
        setFilter({ jenis, tahun });

        if (jenis) {
            setJenisUsulan(jenis);
        }

        if (jenis || tahun) {
            dataReview({ jenis, tahun });
        }
    }, [location]);

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard mb-3">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title mb-4">Review Usulan.</h2>
                            {list_review.length > 0 &&
                                <>
                                    <div className="row">
                                        <div className="col-lg-3 col-md-6 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <p style={{ fontSize: '30px', margin: '0' }}>
                                                        <i className="typcn typcn-watch" /> {belum_review}
                                                    </p>
                                                    <p>Proposal belum direview</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-3 col-md-6 mb-4">
                                            <div className="card card-dashboard-two">
                                                <div className="card-header pb-3">
                                                    <p style={{ fontSize: '30px', margin: '0' }}>
                                                        <i className="typcn typcn-thumbs-ok" /> {sudah_review}
                                                    </p>
                                                    <p>Proposal sudah direview</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <br />
                                </>
                            }
                            <form onSubmit={handlerFilter}>
                                <div className="row mb-4">
                                    <div className="col-lg-2 mb-3">
                                        <label className="mg-b-10">Jenis Usulan</label>
                                        <select name="jenis" className="form-control" onChange={handlerInput} value={filter.jenis} required>
                                            <option label="Jenis Usulan" />
                                            <option value="penelitian">Penelitian</option>
                                            <option value="pengabdian">Pengabdian</option>
                                        </select>
                                    </div>
                                    <div className="col-lg-2">
                                        <label className="mg-b-10">Tahun Usulan</label>
                                        <input type="number" className='form-control' onChange={handlerInput} name='tahun' placeholder='Tahun Usulan' value={filter.tahun} required />
                                    </div>
                                    <div className="col-lg-2 mb-3">
                                        <button className="btn btn-success btn-with-icon" type='submit' style={{ marginTop: '30.7px' }}>
                                            <i className="typcn typcn-zoom" /> Cari Data
                                        </button>
                                    </div>
                                </div>
                            </form>
                            <input
                                className='form-control mb-4'
                                type="text"
                                placeholder="Cari daftar usulan..."
                                id='search-table-input'
                            />
                            {loading ? <div className="loader mt-5 mb-5"></div> :
                                <div className="table-responsive">
                                    <table className="table table-hover mg-b-0" id='table-search'>
                                        <thead>
                                            <tr>
                                                <th>No</th>
                                                <th>Pengusul</th>
                                                <th>Judul</th>
                                                <th>Proposal</th>
                                                <th>Monev</th>
                                                <th>Seminar Hasil</th>
                                                <th>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {paginatedReview.map((list, i) => {
                                                return (
                                                    <tr key={i}>
                                                        <th>{i + 1}</th>
                                                        <td><i className="bi bi-eye-slash"></i> tidak ditampilkan</td>
                                                        <td>{list.judul}</td>
                                                        <td>
                                                            {(list.status_reviewer === "reviewer1" && list.proposal_reviewer1 != 0) ||
                                                                (list.status_reviewer === "reviewer2" && list.proposal_reviewer2 != 0) ?
                                                                <>
                                                                    <span className="badge badge-pill badge-success" style={{ cursor: 'pointer' }}
                                                                    > Selesai
                                                                    </span>
                                                                    <br />
                                                                    <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}
                                                                    > Skor : {(list.status_reviewer === "reviewer1" ? list.proposal_reviewer1 : list.proposal_reviewer2).toFixed(1)}
                                                                    </span>
                                                                </>
                                                                :
                                                                <>
                                                                    {list.status_proposal === true ? (
                                                                        <span className="badge badge-pill badge-secondary" style={{ cursor: 'pointer' }}
                                                                            data-toggle="modal"
                                                                            data-target={filter.jenis === "penelitian" ? "#reviewer-proposal-penelitian" : filter.jenis === "pengabdian" ? "#reviewer-proposal-pengabdian" : ""}
                                                                            onClick={() => handleGetQuestions(filter.jenis, list.id, list.status_reviewer)}
                                                                        > Review
                                                                        </span>
                                                                    ) : (
                                                                        <span className="badge badge-pill badge-warning" style={{ cursor: 'not-allowed' }}>
                                                                            Belum memasuki jadwal
                                                                        </span>
                                                                    )}
                                                                </>
                                                            }
                                                        </td>
                                                        <td>
                                                            {(list.status_reviewer === "reviewer1" && list.monev_reviewer1 !== 0) ? (
                                                                <>
                                                                    <span className="badge badge-pill badge-success" style={{ cursor: 'pointer' }}>
                                                                        Selesai
                                                                    </span>
                                                                    <br />
                                                                    <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                        Skor : {list.monev_reviewer1.toFixed(2)}
                                                                    </span>
                                                                </>
                                                            ) : (list.status_reviewer === "reviewer2" && list.monev_reviewer1 !== 0) ? (
                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                    Skor : {list.monev_reviewer1.toFixed(2)}
                                                                </span>
                                                            ) : (list.status_reviewer !== "reviewer1") ? (
                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }} title="jika tombol  review tidak muncul, maka anda hanya sebagai reviewer kedua">
                                                                    tidak tersedia
                                                                </span>
                                                            ) : (list.status_reviewer === "reviewer1" && list.monev_reviewer1 === 0) ? (
                                                                list.status_monev === true ? (
                                                                    <span className="badge badge-pill badge-secondary" style={{ cursor: 'pointer' }}
                                                                        data-toggle="modal"
                                                                        data-target="#reviewer-monev"
                                                                        onClick={() => handleGetQuestions("semhas", list.id, list.status_reviewer)}
                                                                    >
                                                                        Review
                                                                    </span>
                                                                ) : (
                                                                    <span className="badge badge-pill badge-warning" style={{ cursor: 'not-allowed' }}>
                                                                        Belum memasuki jadwal
                                                                    </span>
                                                                )
                                                            ) : null}
                                                        </td>
                                                        <td>
                                                            {(list.status_reviewer === "reviewer1" && list.semhas_reviewer1 !== 0) ? (
                                                                <>
                                                                    <span className="badge badge-pill badge-success" style={{ cursor: 'pointer' }}>
                                                                        Selesai
                                                                    </span>
                                                                    <br />
                                                                    <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                        Skor : {list.semhas_reviewer1.toFixed(2)}
                                                                    </span>
                                                                </>
                                                            ) : (list.status_reviewer === "reviewer2" && list.semhas_reviewer1 !== 0) ? (
                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }}>
                                                                    Skor : {list.semhas_reviewer1.toFixed(2)}
                                                                </span>
                                                            ) : (list.status_reviewer !== "reviewer1") ? (
                                                                <span className="badge badge-pill badge-info" style={{ cursor: 'pointer' }} title="jika tombol  review tidak muncul, maka anda hanya sebagai reviewer kedua">
                                                                    tidak tersedia
                                                                </span>
                                                            ) : (list.status_reviewer === "reviewer1" && list.semhas_reviewer1 === 0) ? (
                                                                list.status_semhas === true ? (
                                                                    <span className="badge badge-pill badge-secondary" style={{ cursor: 'pointer' }}
                                                                        data-toggle="modal"
                                                                        data-target="#reviewer-semhas"
                                                                        onClick={() => handleGetQuestions("semhas", list.id, list.status_reviewer)}
                                                                    >
                                                                        Review
                                                                    </span>
                                                                ) : (
                                                                    <span className="badge badge-pill badge-warning" style={{ cursor: 'not-allowed' }}>
                                                                        Belum memasuki jadwal
                                                                    </span>
                                                                )
                                                            ) : null}
                                                        </td>
                                                        <td>
                                                            <button data-toggle="dropdown" className="btn btn-indigo btn-sm">
                                                                <i className="icon ion-ios-arrow-down tx-11 mg-l-3" />
                                                            </button>
                                                            <div className="dropdown-menu">
                                                                <Link to={`/detail-review-${filter.jenis == "penelitian" ? "1" : "2"}/` + list.id} target='_blank' className="dropdown-item"><i className="typcn typcn-eye" /> Lihat</Link>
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
                <ProposalPenelitian
                    postPenelitian={postPenelitian}
                    list_questions={list_questions}
                    loading_question={loading_question}
                    modal_data={modal_data}
                />
                <ProposalPengabdian
                    postPengabdian={postPengabdian}
                    list_questions={list_questions}
                    loading_question={loading_question}
                    modal_data={modal_data}
                />
                <PenilaianMonev
                    postMonev={postMonev}
                    list_questions={list_questions}
                    loading_question={loading_question}
                    modal_data={modal_data}
                />
                <PenilaianSemhas
                    postSemhas={postSemhas}
                    list_questions={list_questions}
                    loading_question={loading_question}
                    modal_data={modal_data}
                />
            </Fragment >
        )
    }
}
