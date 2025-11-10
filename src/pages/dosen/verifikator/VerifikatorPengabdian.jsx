import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { isDosen, isOperator } from '../../../services/auth/validation';
import { useParams } from 'react-router-dom';
import { addSeparator, removeSeparator } from '../../../utils/separator';
import HeaderDosen from '../../dosen/components/header';
import { usePengabdianDosen } from '../../../services/dosen/pengabdian';
import { useVerifikator } from '../../../services/dosen/verifikator';

export default function VerifikatorPengabdian() {

    const { detailPengabdian, detail_pengabdian, loading } = usePengabdianDosen()
    const { setValidasi, setTolak } = useVerifikator()
    let { id } = useParams()
    const [loadingset, setloadingset] = useState(false)
    const [totalAnggaran, setTotalAnggaran] = useState(0)

    const accProposal = async (type) => {
        if (type == "setujui") {
            let data = {
                total_anggaran: removeSeparator(totalAnggaran)
            }
            setloadingset(true)
            await setValidasi("pengabdian", id, data)
            setloadingset(false)
            detailPengabdian(id)
        } else if (type == "tolak") {
            let data = {
                total_anggaran: removeSeparator(totalAnggaran)
            }
            setloadingset(true)
            await setTolak("pengabdian", id, data)
            setloadingset(false)
            detailPengabdian(id)
        }
    }

    useEffect(() => {
        if (id != null) {
            detailPengabdian(id)
        }
    }, [id])

    useEffect(() => {
        if (detail_pengabdian.total_anggaran) {
            setTotalAnggaran(detail_pengabdian.total_anggaran)
        }
    }, [detail_pengabdian])

    if (isOperator() || isDosen()) {
        const list_pengusul = detail_pengabdian.pengusul ?? []
        const list_mahasiswa = detail_pengabdian.mahasiswa ?? []
        const list_anggaran = detail_pengabdian.anggaran ?? []
        const luaran_tambahan = detail_pengabdian.luaran_tambahan ? JSON.parse(detail_pengabdian.luaran_tambahan) : []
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
                                        {detail_pengabdian.judul}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Rumpun Ilmu</b></label>
                                        <br />
                                        {detail_pengabdian.bidang_keilmuan?.rumpun}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Pohon Ilmu</b></label>
                                        <br />
                                        {detail_pengabdian.bidang_keilmuan?.pohon}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Cabang Ilmu</b></label>
                                        <br />
                                        {detail_pengabdian.bidang_keilmuan?.cabang}
                                    </div>
                                    <div className="col-md-3 mb-3">
                                        <label><b>Bidang Fokus Pengabdian</b></label>
                                        <br />
                                        {detail_pengabdian.bidang_fokus}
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
                                        {detail_pengabdian.nama_mitra}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Alamat Mitra</b></label>
                                        <br />
                                        {detail_pengabdian.alamat_mitra}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Pedanaan</b></label>
                                        <br />
                                        {detail_pengabdian.pendanaan}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-3">Luaran dan Target Pencapaian.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Tahun</b></label>
                                        <br />
                                        {detail_pengabdian.tahun_luaran}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Rencana Hasil Perancangan</b></label>
                                        <br />
                                        {detail_pengabdian.rencana_hasil_pelaksanaan}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Luaran Wajib</b></label>
                                        <br />
                                        {detail_pengabdian.luaran_wajib}
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label><b>Luaran Tambahan</b></label>
                                        <br />
                                        {
                                            luaran_tambahan.map((list, i) => {
                                                return (
                                                    <li key={i}>{list}</li>
                                                )
                                            })
                                        }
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
                                        <a href={detail_pengabdian.proposal} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh proposal'>
                                            <i className="typcn typcn-attachment-outline" /> Proposal
                                        </a>
                                        &nbsp;&nbsp;&nbsp;
                                        <a href={detail_pengabdian.pernyataan} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh surat pernyataan kesanggupan'>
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
                                                <th width="300px">Total</th>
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
                                                        <>Rp. {addSeparator(detail_pengabdian.total_anggaran)}</>
                                                    }
                                                </th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                                {detail_pengabdian.status_pengabdian === "UB" &&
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
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                }
            </Fragment >
        )
    }
}