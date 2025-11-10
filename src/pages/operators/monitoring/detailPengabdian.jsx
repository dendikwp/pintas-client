import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { isDosen, isOperator } from '../../../services/auth/validation';
import { useParams } from 'react-router-dom';
import { addSeparator } from '../../../utils/separator';
import HeaderDosen from '../../dosen/components/header';
import { usePengabdianDosen } from '../../../services/dosen/pengabdian';

export default function DetailPengabdian() {

    const { detailPengabdian, GetListLuaranTambahan, GetListLuaranTambahanAkhir, list_luaran_tambahan, list_luaran_tambahan_akhir, detail_pengabdian, loading } = usePengabdianDosen()
    let { id } = useParams();
    const [selectedCategory, setSelectedCategory] = useState('');
    const [currentItem, setCurrentItem] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [tambahan, setTambahan] = useState([])
    const laporanKemajuan = "laporan kemajuan";
    const laporanAkhir = "laporan akhir";

    useEffect(() => {
        if (id != null) {
            detailPengabdian(id)
        }
    }, [id])


    useEffect(() => {
        if (id != null) {
            GetListLuaranTambahan(id, laporanKemajuan)
        }
    }, [id, laporanKemajuan]);

    useEffect(() => {
        if (id != null) {
            GetListLuaranTambahanAkhir(id, laporanAkhir)
        }
    }, [id, laporanAkhir]);


    const handlerInputTambahan = (e) => {
        const { name, value } = e.target;
        setTambahan({
            ...tambahan,
            [name]: value,
        });
    };

    const handleEditClick = (item) => {
        setSelectedCategory(item.kategori_luaran);
        setCurrentItem(item);
        setTambahan(item);
        setIsEditing(true);
    };

    const handleFileTambahan = (e) => {
        const { name, files } = e.target;
        const fileType = name === 'bukti_buku' ? 'bukuFile' : name === 'bukti_hki' ? 'hkiFile' : null;
        if (fileType === 'bukuFile') {
            setBukuFile(files[0]);
        } else if (fileType === 'hkiFile') {
            setHkiFile(files[0]);
        }
    };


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
                                <h2 className="az-dashboard-title mb-4">Detail Usulan Pengabdian.</h2>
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
                                <h2 className="az-dashboard-title mt-3 mb-4">Identitas Anggota Pengusul.</h2>
                                {isOperator() ? (
                                    <div className="table-responsive">
                                        <table className="table table-hover mg-b-0" id='table-search'>
                                            <thead>
                                                <tr>
                                                    <th width="5%">No</th>
                                                    <th width="15%">NIDN</th>
                                                    <th width="40%">Nama </th>
                                                    <th width="30%">Jurusan</th>
                                                    <th width="20%">Status </th>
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
                                                            <td>{list.jurusan}</td>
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
                                ) : (
                                    <p><i className="bi bi-eye-slash"></i> tidak ditampilkan</p>
                                )}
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
                                        <label><b>Pendanaan</b></label>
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
                                                <th>Rp. {addSeparator(detail_pengabdian.total_anggaran)}</th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Lampiran File.</h2>
                                <div className="col-md-12">
                                    <div className='row'>
                                        {isOperator && (
                                            <a href={detail_pengabdian.proposal} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh proposal'>
                                                <i className="typcn typcn-attachment-outline" /> Proposal
                                            </a>
                                        )}
                                        &nbsp;&nbsp;&nbsp;
                                        {isOperator && (
                                            <a href={detail_pengabdian.pernyataan} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh surat pernyataan kesanggupan'>
                                                <i className="typcn typcn-attachment-outline" /> Pernyataan Kesanggupan
                                            </a>
                                        )}
                                        &nbsp;&nbsp;&nbsp;
                                        {detail_pengabdian.mitra_internasional && isOperator && (
                                            <a href={detail_pengabdian.mitra_internasional} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh surat pernyataan mitra internasional'>
                                                <i className="typcn typcn-attachment-outline" /> Pernyataan Mitra Internasional
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Hasil Penilaian & Komentar.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Proposal Reviewer 1 | Skor ({detail_pengabdian.skor_proposal_reviewer1})</b></label>
                                        <br />
                                        {detail_pengabdian.komentar_proposal_reviewer1 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Monev Reviewer 1 | Skor ({detail_pengabdian.skor_monev_reviewer1})</b></label>
                                        <br />
                                        {detail_pengabdian.komentar_monev_reviewer1 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Semhas Reviewer 1 | Skor ({detail_pengabdian.skor_semhas_reviewer1})</b></label>
                                        <br />
                                        {detail_pengabdian.komentar_semhas_reviewer1 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Proposal Reviewer 2 | Skor ({detail_pengabdian.skor_proposal_reviewer2})</b></label>
                                        <br />
                                        {detail_pengabdian.komentar_proposal_reviewer2 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Monev Reviewer 2 | Skor ({detail_pengabdian.skor_monev_reviewer2})</b></label>
                                        <br />
                                        {detail_pengabdian.komentar_monev_reviewer2 || "Tidak ada komentar"}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Semhas Reviewer 2 | Skor ({detail_pengabdian.skor_semhas_reviewer2})</b></label>
                                        <br />
                                        {detail_pengabdian.komentar_semhas_reviewer2 || "Tidak ada komentar"}
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Laporan Kemajuan.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Ringkasan</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.ringkasan}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Keyword</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.keyword}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Subtansi Laporan</b></label>
                                        <br />
                                        <a href={detail_pengabdian.laporan_kemajuan?.subtansi_laporan} target='_blank' title='unduh Laporan Kemajuan'>
                                            <i className="typcn typcn-cloud-storage" /> Unduh
                                        </a>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Luaran Wajib Kemajuan.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Kategori Luaran</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.kategori_luaran}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Nama Jurnal</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.nama_jurnal}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>ISSN/EISSN</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.issn}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>URL Jurnal</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.url_jurnal}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Judul Artikel</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.judul_artikel}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>DOI</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.doi}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Status Artikel</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.status_artikel}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Status Pengusul</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_kemajuan?.status_pengusul}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Naskah Artikel</b></label>
                                        <br />
                                        <a href={detail_pengabdian.laporan_kemajuan?.naskah_artikel} target='_blank' title='unduh naskah artikel'>
                                            <i className="typcn typcn-cloud-storage" /> Unduh
                                        </a>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Bukti Luaran Untuk Pengabdian</b></label>
                                        <br />
                                        <a href={detail_pengabdian.laporan_kemajuan?.bukti_submit} target='_blank' title='unduh bukti submit'>
                                            <i className="typcn typcn-cloud-storage" /> Unduh
                                        </a>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Luaran Tambahan Kemajuan.</h2>
                                <div className="table-responsive">
                                    <table className="table table-hover mg-b-0" id="table-search">
                                        <thead>
                                            <tr>
                                                <th>No</th>
                                                <th>Kategori Luaran</th>
                                                <th>Tanggal</th>
                                                <th>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {list_luaran_tambahan.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{index + 1}</td>
                                                    <td>{item.kategori_luaran}</td>
                                                    <td>{item.tanggal}</td>
                                                    <td>
                                                        <div className='row'>
                                                            <button
                                                                className="btn btn-indigo btn-with-icon"
                                                                data-toggle="modal"
                                                                data-target=".bd-example-modal-lg"
                                                                type='button'
                                                                onClick={() => handleEditClick(item)}
                                                            >
                                                                Detail
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <br />
                                <hr />

                                <h2 className="az-dashboard-title mt-3 mb-4">Laporan Akhir.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Ringkasan</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.ringkasan}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Keyword</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.keyword}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Subtansi Laporan</b></label>
                                        <br />
                                        <a href={detail_pengabdian.laporan_akhir?.subtansi_laporan} target='_blank' title='unduh Laporan Kemajuan'>
                                            <i className="typcn typcn-cloud-storage" /> Unduh
                                        </a>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Luaran Wajib Akhir.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-4 mb-3">
                                        <label><b>Kategori Luaran</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.kategori_luaran}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Nama Jurnal</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.nama_jurnal}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>ISSN/EISSN</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.issn}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>URL Jurnal</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.url_jurnal}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Judul Artikel</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.judul_artikel}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>DOI</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.doi}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Status Artikel</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.doi}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Status Pengusul</b></label>
                                        <br />
                                        {detail_pengabdian.laporan_akhir?.status_pengusul}
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Naskah Artikel</b></label>
                                        <br />
                                        <a href={detail_pengabdian.laporan_akhir?.naskah_artikel} target='_blank' title='unduh naskah artikel'>
                                            <i className="typcn typcn-cloud-storage" /> Unduh
                                        </a>
                                    </div>
                                    <div className="col-md-4 mb-3">
                                        <label><b>Bukti Luaran Untuk Pengabdian</b></label>
                                        <br />
                                        <a href={detail_pengabdian.laporan_akhir?.bukti_submit} target='_blank' title='unduh bukti submit'>
                                            <i className="typcn typcn-cloud-storage" /> Unduh
                                        </a>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-4">Luaran Tambahan Akhir.</h2>
                                <div className="table-responsive">
                                    <table className="table table-hover mg-b-0" id="table-search">
                                        <thead>
                                            <tr>
                                                <th>No</th>
                                                <th>Kategori Luaran</th>
                                                <th>Tanggal</th>
                                                <th>Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {list_luaran_tambahan_akhir.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{index + 1}</td>
                                                    <td>{item.kategori_luaran}</td>
                                                    <td>{item.tanggal}</td>
                                                    <td>
                                                        <div className='row'>
                                                            <button
                                                                className="btn btn-indigo btn-with-icon"
                                                                data-toggle="modal"
                                                                data-target=".bd-example-modal-lg"
                                                                type='button'
                                                                onClick={() => handleEditClick(item)}
                                                            >
                                                                Detail
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* detail luraran tamabahan */}
                                <div className="modal fade bd-example-modal-lg" id="addLuaranTambahanModal" tabindex="-1" role="dialog" aria-labelledby="myLargeModalLabel" aria-hidden="true">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">
                                            <div className="modal-header">
                                                <h5 className="modal-title" id="exampleModalLabel">Luaran Tambahan</h5>
                                                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                                                    <span aria-hidden="true">&times;</span>
                                                </button>
                                            </div>
                                            <form >
                                                <div className="modal-body">
                                                    {/* form jurnal */}
                                                    {selectedCategory === 'Jurnal' && (
                                                        <div>
                                                            <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="nama_jurnal" onChange={handlerInputTambahan} value={tambahan.nama_jurnal || ''} placeholder='Nama Jurnal' readOnly />                                                    </div>
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="issn_jurnal" onChange={handlerInputTambahan} value={tambahan.issn_jurnal || ''} placeholder='ISSN' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="url_jurnal" onChange={handlerInputTambahan} value={tambahan.url_jurnal || ''} placeholder='URL Jurnal' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="judul_artikel" onChange={handlerInputTambahan} value={tambahan.judul_artikel || ''} placeholder='Judul Artikel' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="doi" onChange={handlerInputTambahan} value={tambahan.doi || ''} placeholder='DOI' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <select className='form-control' name="status_artikel" onChange={handlerInputTambahan} value={tambahan.status_artikel || ''} readOnly>
                                                                        <option hidden>Status Artikel</option>
                                                                        <option value="Draft">Draft</option>
                                                                        <option value="Submit">Submit</option>
                                                                        <option value="Review">Review</option>
                                                                        <option value="Accepted">Accepted</option>
                                                                        <option value="Published">Published</option>
                                                                    </select>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {/* form jurnal */}

                                                    {/* form buku */}
                                                    {selectedCategory === 'Buku' && (
                                                        <div>
                                                            <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="judul_buku" value={tambahan.judul_buku || ''} onChange={handlerInputTambahan} placeholder='Judul' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="penerbit_buku" value={tambahan.penerbit_buku || ''} onChange={handlerInputTambahan} placeholder='Penerbit' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="no_isbn" value={tambahan.no_isbn || ''} onChange={handlerInputTambahan} placeholder='NO. ISBN' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='number' className='form-control' name="tahun_buku" value={tambahan.tahun_buku || ''} onChange={handlerInputTambahan} placeholder='Tahun' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <select className='form-control' name="jenis_buku" value={tambahan.jenis_buku || ''} onChange={handlerInputTambahan} readOnly>
                                                                        <option hidden>Jenis Buku</option>
                                                                        <option value="Monograf">Monograf</option>
                                                                        <option value="Buku Ajar">Buku Ajar</option>
                                                                    </select>
                                                                </div>
                                                                <div className="col-md-6">
                                                                    {!isEditing && (
                                                                        <input type='file' className='form-control' name="bukti_buku" onChange={handleFileTambahan} />
                                                                    )}
                                                                    {isEditing && (
                                                                        <a href={tambahan.bukti_buku} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${tambahan.bukti_buku}`}>
                                                                            <i className="typcn typcn-download" /> unduh bukti buku
                                                                        </a>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {/* form buku */}

                                                    {/* form hki */}
                                                    {selectedCategory === 'HKI' && (
                                                        <div>
                                                            <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="judul_hki" onChange={handlerInputTambahan} value={tambahan.judul_hki || ''} placeholder='Judul ' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="pencipta_satu" onChange={handlerInputTambahan} value={tambahan.pencipta_satu || ''} placeholder='Nama Pencipta 1' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="afiliasi" onChange={handlerInputTambahan} value={tambahan.afiliasi || ''} placeholder='Afiliasi' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="pencipta_dua" onChange={handlerInputTambahan} value={tambahan.pencipta_dua || ''} placeholder='Nama Pencipta 2' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="afilias" onChange={handlerInputTambahan} value={tambahan.afilias || ''} placeholder='Afilias' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    {!isEditing && (
                                                                        <input className="form-control" name="bukti_hki" onChange={handleFileTambahan} type="file" />
                                                                    )}
                                                                    {isEditing && (
                                                                        <a href={tambahan.bukti_hki} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${tambahan.bukti_hki}`}>
                                                                            <i className="typcn typcn-download" /> unduh bukti hki
                                                                        </a>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {/* form hki */}

                                                    {/* form seminar prosidng */}
                                                    {selectedCategory === 'Seminar' && (
                                                        <div>
                                                            <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="judul_seminar" value={tambahan.judul_seminar || ''} onChange={handlerInputTambahan} placeholder='Judul Seminar' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="tempat_seminar" value={tambahan.tempat_seminar || ''} onChange={handlerInputTambahan} placeholder='Tempat Seminar' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <input type='text' className='form-control' name="penyelenggara" value={tambahan.penyelenggara || ''} onChange={handlerInputTambahan} placeholder='Penyelenggara (Link)' readOnly />
                                                                </div>
                                                                <div className="col-md-6">
                                                                    <input type='number' className='form-control' name="tahun_seminar" value={tambahan.tahun_seminar || ''} onChange={handlerInputTambahan} placeholder='Tahun Seminar' readOnly />
                                                                </div>
                                                            </div>
                                                            <div className="row mb-3">
                                                                <div className="col-md-6">
                                                                    <select className='form-control' name="peringkat_seminar" value={tambahan.peringkat_seminar || ''} onChange={handlerInputTambahan} readOnly >
                                                                        <option hidden>Peringkat</option>
                                                                        <option value="Internasional">Internasional</option>
                                                                        <option value="Internasional bereputasi">Internasional bereputasi</option>
                                                                        <option value="Nasional">Nasional</option>
                                                                    </select>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {/* form seminar prosiding */}

                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                                {/* detail luraran tamabahan */}



                            </div>
                        </div>
                    </div>
                }
            </Fragment >
        )
    }
}