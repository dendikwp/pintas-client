import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { isDosen, isOperator } from '../../../services/auth/validation';
import { usePenelitianDosen } from '../../../services/dosen/penelitian';
import { useParams } from 'react-router-dom';
import { addSeparator, removeSeparator } from '../../../utils/separator';
import HeaderDosen from '../../dosen/components/header';
import { useVerifikator } from '../../../services/dosen/verifikator';

export default function VerifikatorPenelitian() {

    const { detailPenelitian, detail_penelitian, loading } = usePenelitianDosen()
    const { setValidasi, setTolak } = useVerifikator()
    const [loadingset, setloadingset] = useState(false)

    let { id } = useParams();
    const [totalAnggaran, setTotalAnggaran] = useState(0)

    const accProposal = async (type) => {
        if (type == "setujui") {
            let data = {
                total_anggaran: removeSeparator(totalAnggaran)
            }
            setloadingset(true)
            await setValidasi("penelitian", id, data)
            await detailPenelitian(id)
            setloadingset(false)
        } else if (type == "tolak") {
            let data = {
                total_anggaran: removeSeparator(totalAnggaran)
            }
            setloadingset(true)
            await setTolak("penelitian", id, data)
            await detailPenelitian(id)
            setloadingset(false)
        }
    }

    useEffect(() => {
        if (id != null) {
            detailPenelitian(id)
        }
    }, [id])

    useEffect(() => {
        if (detail_penelitian.total_anggaran) {
            setTotalAnggaran(detail_penelitian.total_anggaran)
        }
    }, [detail_penelitian])


    if (isDosen()) {
        const list_pengusul = detail_penelitian.pengusul ?? []
        const list_mahasiswa = detail_penelitian.mahasiswa ?? []
        const list_anggaran = detail_penelitian.anggaran ?? []
        return (
            <Fragment>
                {isOperator() ?
                    <HeaderOp /> : isDosen() ? <HeaderDosen /> : null}
                {loading ? <div className="loader mt-5 mb-5"></div> :
                    <div className="az-content az-content-dashboard">
                        <div className="container">
                            <div className="az-content-body">
                                <h2 className="az-dashboard-title mb-4">Detail Usulan Penelitian.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-12 mb-3">
                                        <label><b>Judul</b></label>
                                        <br />
                                        {detail_penelitian.judul}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Rumpun Ilmu</b></label>
                                        <br />
                                        {detail_penelitian.bidang_keilmuan?.rumpun}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Pohon Ilmu</b></label>
                                        <br />
                                        {detail_penelitian.bidang_keilmuan?.pohon}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Cabang Ilmu</b></label>
                                        <br />
                                        {detail_penelitian.bidang_keilmuan?.cabang}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Bidang Fokus Penelitian</b></label>
                                        <br />
                                        {detail_penelitian.bidang_fokus}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Identitas Pengusul.</h2>
                                <div className="table-responsive">
                                    <table className="table table-hover mg-b-0" id='table-search'>
                                        <thead>
                                            <tr>
                                                <th width="5%">No</th>
                                                <th width="15%">NIDN</th>
                                                <th width="40%">Nama Pengusul</th>
                                                <th width="20%">Status Pengusul</th>
                                                <th width="20%">Afiliasi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {list_pengusul.map((list, i) => {
                                                return (
                                                    <tr key={i}>
                                                        <td>{i + 1}</td>
                                                        <td>{list.nidn}</td>
                                                        <td>{list.nama_dosen}</td>
                                                        <td>{list.status_pengusul}</td>
                                                        <td>{list.afiliasi}</td>
                                                    </tr>
                                                )
                                            })}
                                        </tbody>
                                    </table>
                                    <br />
                                    <table className="table table-hover mg-b-0" id='table-search'>
                                        <thead>
                                            <tr>
                                                <th width="5%">No</th>
                                                <th width="15%">NIM</th>
                                                <th width="80%">Nama Mahasiswa</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {list_mahasiswa.map((list, i) => {
                                                return (
                                                    <tr key={i}>
                                                        <td>{i + 1}</td>
                                                        <td>{list.nim}</td>
                                                        <td>{list.nama_mahasiswa}</td>
                                                    </tr>
                                                )
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                                <h2 className="az-dashboard-title mt-4 mb-4">Identitas Mitra Pengabdian.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Nama Mitra</b></label>
                                        <br />
                                        {detail_penelitian.nama_mitra}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Alamat Mitra</b></label>
                                        <br />
                                        {detail_penelitian.alamat_mitra}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Pedanaan</b></label>
                                        <br />
                                        {detail_penelitian.pendanaan}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-3">Luaran dan Target Pencapaian.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Tahun</b></label>
                                        <br />
                                        {detail_penelitian.tahun_luaran}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Kategori Luaran</b></label>
                                        <br />
                                        {detail_penelitian.kategori_luaran}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Target Status Luaran</b></label>
                                        <br />
                                        {detail_penelitian.status_luaran}
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label><b>Target Jurnal</b></label>
                                        <br />
                                        {detail_penelitian.target_jurnal}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Hasil Penilaian & Komentar.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Proposal Reviewer 1 | Skor ({detail_penelitian.skor_proposal_reviewer1})</b></label>
                                        <br />
                                        {detail_penelitian.komentar_proposal_reviewer1 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Monev Reviewer 1 | Skor ({detail_penelitian.skor_monev_reviewer1})</b></label>
                                        <br />
                                        {detail_penelitian.komentar_monev_reviewer1 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Semhas Reviewer 1 | Skor ({detail_penelitian.skor_semhas_reviewer1})</b></label>
                                        <br />
                                        {detail_penelitian.komentar_semhas_reviewer1 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Proposal Reviewer 2 | Skor ({detail_penelitian.skor_proposal_reviewer2})</b></label>
                                        <br />
                                        {detail_penelitian.komentar_proposal_reviewer2 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Monev Reviewer 2 | Skor ({detail_penelitian.skor_monev_reviewer2})</b></label>
                                        <br />
                                        {detail_penelitian.komentar_proposal_reviewer2 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Semhas Reviewer 2 | Skor ({detail_penelitian.skor_semhas_reviewer2})</b></label>
                                        <br />
                                        {detail_penelitian.komentar_proposal_reviewer2 || "Tidak ada komentar"}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Lampiran File.</h2>
                                <div className="col-md-12">
                                    <div className='row'>
                                        <a href={detail_penelitian.proposal} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh proposal'>
                                            <i className="typcn typcn-attachment-outline" /> Proposal
                                        </a>
                                        &nbsp;&nbsp;&nbsp;
                                        <a href={detail_penelitian.pernyataan} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh surat pernyataan kesanggupan'>
                                            <i className="typcn typcn-attachment-outline" /> Pernyataan Kesanggupan
                                        </a>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Anggaran.</h2>
                                <div className="table-responsive">
                                    <table className="table table-hover mg-b-0" id='table-search'>
                                        <thead>
                                            <tr>
                                                <th>No</th>
                                                <th>Komponen</th>
                                                <th>Item</th>
                                                <th>Satuan</th>
                                                <th>Volume</th>
                                                <th>Harga Satuan</th>
                                                <th>Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {list_anggaran.map((list, i) => {
                                                return (
                                                    <tr key={i}>
                                                        <td>{i + 1}</td>
                                                        <td>{list.komponen}</td>
                                                        <td>{list.item}</td>
                                                        <td>{list.satuan}</td>
                                                        <td>{list.volume}</td>
                                                        <td>Rp. {addSeparator(list.harga_satuan)}</td>
                                                        <td>Rp. {addSeparator(list.total)}</td>
                                                    </tr>
                                                )
                                            })}
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <th colSpan={5}></th>
                                                <th>Sub Total</th>
                                                <th>
                                                    {detail_penelitian.status_penelitian === "UB" || detail_penelitian.status_penelitian === "T" ?
                                                        <input
                                                            className='form-control'
                                                            type="text"
                                                            value={addSeparator(totalAnggaran)}
                                                            onChange={(event) => setTotalAnggaran(event.target.value)}
                                                        />
                                                        :
                                                        <>Rp. {addSeparator(detail_penelitian.total_anggaran)}</>
                                                    }
                                                </th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                    {detail_penelitian.status_penelitian === "UB" ?
                                        <>
                                            <br />
                                            <div className="col-md-12">
                                                <div className="row">
                                                    <button className="btn btn-danger btn-with-icon mb-4 mr-2" onClick={() => accProposal("tolak")} disabled={loadingset}>
                                                        <i className="typcn typcn-input-checked" /> {loadingset ? "Loading..." : "Tolak Proposal"}
                                                    </button>
                                                    <button className="btn btn-success btn-with-icon mb-4" onClick={() => accProposal("setujui")} disabled={loadingset}>
                                                        <i className="typcn typcn-input-checked" /> {loadingset ? "Loading..." : "Setujui Proposal"}
                                                    </button>
                                                </div>
                                            </div>
                                        </> : detail_penelitian.status_penelitian === "T" ?
                                            <>
                                                <br />
                                                <div className="col-md-12">
                                                    <div className="row">
                                                        <button className="btn btn-success btn-with-icon mb-4" onClick={() => accProposal("setujui")} disabled={loadingset}>
                                                            <i className="typcn typcn-input-checked" /> {loadingset ? "Loading..." : "Setujui Proposal"}
                                                        </button>
                                                    </div>
                                                </div>
                                            </> : detail_penelitian.status_penelitian === "S" ?
                                                <>
                                                    <br />
                                                    <div className="col-md-12">
                                                        <div className="row">
                                                            <button className="btn btn-danger btn-with-icon mb-4 mr-2" onClick={() => accProposal("tolak")} disabled={loadingset}>
                                                                <i className="typcn typcn-input-checked" /> {loadingset ? "Loading..." : "Tolak Proposal"}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </> : null
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                }
            </Fragment >
        )
    }
}