import React, { Fragment, useEffect, useState } from 'react'
import { isDosen } from '../../../../services/auth/validation';
import HeaderDosen from '../../components/header'
import { Authentication } from '../../../../utils/authentication';
import { usePenelitianDosen } from '../../../../services/dosen/penelitian';
import { useValidationPengajuan } from '../../../../services/validation';
import { useParams } from 'react-router-dom';

export default function PenelitianLaporanAkhir() {
    let { id } = useParams();
    const nidn = Authentication().nidn;
    const jenisLaporan = "laporan akhir";
    const { detailLaporanKemajuanAkhir, GetListLuaranTambahan, addLaporanAkhir, addLuaranTambahan, deleteLuaranTambahan, list_laporan, list_luaran_tambahan, loading } = usePenelitianDosen()
    const [form, setForm] = useState([])
    const [tambahan, setTambahan] = useState([])
    const [substansiFile, setFileSubstansi] = useState(null);
    const [naskahFile, setNaskahFile] = useState(null);
    const [buktiFile, setBuktiFile] = useState(null);
    const [bukuFile, setBukuFile] = useState(null);
    const [hkiFile, setHkiFile] = useState(null);
    const [patenFile, setPatenFile] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [currentItem, setCurrentItem] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [validasiPengajuan, setvalidasiPengajuan] = useState({ status: false, message: "" })


    useEffect(() => {
        if (id != null) {
            detailLaporanKemajuanAkhir(id).then(res => {
                setForm({
                    ...res.data,
                });
            });
        }
        GetListLuaranTambahan(id, jenisLaporan)
    }, [id]);

    useEffect(() => {
        if (list_laporan) {
            setForm(list_laporan.laporan_akhir || []);
        }
    }, [list_laporan]);

    useEffect(() => {
        async function getValidation() {
            const res = await useValidationPengajuan(Authentication().nidn, "penelitian")
            setvalidasiPengajuan(res)
        }
        getValidation()
    }, [])

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };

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

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const fileType = name === 'substansi_laporan' ? 'substansiFile' : name === 'naskah_artikel' ? 'naskahFile' : name === 'bukti_submit' ? 'buktiFile' : null;

        const selectedFile = files[0];
        const fileSize = selectedFile.size / 1024 / 1024;
        const fileTypePdf = selectedFile.type === 'application/pdf';

        if (fileSize > 2) {
            swal({
                title: "Gagal Upload",
                text: "Ukuran file maksimal 2MB",
                icon: "error",
                timer: 3000,
                buttons: false,
            });
            return;
        }

        if (!fileTypePdf) {
            swal({
                title: "Gagal Upload",
                text: "File harus berekstensi .pdf",
                icon: "error",
                timer: 3000,
                buttons: false,
            });
            return;
        }

        if (fileType === 'substansiFile') {
            setFileSubstansi(files[0]);
        } else if (fileType === 'naskahFile') {
            setNaskahFile(files[0]);
        } else if (fileType === 'buktiFile') {
            setBuktiFile(files[0]);
        }
    };

    const handleFileTambahan = (e) => {
        const { name, files } = e.target;
        const fileType = name === 'bukti_buku' ? 'bukuFile' : name === 'bukti_hki' ? 'hkiFile' : name === 'bukti_paten' ? 'patenFile' : null;

        const selectedFile = files[0];
        const fileSize = selectedFile.size / 1024 / 1024;
        const fileTypePdf = selectedFile.type === 'application/pdf';

        if (fileSize > 2) {
            swal({
                title: "Gagal Upload",
                text: "Ukuran file maksimal 2MB",
                icon: "error",
                timer: 3000,
                buttons: false,
            });
            return;
        }

        if (!fileTypePdf) {
            swal({
                title: "Gagal Upload",
                text: "File harus berekstensi .pdf",
                icon: "error",
                timer: 3000,
                buttons: false,
            });
            return;
        }

        if (fileType === 'bukuFile') {
            setBukuFile(files[0]);
        } else if (fileType === 'hkiFile') {
            setHkiFile(files[0]);
        } else if (fileType === 'patenFile') {
            setPatenFile(files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const fetchFileFromURL = async (url, fileName) => {
                const response = await fetch(url);
                const blob = await response.blob();
                return new File([blob], fileName, { type: "application/pdf" });
            };

            let form_data = {
                ...form,
                idPenelitian: id,
                nidn: Authentication().nidn,
                laporan: 'Penelitian',
                jenis_laporan: jenisLaporan,
                substansi_laporan: substansiFile,
                naskah_artikel: naskahFile,
                bukti_submit: buktiFile
            }
            const formData = new FormData();

            if (id) {
                const dataSubtansiLaporan = await fetchFileFromURL(form.substansi_laporan, "substansi_laporan.pdf");
                formData.append("substansi_laporan", dataSubtansiLaporan);
            } else if (substansiFile) {
                formData.append("substansi_laporan", substansiFile);
            }

            if (id) {
                const dataArtikelFile = await fetchFileFromURL(form.naskah_artikel, "naskah_artikel.pdf");
                formData.append("naskah_artikel", dataArtikelFile);
            } else if (artikelFile) {
                formData.append("naskah_artikel", artikelFile);
            }

            if (id) {
                const dataSubmitFile = await fetchFileFromURL(form.bukti_submit, "bukti_submit.pdf");
                formData.append("bukti_submit", dataSubmitFile);
            } else if (submitFile) {
                formData.append("bukti_submit", submitFile);
            }

            for (const key in form_data) {
                formData.append(key, form_data[key]);
            }
            if (substansiFile || naskahFile || buktiFile) {
                await addLaporanAkhir(formData, id)
            } else {
                if (substansiFile || naskahFile || buktiFile) {
                    swal({
                        title: "Gagal mengirim data",
                        text: "File belum sesuai",
                        icon: "error",
                        timer: 3000,
                        buttons: false,
                    });
                    return;
                }
                await addLaporanAkhir(formData, id)
            }
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };

    const handleSubmitTambahan = async (e) => {
        e.preventDefault();
        try {
            let form_data_tambahan = {
                ...tambahan,
                idPenelitian: id,
                nidn: Authentication().nidn,
                kategori_luaran: selectedCategory,
                laporan: 'Penelitian',
                jenis_laporan: jenisLaporan,
                ...(selectedCategory === 'Buku' && { bukti_buku: bukuFile }),
                ...(selectedCategory === 'HKI' && { bukti_hki: hkiFile }),
                ...(selectedCategory === 'Paten' && { bukti_paten: patenFile }),
            }
            const formData = new FormData();
            for (const key in form_data_tambahan) {
                formData.append(key, form_data_tambahan[key]);
            }
            if (bukuFile || hkiFile || patenFile) {
                await addLuaranTambahan(formData)
            } else {
                if (bukuFile || hkiFile || patenFile) {
                    swal({
                        title: "Gagal mengirim data",
                        text: "File belum sesuai",
                        icon: "error",
                        timer: 3000,
                        buttons: false,
                    });
                    return;
                }
                await addLuaranTambahan(formData)
            }
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };

    const deleteTambahan = (idLuaran) => {
        const id_Luaran = idLuaran
        deleteLuaranTambahan(id_Luaran);
    }


    const handleCategoryChange = (e) => {
        setSelectedCategory(e.target.value);
    };

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                {/* {validasiPengajuan.status ? */}
                <div className="az-content az-content-dashboard">
                    <div className="container">

                        {/* laporan akhir & luaran wajib */}
                        <form onSubmit={handleSubmit}>
                            <div className="az-content-body">
                                <h2 className="az-dashboard-title mb-3">*Laporan Akhir Penelitian.</h2>
                                <div className="card bg-info text-white mb-3">
                                    <div className="card-body">
                                        <p align="right">
                                            {form.bukti_submit && form.naskah_artikel && form.substansi_laporan ? (
                                                <span className="badge badge-pill badge-success">Sudah Unggah</span>
                                            ) : (
                                                <span className="badge badge-pill badge-danger">Belum Unggah</span>
                                            )} &nbsp;
                                            <span className="badge badge-pill badge-secondary">Tanggal update : {list_laporan.tanggal}</span>
                                        </p>
                                        Usulan Penelitian. <br />
                                        <b>{list_laporan.judul}</b><br /><br />
                                        <span className="badge badge-pill badge-success">Penelitian Dosen Pemula</span> &nbsp;
                                        <span className="badge badge-pill badge-warning">Tahun ke 1 dari ke 1</span>
                                    </div>
                                </div>
                                <div className="row row-xl">
                                    <div className="col-md-12 mb-3">
                                        <label><b>Ringkasan</b></label>
                                        <p>Tuliskan secara ringkas latar belakang penelitian, tujuan dan tahapan metode penelitian luaran yang ditargetkan, uraian TKT Penelitian
                                            dan hasil penelitian diperoleh sesuai dengan tahun pelaksanaan penelitian.
                                        </p>
                                        <textarea className="form-control" name="ringkasan" value={form.ringkasan} type="text" onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-12 mb-3">
                                        <label><b>Keyword</b></label>
                                        <p>Maksimal 5 kata kunci. Gunakan tanda baca titik koma (,) sebagai pemisah.
                                        </p>
                                        <input className="form-control" name="keyword" type="text" value={form.keyword} onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-12 mb-3">
                                        <label><b>Subtansi Laporan</b></label>
                                    </div>
                                    <div className='col-lg-12'>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <a href="/download/TEMPLATE LAPORAN AKHIR PENELITIAN INTERNAL.docx" target='_blank' className="btn btn-indigo btn-with-icon mb-4"> <i className="typcn typcn-download" /> Unduh Template</a>
                                            </div>
                                            <div className="col-md-6">
                                                <p href="#" style={{ marginBottom: 5, cursor: 'pointer' }}> <i className="typcn typcn-upload" /> Unggah Subtansi Laporan</p>
                                                <input className="form-control" name="substansi_laporan" onChange={handleFileChange} type="file" />
                                                {form.substansi_laporan && (
                                                    <a href={form.substansi_laporan} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.substansi_laporan}`}>
                                                        <i className="typcn typcn-download" /> unduh
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <br />
                                <h2 className="az-dashboard-title mb-3">* Luaran Wajib.</h2>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <select className='form-control' value={form.kategori_luaran} name="kategori_luaran" onChange={handlerInput} required>
                                            <option value="" hidden>Kategori Luaran</option>
                                            <option value="Jurnal Internasional Berputasi Q1 – Q2">Jurnal Internasional Berputasi Q1 – Q2</option>
                                            <option value="Jurnal Internasional Berputasi Q3 – Q4">Jurnal Internasional Berputasi Q3 – Q4</option>
                                            <option value="Jurnal Internasional" >Jurnal Internasional</option>
                                            <option value="Jurnal Nasional S1 – S2" >Jurnal Nasional S1 – S2</option>
                                            <option value="Jurnal Nasional S3 – S4" >Jurnal Nasional S3 – S4</option>
                                            <option value="Jurnal Nasional S5 – S6">Jurnal Nasional S5 – S6</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <input type='text' className='form-control' name="nama_jurnal" value={form.nama_jurnal} onChange={handlerInput} placeholder='Nama Jurnal' required />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <input type='text' className='form-control' name="issn" value={form.issn} onChange={handlerInput} placeholder='ISSN/EISSN' required />
                                    </div>
                                    <div className="col-md-6">
                                        <input type='text' className='form-control' name="url_jurnal" value={form.url_jurnal} onChange={handlerInput} placeholder='URL JURNAL' required />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <input type='text' className='form-control' name="judul_artikel" value={form.judul_artikel} onChange={handlerInput} placeholder='Judul Artikel' required />
                                    </div>
                                    <div className="col-md-6">
                                        <input type='text' className='form-control' name="doi" value={form.doi} onChange={handlerInput} placeholder='DOI' required />
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <select className='form-control' value={form.status_artikel} name="status_artikel" onChange={handlerInput} required>
                                            <option hidden>Status Artikel</option>
                                            <option value="Draft">Draft</option>
                                            <option value="Submit">Submit</option>
                                            <option value="Review">Review</option>
                                            <option value="Accepted">Accepted</option>
                                            <option value="Published">Published</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <select className='form-control' name="status_pengusul" value={form.status_pengusul} onChange={handlerInput} required>
                                            <option hidden>Status Pengusul</option>
                                            <option value="Ketua">Ketua</option>
                                            <option value="Anggota">Anggota</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <p href="#" style={{ marginBottom: 5, cursor: 'pointer' }}> <i className="typcn typcn-upload" />Naskah Artikel</p>
                                        <input className="form-control" name="naskah_artikel" onChange={handleFileChange} type="file" />
                                        {form.naskah_artikel && (
                                            <a href={form.naskah_artikel} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.naskah_artikel}`}>
                                                <i className="typcn typcn-download" /> unduh
                                            </a>
                                        )}
                                    </div>
                                    <div className="col-md-6">
                                        <p href="#" style={{ marginBottom: 5, cursor: 'pointer' }}> <i className="typcn typcn-upload" />Bukti Luaran Untuk Penelitian</p>
                                        <input className="form-control" name="bukti_submit" onChange={handleFileChange} type="file" />
                                        {form.bukti_submit && (
                                            <a href={form.bukti_submit} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.bukti_submit}`}>
                                                <i className="typcn typcn-download" /> unduh
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <p align="right">
                                    <button className="btn btn-success btn-with-icon mb-4" type='submit' >
                                        <i className="typcn typcn-archive" /> Simpan
                                    </button>
                                </p>
                            </div>
                        </form>
                        {/* laporan akhir & luran wajib */}

                        {/* tabel luaran tambahan */}
                        <h2 className="az-dashboard-title mt-3 mb-4">Luaran Tambahan.</h2>
                        <button className="btn btn-indigo btn-with-icon mb-4" data-toggle="modal" data-target=".bd-example-modal-lg" type='button' >
                            <i className="typcn typcn-plus" /> Tambah
                        </button>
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
                                                    &nbsp;
                                                    <button className="btn btn-danger btn-with-icon" type='button'
                                                        onClick={() => deleteTambahan(item.idLuaran)}
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* tabel luaran tambahan */}


                        {/* modal luaran tambahan (opsional) */}
                        <div className="modal fade bd-example-modal-lg" id="addLuaranTambahanModal" tabindex="-1" role="dialog" aria-labelledby="myLargeModalLabel" aria-hidden="true">
                            <div className="modal-dialog modal-lg">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="exampleModalLabel">Luaran Tambahan</h5>
                                        <button type="button" class="close" data-dismiss="modal" aria-label="Close" onClick={() => window.location.reload()}>
                                            <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    {!isEditing && (
                                        <div className="col-md-6 mt-3">
                                            <select className='form-control' name="kategori_luaran" onChange={handleCategoryChange} >
                                                <option value="">Kategori Luaran</option>
                                                <option value="Jurnal">Jurnal</option>
                                                <option value="Buku">Buku</option>
                                                <option value="HKI" >HKI</option>
                                                <option value="Paten" >Paten</option>
                                                <option value="Seminar" >Seminar/Prosiding</option>
                                            </select>
                                        </div>
                                    )}
                                    <form onSubmit={handleSubmitTambahan} >
                                        <div className="modal-body">
                                            {/* form jurnal */}
                                            {selectedCategory === 'Jurnal' && (
                                                <div>
                                                    <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="nama_jurnal" onChange={handlerInputTambahan} value={tambahan.nama_jurnal || ''} placeholder='Nama Jurnal' />                                                    </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="issn_jurnal" onChange={handlerInputTambahan} value={tambahan.issn_jurnal || ''} placeholder='ISSN' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="url_jurnal" onChange={handlerInputTambahan} value={tambahan.url_jurnal || ''} placeholder='URL Jurnal' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="judul_artikel" onChange={handlerInputTambahan} value={tambahan.judul_artikel || ''} placeholder='Judul Artikel' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="doi" onChange={handlerInputTambahan} value={tambahan.doi || ''} placeholder='DOI' required />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <select className='form-control' name="status_artikel" onChange={handlerInputTambahan} value={tambahan.status_artikel || ''} required>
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
                                                            <input type='text' className='form-control' name="judul_buku" value={tambahan.judul_buku || ''} onChange={handlerInputTambahan} placeholder='Judul' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="penerbit_buku" value={tambahan.penerbit_buku || ''} onChange={handlerInputTambahan} placeholder='Penerbit' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="no_isbn" value={tambahan.no_isbn || ''} onChange={handlerInputTambahan} placeholder='NO. ISBN' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='number' className='form-control' name="tahun_buku" value={tambahan.tahun_buku || ''} onChange={handlerInputTambahan} placeholder='Tahun' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <select className='form-control' name="jenis_buku" value={tambahan.jenis_buku || ''} onChange={handlerInputTambahan} required>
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
                                                            <input type='text' className='form-control' name="judul_hki" onChange={handlerInputTambahan} value={tambahan.judul_hki || ''} placeholder='Judul ' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="pencipta_satu" onChange={handlerInputTambahan} value={tambahan.pencipta_satu || ''} placeholder='Nama Pencipta 1' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="afiliasi" onChange={handlerInputTambahan} value={tambahan.afiliasi || ''} placeholder='Afiliasi' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="pencipta_dua" onChange={handlerInputTambahan} value={tambahan.pencipta_dua || ''} placeholder='Nama Pencipta 2' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="afilias" onChange={handlerInputTambahan} value={tambahan.afilias || ''} placeholder='Afilias' />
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
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="sertifikat_hki" onChange={handlerInputTambahan} value={tambahan.sertifikat_hki || ''} placeholder='Nomor Sertifikat ' />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {/* form hki */}

                                            {/* form paten */}
                                            {selectedCategory === 'Paten' && (
                                                <div>
                                                    <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="judul_paten" onChange={handlerInputTambahan} value={tambahan.judul_paten || ''} placeholder='Judul ' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="pencipta_satu" onChange={handlerInputTambahan} value={tambahan.pencipta_satu || ''} placeholder='Nama Pencipta 1' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="afiliasi" onChange={handlerInputTambahan} value={tambahan.afiliasi || ''} placeholder='Afiliasi' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="pencipta_dua" onChange={handlerInputTambahan} value={tambahan.pencipta_dua || ''} placeholder='Nama Pencipta 2' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="afilias" onChange={handlerInputTambahan} value={tambahan.afilias || ''} placeholder='Afilias' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            {!isEditing && (
                                                                <input className="form-control" name="bukti_paten" onChange={handleFileTambahan} type="file" />
                                                            )}
                                                            {isEditing && (
                                                                <a href={tambahan.bukti_paten} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${tambahan.bukti_paten}`}>
                                                                    <i className="typcn typcn-download" /> unduh bukti paten
                                                                </a>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="sertifikat_paten" onChange={handlerInputTambahan} value={tambahan.sertifikat_paten || ''} placeholder='Nomor Sertifikat ' />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            {/* form paten */}

                                            {/* form seminar prosidng */}
                                            {selectedCategory === 'Seminar' && (
                                                <div>
                                                    <h2 className="az-dashboard-title mb-3">{selectedCategory}.</h2>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="judul_seminar" value={tambahan.judul_seminar || ''} onChange={handlerInputTambahan} placeholder='Judul Seminar' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="tempat_seminar" value={tambahan.tempat_seminar || ''} onChange={handlerInputTambahan} placeholder='Tempat Seminar' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <input type='text' className='form-control' name="penyelenggara" value={tambahan.penyelenggara || ''} onChange={handlerInputTambahan} placeholder='Penyelenggara (Link)' />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input type='number' className='form-control' name="tahun_seminar" value={tambahan.tahun_seminar || ''} onChange={handlerInputTambahan} placeholder='Tahun Seminar' />
                                                        </div>
                                                    </div>
                                                    <div className="row mb-3">
                                                        <div className="col-md-6">
                                                            <select className='form-control' name="peringkat_seminar" value={tambahan.peringkat_seminar || ''} onChange={handlerInputTambahan} >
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
                                        <div className="modal-footer">
                                            {!isEditing && selectedCategory && (
                                                <button className="btn btn-success btn-with-icon mb-4" type='submit' >
                                                    <i className="typcn typcn-archive" /> Simpan
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        {/* modal luaran tambahan(opsional) */}
                    </div>
                </div>
                {/* :
                    <div>
                        {validasiPengajuan.message === "" ? <div className="loader mt-5 mb-5"></div> :
                            <div className="az-content az-content-dashboard">
                                <div className="container">
                                    <h2>{validasiPengajuan.message}</h2>
                                </div>
                            </div>
                        }
                    </div>
                } */}
            </Fragment >
        )
    }
}