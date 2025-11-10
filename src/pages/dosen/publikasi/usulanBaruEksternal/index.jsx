import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../../components/header'
import { isDosen } from '../../../../services/auth/validation'
import { usePublikasiDosen } from '../../../../services/dosen/publikasi';
import { Authentication } from '../../../../utils/authentication';
import { addSeparator, removeSeparator } from '../../../../utils/separator';


const initialState = {
    judul_publikasi: "",
    kategori_publikasi: "",
    kegiatan_litabmas: "",
    judul_litabmas: "",
    sumber_dana: ""
}


export default function PublikasiUsulanBaruEksternal() {
    const nidn = Authentication().nidn;
    const { dropdownDosen, addPublikasiEksternal, searchJudulEks, listJudulEks, list_dosen, loading } = usePublikasiDosen()
    const [itemsDosen, setItemsDosen] = useState([]);
    const [form, setForm] = useState(initialState);
    const [bukuFile, setBukuFile] = useState(null);
    const [hkiFile, setHkiFile] = useState(null);
    const [patenFile, setPatenFile] = useState(null);
    const [kegiatan, setKegiatan] = useState('');
    const [jenisPublikasi, setJenisPublikasi] = useState('');
    const [danaDosen, setDanaDosen] = useState('')

    const [jenisJudul, setJenisJudul] = useState('');
    const [selectedJudul, setSelectedJudul] = useState('');
    const [selectedId, setSelectedId] = useState(null);

    const handleInputJudul = (event) => {
        const judul = event.target.value;
        setSelectedJudul(judul);
        const selectedPenelitian = listJudulEks.find(penelitian => penelitian.judul === judul);
        if (selectedPenelitian) {
            setSelectedId(selectedPenelitian.id);
        } else {
            setSelectedId(null);
        }
    };

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };

    const handleInputDosen = (index, event) => {
        const { name, value } = event.target;
        const newItems = [...itemsDosen];
        newItems[index][name] = value;
        const dosen = list_dosen.find(item => item.nidn === value);
        if (dosen) {
            newItems[index]['nama_dosen'] = dosen.nama;
        }
        setItemsDosen(newItems);
    };

    const handleFileChange = (e) => {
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

    const addInputDosen = () => {
        setItemsDosen([
            ...itemsDosen,
            {
                status_pengusul: '',
                nidn: '',
                nama_dosen: '',
                afiliasi: '',
                nama_mahasiswa: '',
                nim: "",
            }
        ]);
    };

    const removeInputDosen = (index) => {
        const newItems = [...itemsDosen];
        newItems.splice(index, 1);
        setItemsDosen(newItems);
    };

    const handleKegiatanChange = (e) => {
        const selectedValue = e.target.value;
        setKegiatan(selectedValue);
        setJenisJudul(selectedValue);
    };
    const handleJenisPublikasi = (event) => {
        setJenisPublikasi(event.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            let form_data = {
                ...form,
                nidn: Authentication().nidn,
                pengusul: JSON.stringify(itemsDosen),
                kegiatan_litabmas: kegiatan,
                sumber_dana: removeSeparator(danaDosen),
                jenis_publikasi: jenisPublikasi,
                judul_litabmas: selectedId,
                ...jenisPublikasi === 'Jurnal' ? {
                    kategori_jurnal: form.kategori_jurnal,
                    issn: form.issn,
                    url_jurnal: form.url_jurnal,
                    judul_artikel: form.judul_artikel,
                    doi: form.doi,
                    status_atikel: form.status_atikel,
                } : null,
                ...jenisPublikasi === 'Buku' ? {
                    judul_buku: form.judul_buku,
                    penerbit: form.penerbit,
                    no_isbn: form.no_isbn,
                    tahun: form.tahun,
                    jenis_buku: form.jenis_buku,
                    ...(jenisPublikasi === 'Buku' && { bukti_buku: bukuFile })
                } : null,
                ...jenisPublikasi === 'HKI' ? {
                    judul_hki: form.judul_hki,
                    nama_pencipta1: form.nama_pencipta1,
                    afiliasi: form.afiliasi,
                    nama_pencipta2: form.nama_pencipta2,
                    afilias: form.afilias,
                    ...(jenisPublikasi === 'HKI' && { bukti_hki: hkiFile })
                } : null,
                ...jenisPublikasi === 'Paten' ? {
                    judul_paten: form.judul_paten,
                    nama_pencipta1: form.nama_pencipta1,
                    afiliasi: form.afiliasi,
                    nama_pencipta2: form.nama_pencipta2,
                    afilias: form.afilias,
                    ...(jenisPublikasi === 'Paten' && { bukti_paten: patenFile })
                } : null,
                ...jenisPublikasi === 'Seminar' ? {
                    judul_seminar: form.judul_seminar,
                    tempat: form.tempat,
                    penyelenggara: form.penyelenggara,
                    tahun: form.tahun,
                    peringkat: form.peringkat,
                } : null
            }

            const formData = new FormData();
            for (const key in form_data) {
                formData.append(key, form_data[key]);
            }

            console.log("form_data", form_data);

            if (bukuFile || hkiFile || patenFile) {
                await addPublikasiEksternal(formData, nidn)
            } else {
                if (jenisPublikasi === 'Buku' || jenisPublikasi === 'HKI' || jenisPublikasi === 'Paten') {
                    swal({
                        title: "Gagal mengirim data",
                        text: "File belum sesuai",
                        icon: "error",
                        timer: 3000,
                        buttons: false,
                    });
                    return;
                }
                await addPublikasiEksternal(formData, nidn)
            }

        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };


    useEffect(() => {
        dropdownDosen();
        if (jenisJudul) {
            searchJudulEks(nidn, jenisJudul);
        }
    }, [jenisJudul]);

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <form onSubmit={handleSubmit}>
                            <div className="az-content-body">
                                <h2 className="az-dashboard-title mb-3">Publikasi Eksternal.</h2>
                                <div className="row">
                                    <div className="col-md-12">
                                        <button type="button" className="btn btn-indigo btn-sm mb-3" onClick={addInputDosen}>
                                            <i className="typcn typcn-plus" /> Tambah Pengusul
                                        </button>

                                        {itemsDosen.map((item, index) => (
                                            <div key={index}>
                                                <div className='row'>
                                                    <div className='col-md-2 mb-2'>
                                                        <select className='form-control'
                                                            name="status_pengusul"
                                                            onChange={(event) => handleInputDosen(index, event)}
                                                            value={item.status_pengusul}
                                                            required>
                                                            <option value="" hidden>Pilih</option>
                                                            <option value="Ketua">Ketua Pengusul</option>
                                                            <option value="Anggota">Anggota</option>
                                                        </select>
                                                    </div>

                                                    {item.status_pengusul === 'Ketua' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <select className='form-control'
                                                                name="role"
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                value={item.role || ''}
                                                                required>
                                                                <option value="" hidden>Pilih</option>
                                                                <option value="Dosen">Dosen</option>
                                                                <option value="Mahasiswa">Mahasiswa</option>
                                                            </select>
                                                        </div>
                                                    )}

                                                    {item.status_pengusul === 'Anggota' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <select className='form-control'
                                                                name="role"
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                value={item.role || ''}
                                                                required>
                                                                <option value="" hidden>Pilih</option>
                                                                <option value="Dosen">Dosen</option>
                                                                <option value="Mahasiswa">Mahasiswa</option>
                                                            </select>
                                                        </div>
                                                    )}

                                                    {item.role === 'Dosen' && (
                                                        <div className='col-md-2 mb-2'>
                                                            {list_dosen.length > 1 ?
                                                                <>
                                                                    <input
                                                                        className="form-control"
                                                                        value={item.nidn}
                                                                        onChange={(event) => handleInputDosen(index, event)}
                                                                        name="nidn"
                                                                        placeholder="nidn"
                                                                        type="text"
                                                                        list="nidnList"
                                                                        required />
                                                                    <datalist id="nidnList">
                                                                        {list_dosen.map((dosen, index) => (
                                                                            <option key={index} value={dosen.nidn} >{dosen.nama}</option>
                                                                        ))}
                                                                    </datalist>
                                                                </> :
                                                                <input className="form-control" value="loading..." disabled />
                                                            }
                                                        </div>
                                                    )}

                                                    {item.role === 'Dosen' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nama_dosen"
                                                                value={item.nama_dosen}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nama dosen"
                                                                type="text"
                                                                disabled
                                                                required />
                                                        </div>
                                                    )}

                                                    {item.role === 'Mahasiswa' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nim"
                                                                value={item.nim}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nim mahasiswa"
                                                                type="text"
                                                                required />
                                                        </div>
                                                    )}

                                                    {item.role === 'Mahasiswa' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nama_mahasiswa"
                                                                value={item.nama_mahasiswa}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nama mahasiswa"
                                                                type="text"
                                                                required />
                                                        </div>
                                                    )}


                                                    {item.status_pengusul === 'Mahasiswa' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nim"
                                                                value={item.nim}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nim mahasiswa"
                                                                type="text"
                                                                required />
                                                        </div>
                                                    )}


                                                    {item.status_pengusul === 'Mahasiswa' && (
                                                        <div className='col-md-2 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nama_mahasiswa"
                                                                value={item.nama_mahasiswa}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nama mahasiswa"
                                                                type="text"
                                                                required />
                                                        </div>
                                                    )}


                                                    <div className={itemsDosen.length > 1 ? "col-md-2 mb-2" : "col-md-2 mb-2"}>
                                                        <input className="form-control"
                                                            value={item.afiliasi || "Institut Asia Malang"}
                                                            name="afiliasi"
                                                            onChange={(event) => handleInputDosen(index, event)}
                                                            placeholder="afiliasi"
                                                            type="text"
                                                            readOnly={false}
                                                            required />
                                                    </div>
                                                    <div className={itemsDosen.length > 1 ? "col-md-2 mb-2" : "col-md-2 mb-2"}>
                                                        <input className="form-control"
                                                            value={item.peran}
                                                            name="peran"
                                                            onChange={(event) => handleInputDosen(index, event)}
                                                            placeholder="peran"
                                                            type="text"
                                                            readOnly={false}
                                                            required />
                                                    </div>
                                                    {itemsDosen.length > 1 && (
                                                        <div className="col-md-1 mb-2">
                                                            <p align="right">
                                                                <button type="button" className="btn btn-danger btn-sm" onClick={() => removeInputDosen(index)}>
                                                                    <i className="typcn typcn-minus" />
                                                                </button>
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-12 mb-3">
                                        <label>Judul Publikasi<span style={{ color: 'red' }}>*</span>.</label>
                                        <input className="form-control" name="judul_publikasi" type="text" onChange={handlerInput} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Kategori Publikasi<span style={{ color: 'red' }}>*</span>.</label>
                                        <select className='form-control' name='kategori_publikasi' onChange={handlerInput} required>
                                            <option hidden>pilih</option>
                                            <option value="Mandiri">Mandiri</option>
                                            <option value="Kolaboriasi antar dosen">Kolaboriasi antar dosen</option>
                                            <option value="Kolaboriasi dengan mahasiswa">Kolaboriasi dengan mahasiswa</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Kegiatan Litabmas<span style={{ color: 'red' }}>*</span>.</label>
                                        <select className='form-control' name='kegiatan_litabmas' onChange={handleKegiatanChange} required>
                                            <option value="">pilih</option>
                                            <option value="Penelitian">Penelitian</option>
                                            <option value="Pengabdian">Pengabdian</option>
                                        </select>
                                    </div>

                                    {kegiatan === 'Penelitian' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul Litabmas Penelitian</label>
                                                <input
                                                    className="form-control"
                                                    value={selectedJudul}
                                                    onChange={handleInputJudul}
                                                    name="judul_litabmas"
                                                    placeholder="cari berdasarkan nama judul"
                                                    type="text"
                                                    list="listJudul"
                                                    required />
                                                <datalist id="listJudul">
                                                    {listJudulEks.map((penelitian, index) => (
                                                        <option key={index} value={penelitian.judul}></option>
                                                    ))}
                                                </datalist>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Sumber Pendanaan</label>
                                                <input
                                                    className='form-control'
                                                    type="text"
                                                    name='pendanaan'
                                                    value="Mandiri"
                                                    onChange={handlerInput}
                                                    placeholder='masukan nominalnya disini'
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Dana Publikasi yang Diajukan</label>
                                                <input
                                                    className='form-control'
                                                    type="text"
                                                    name='sumber_dana'
                                                    value={addSeparator(danaDosen)}
                                                    onChange={(event) => setDanaDosen(event.target.value)}
                                                    placeholder='masukan nominalnya disini'
                                                />
                                            </div>
                                        </>
                                    )}

                                    {kegiatan === 'Pengabdian' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul Litabmas Pengabdian</label>
                                                <input
                                                    className="form-control"
                                                    value={selectedJudul}
                                                    onChange={handleInputJudul}
                                                    name="judul_litabmas"
                                                    placeholder="cari berdasarkan nama judul"
                                                    type="text"
                                                    list="listJudul"
                                                    required />
                                                <datalist id="listJudul">
                                                    {listJudulEks.map((pengabdian, index) => (
                                                        <option key={index} value={pengabdian.judul} />
                                                    ))}
                                                </datalist>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Sumber Pendanaan</label>
                                                <input
                                                    className='form-control'
                                                    type="text"
                                                    name='pendanaan'
                                                    value="Mandiri"
                                                    onChange={handlerInput}
                                                    placeholder='masukan nominalnya disini'
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Dana Publikasi yang Diajukan</label>
                                                <input
                                                    className='form-control'
                                                    type="text"
                                                    name='sumber_dana'
                                                    value={addSeparator(danaDosen)}
                                                    onChange={(event) => setDanaDosen(event.target.value)}
                                                    placeholder='masukan nominalnya disini'
                                                />
                                            </div>
                                        </>
                                    )}


                                    <div className="col-md-12 mb-3">
                                        <label>Jenis Publikasi<span style={{ color: 'red' }}>*</span>.</label>
                                        <select className='form-control' name='jenis_publikasi' required onChange={handleJenisPublikasi}>
                                            <option value="">pilih</option>
                                            <option value="Jurnal">Jurnal</option>
                                            <option value="Buku">Buku</option>
                                            <option value="HKI">HKI</option>
                                            <option value="Paten">Paten</option>
                                            <option value="Seminar">Prosiding/Seminar</option>
                                        </select>
                                    </div>
                                    <div className='col-md-12'>
                                        <h2 className="az-dashboard-title mb-3">{jenisPublikasi}</h2>
                                    </div>
                                    <br />
                                    {jenisPublikasi === 'Jurnal' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Kategori Jurnal</label>
                                                <select className='form-control' name='kategori_jurnal' onChange={handlerInput}>
                                                    <option hidden>pilih</option>
                                                    <option value="Jurnal Internasional Berputasi Q1 – Q2">Jurnal Internasional Berputasi Q1 – Q2</option>
                                                    <option value="Jurnal Internasional Bereputasi Q3 – Q4">Jurnal Internasional Bereputasi Q3 – Q4</option>
                                                    <option value="Jurnal Internasional">Jurnal Internasional</option>
                                                    <option value="Jurnal Nasional S1 – S2">Jurnal Nasional S1 – S2</option>
                                                    <option value="Jurnal Nasional S5 – S6">Jurnal Nasional S5 – S6</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>ISSN/EISSN</label>
                                                <input className="form-control" name="issn" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>URL Jurnal</label>
                                                <input className="form-control" name="url_jurnal" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul Artikel</label>
                                                <input className="form-control" name="judul_artikel" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>DOI</label>
                                                <input className="form-control" name="doi" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Status Artikel</label>
                                                <select className='form-control' name='status_atikel' onChange={handlerInput}>
                                                    <option hidden>pilih</option>
                                                    <option value="Draft">Draft</option>
                                                    <option value="Draft">Draft</option>
                                                    <option value="Review">Review</option>
                                                    <option value="Accepted">Accepted</option>
                                                    <option value="Published">Published</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    {jenisPublikasi === 'Buku' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_buku" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Penerbit</label>
                                                <input className="form-control" name="penerbit" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>NO.ISBN</label>
                                                <input className="form-control" name="no_isbn" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Tahun</label>
                                                <input className="form-control" name="tahun" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Jenis</label>
                                                <select className='form-control' name='jenis_buku' onChange={handlerInput} >
                                                    <option hidden>pilih</option>
                                                    <option value="Monograf">Monograf</option>
                                                    <option value="Buku Ajar">Buku Ajar</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Bukti</label>
                                                <input className="form-control" name="bukti_buku" type="file" onChange={handleFileChange} />
                                            </div>
                                        </>
                                    )}

                                    {jenisPublikasi === 'HKI' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_hki" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 1</label>
                                                <input className="form-control" name="nama_pencipta1" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afiliasi</label>
                                                <input className="form-control" name="afiliasi" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 2</label>
                                                <input className="form-control" name="nama_pencipta2" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afilias</label>
                                                <input className="form-control" name="afilias" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Bukti</label>
                                                <input className="form-control" name="bukti_hki" type="file" onChange={handleFileChange} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nomor Sertifikat</label>
                                                <input className="form-control" name="sertifikat_hki" type="text" onChange={handlerInput} />
                                            </div>
                                        </>
                                    )}

                                    {jenisPublikasi === 'Paten' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_paten" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 1</label>
                                                <input className="form-control" name="nama_pencipta1" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afiliasi</label>
                                                <input className="form-control" name="afiliasi" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 2</label>
                                                <input className="form-control" name="nama_pencipta2" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afilias</label>
                                                <input className="form-control" name="afilias" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Bukti</label>
                                                <input className="form-control" name="bukti_paten" type="file" onChange={handleFileChange} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nomor Sertifikat</label>
                                                <input className="form-control" name="sertifikat_paten" type="text" onChange={handlerInput} />
                                            </div>
                                        </>
                                    )}

                                    {jenisPublikasi === 'Seminar' && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_seminar" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Tempat</label>
                                                <input className="form-control" name="tempat" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Penyelenggara</label>
                                                <input className="form-control" name="penyelenggara" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Tahun</label>
                                                <input className="form-control" name="tahun" type="text" onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Peringkat</label>
                                                <select className='form-control' name='peringkat' onChange={handlerInput} >
                                                    <option hidden>pilih</option>
                                                    <option value="Internasional">Internasional</option>
                                                    <option value="Internasional bereputasi">Internasional bereputasi</option>
                                                    <option value="Nasional">Nasional</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                </div>
                                <p align="right">
                                    <button className="btn btn-success btn-with-icon mb-4" type='submit' >
                                        <i className="typcn typcn-archive" /> Simpan
                                    </button>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </Fragment>
        )
    }
}
