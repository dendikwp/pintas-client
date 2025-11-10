import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../../../components/header'
import { Authentication } from '../../../../../utils/authentication';
import { usePelaporanDosen } from '../../../../../services/dosen/pelaporan';
import { addSeparator, removeSeparator } from '../../../../../utils/separator';
import { useParams } from 'react-router-dom';
import { isDosen } from '../../../../../services/auth/validation';

const initialState = {
    peran_peneliti: "",
    judul_penelitian: "",
    bidang_keilmuan: "",
    bidang_fokus: "",
    sumber_dana: "",
    tahun_usulan: "",
    lama_kegiatan: "",
    dana_disetujui: "",
    mitra: "",
    luaran: "",
    anggota: ""
}

export default function PelaporanPenelitianEksternal() {
    const nidn = Authentication().nidn;
    const [anggota, setAnggota] = useState('');
    const { dropdownDosen, addPelaporanPenelitian, getDetailPelaporanPenelitian, updatePelaporanPenelitian, list_detail_pelaporan_penelitian, list_dosen, loading } = usePelaporanDosen()
    const [artikelFile, setArtikelFile] = useState(null);
    const [submitFile, setSubmitFile] = useState(null);
    const [form, setForm] = useState(initialState)
    const [danaDosen, setDanaDosen] = useState('')
    let { id } = useParams();

    useEffect(() => {
        if (id != null) {
            getDetailPelaporanPenelitian(id).then(res => {
                setForm({
                    ...res.data,
                });
            });
        }
    }, [id]);

    useEffect(() => {
        if (list_detail_pelaporan_penelitian) {
            setForm(list_detail_pelaporan_penelitian || []);
        }
    }, [list_detail_pelaporan_penelitian]);


    const [itemsDosen, setItemsDosen] = useState([
        {
            nidn: '',
            nama_dosen: '',
            nama: '',
            afiliasi: '',
            peran: '',
        }
    ]);

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const fileType = name === 'naskah_artikel' ? 'artikelFile' : name === 'bukti_submit' ? 'submitFile' : null;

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

        if (fileType === 'artikelFile') {
            setArtikelFile(files[0]);
        } else if (fileType === 'submitFile') {
            setSubmitFile(files[0]);
        }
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

    const addInputDosen = () => {
        setItemsDosen([
            ...itemsDosen,
            {
                peran: '',
                nidn: '',
                nama_dosen: '',
                nama: '',
                afiliasi: ''
            }
        ]);
    };

    const removeInputDosen = (index) => {
        const newItems = [...itemsDosen];
        newItems.splice(index, 1);
        setItemsDosen(newItems);
    };

    const handleSelectChange = (event) => {
        setAnggota(event.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const fetchFileFromURL = async (url, fileName) => {
                const response = await fetch(url);
                const blob = await response.blob();
                return new File([blob], fileName, { type: "application/pdf" });
            };

            const anggotaData = JSON.stringify(
                itemsDosen.map(item => ({
                    nidn: item.nidn,
                    peran: item.peran || "Anggota",
                    afiliasi: item.afiliasi || "Institut Asia Malang",
                    nama_dosen: item.nama_dosen,
                    nama: item.nama,
                }))
            );


            let form_data = {
                ...form,
                id: id,
                idUser: Authentication().id,
                nidn: Authentication().nidn,
                anggota: anggotaData,
                dana_disetujui: id ? form.dana_disetujui : removeSeparator(danaDosen),
                naskah_artikel: artikelFile,
                bukti_submit: submitFile
            }
            const formData = new FormData();

            if (id) {
                const dataArtikelFile = await fetchFileFromURL(list_detail_pelaporan_penelitian.naskah_artikel, "naskah_artikel.pdf");
                formData.append("naskah_artikel", dataArtikelFile);
            } else if (artikelFile) {
                formData.append("naskah_artikel", artikelFile);
            }

            if (id) {
                const dataSubmitFile = await fetchFileFromURL(list_detail_pelaporan_penelitian.bukti_submit, "bukti_submit.pdf");
                formData.append("bukti_submit", dataSubmitFile);
            } else if (submitFile) {
                formData.append("bukti_submit", submitFile);
            }

            for (const key in form_data) {
                formData.append(key, form_data[key]);
            }
            if (id) {
                if (artikelFile || submitFile) {
                    await updatePelaporanPenelitian(formData)
                } else {
                    if (artikelFile === 'naskah_artikel' || submitFile === 'submit_file') {
                        swal({
                            title: "Gagal mengirim data",
                            text: "File belum sesuai",
                            icon: "error",
                            timer: 3000,
                            buttons: false,
                        });
                        return;
                    }
                    await updatePelaporanPenelitian(formData)
                }
            } else {
                if (artikelFile || submitFile) {
                    await addPelaporanPenelitian(formData, nidn)
                } else {
                    if (artikelFile === 'naskah_artikel' || submitFile === 'submit_file') {
                        swal({
                            title: "Gagal mengirim data",
                            text: "File belum sesuai",
                            icon: "error",
                            timer: 3000,
                            buttons: false,
                        });
                        return;
                    }
                    await addPelaporanPenelitian(formData, nidn)
                }
            }
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };

    useEffect(() => {
        dropdownDosen()
    }, [])

    useEffect(() => {
        if (list_detail_pelaporan_penelitian) {
            setForm(list_detail_pelaporan_penelitian || []);
            const anggotaList = list_detail_pelaporan_penelitian?.anggota || [];
            setItemsDosen(anggotaList);
            const hasNamaDosen = anggotaList.some(item => item.nama_dosen && item.nama_dosen.trim() !== "");
            setAnggota(hasNamaDosen ? 'Dosen' : 'Non Dosen');

        }
    }, [list_detail_pelaporan_penelitian]);

    if (isDosen()) {
        const list_anggota = list_detail_pelaporan_penelitian.anggota ?? []
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <form onSubmit={handleSubmit} >
                            <div className="az-content-body">
                                <h2 className="az-dashboard-title mb-3">Pelaporan Penelitian Eksternal.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-6 mb-3">
                                        <label>NIDN</label>
                                        <input className="form-control" defaultValue={Authentication().nidn} type="text" disabled />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Nama Peneliti</label>
                                        <input className="form-control" defaultValue={Authentication().nama} type="text" disabled />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Peran</label>
                                        <select className='form-control' name="peran_peneliti" onChange={handlerInput}>
                                            <option value='Ketua'>Ketua</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Judul Penelitian</label>
                                        <input className="form-control" name="judul_penelitian" onChange={handlerInput} value={form.judul_penelitian} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Bidang Keilmuan Peneliti</label>
                                        <input className="form-control" name="bidang_keilmuan" onChange={handlerInput} value={form.bidang_keilmuan} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Bidang Fokus</label>
                                        <input className="form-control" name="bidang_fokus" onChange={handlerInput} value={form.bidang_fokus} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Sumber Dana</label>
                                        <input className="form-control" name="sumber_dana" onChange={handlerInput} value={form.sumber_dana} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Tahun Usulan</label>
                                        <input className="form-control" name="tahun_usulan" onChange={handlerInput} value={form.tahun_usulan} type="number" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Lama Kegiatan</label>
                                        <input className="form-control" name="lama_kegiatan" onChange={handlerInput} value={form.lama_kegiatan} type="text" />
                                    </div>
                                    {list_detail_pelaporan_penelitian.dana_disetujui ? (
                                        <div className="col-md-6 mb-3">
                                            <label>Dana Disetujui</label>
                                            <input className="form-control"
                                                type="text"
                                                value={form.dana_disetujui}
                                                onChange={handlerInput}
                                                name='dana_disetujui'
                                            />
                                        </div>
                                    ) : (
                                        <div className="col-md-6 mb-3">
                                            <label>Dana Disetujui</label>
                                            <input className="form-control"
                                                name="dana_disetujui"
                                                value={addSeparator(danaDosen)}
                                                onChange={(event) => setDanaDosen(event.target.value)}
                                                type="text"
                                            />
                                        </div>
                                    )}
                                    <div className="col-md-6 mb-3">
                                        <label>Mitra</label>
                                        <input className="form-control" name="mitra" onChange={handlerInput} value={form.mitra} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Luaran</label>
                                        <input className="form-control" name="luaran" onChange={handlerInput} value={form.luaran} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Anggota</label>
                                        <select className='form-control' name="anggota" onChange={handleSelectChange} value={anggota} disabled={id ? true : false} >
                                            <option value=''>Pilih</option>
                                            <option value='Dosen'>Dosen</option>
                                            <option value='Non Dosen'>Non Dosen</option>
                                        </select>
                                    </div>
                                </div>
                                {/* 
                                {list_anggota.length > 0 && (
                                    <>
                                        <h2 className="az-dashboard-title mt-3 mb-3">Anggota</h2>
                                        <div className="mb-3">
                                            <div className="table-responsive mb-2">
                                                <table className="table table-hover mg-b-0" id='table-search'>
                                                    <thead>
                                                        <tr>
                                                            <th width="5%">No</th>
                                                            <th width="15%">NIDN</th>
                                                            <th width="40%">Nama</th>
                                                            <th width="20%">Afiliasi</th>
                                                            <th width="20%">Peran</th>
                                                        </tr>
                                                    </thead>
                                                    {list_anggota.map((list, i) => {
                                                        return (
                                                            <tr key={i}>
                                                                <td>{i + 1}</td>
                                                                <td>{list.nidn ? list.nidn : 'Non Dosen'}</td>
                                                                <td>{list.nidn ? list.nama_dosen : list.nama}</td>
                                                                <td>{list.afiliasi}</td>
                                                                <td>{list.peran}</td>
                                                            </tr>
                                                        )
                                                    })}
                                                </table>
                                            </div>
                                        </div>
                                    </>
                                )} */}

                                {anggota === 'Dosen' && (
                                    <div className="row row-xl">
                                        <div className="col-md-12 mb-2">
                                            <h2 className="az-dashboard-title">Dosen.</h2>
                                        </div>
                                        <div className="col-md-12">
                                            <button type="button" className="btn btn-indigo btn-sm mb-3" onClick={addInputDosen}>
                                                <i className="typcn typcn-plus" /> Tambah
                                            </button>
                                            <div>
                                                <label>Ketua</label>
                                                <div className='row'>
                                                    <div className='col-md-2 mb-2'>
                                                        <input type='text' className='form-control' name='ketua_pengusul' onChange={handlerInput} value="Ketua Pengusul" disabled />
                                                    </div>
                                                    <div className='col-md-4 mb-2'>
                                                        <input type='text' className='form-control' onChange={handlerInput} value={Authentication().nidn} disabled />
                                                    </div>
                                                    <div className='col-md-6 mb-2'>
                                                        <input type='text' className='form-control' onChange={handlerInput} value={Authentication().nama} disabled />
                                                    </div>
                                                </div>
                                            </div>
                                            {itemsDosen.map((item, index) => (
                                                <div key={index}>
                                                    <label>Peran {index + 1}</label>
                                                    <div className='row'>
                                                        <div className='col-md-2 mb-2'>
                                                            <select className='form-control'
                                                                name="peran"
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                key={item.peran}
                                                                defaultValue={item.peran}
                                                                required>
                                                                <option value="Anggota">Anggota</option>
                                                            </select>
                                                        </div>
                                                        <div className='col-md-2 mb-2'>
                                                            {list_dosen.length > 1 ?
                                                                <>
                                                                    <input
                                                                        className="form-control"
                                                                        value={item.nidn || ""}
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
                                                        <div className='col-md-2 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nama_dosen"
                                                                value={item.nama_dosen || ""}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nama dosen"
                                                                type="text"
                                                                disabled
                                                                required />
                                                        </div>
                                                        <div className={itemsDosen.length > 1 ? "col-md-6 mb-2" : "col-md-6 mb-2"}>
                                                            <input className="form-control"
                                                                value={item.afiliasi || "Institut Asia Malang"}
                                                                name="afiliasi"
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="afiliasi"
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
                                )}
                                {anggota === 'Non Dosen' && (
                                    <div className="row row-xl">
                                        <div className="col-md-12">
                                            <h2 className="az-dashboard-title mb-3">Non Dosen.</h2>
                                        </div>
                                        <div className="col-md-12">
                                            <button type="button" className="btn btn-indigo btn-sm mb-3" onClick={addInputDosen}>
                                                <i className="typcn typcn-plus" /> Tambah
                                            </button>
                                            {itemsDosen.map((item, index) => (
                                                <div key={index}>
                                                    <label>Peran {index + 1}</label>
                                                    <div className='row'>
                                                        <div className='col-md-2 mb-2'>
                                                            <select className='form-control'
                                                                name="peran"
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                key={item.peran}
                                                                defaultValue={item.peran}
                                                                required>
                                                                <option value="Anggota">Anggota</option>
                                                            </select>
                                                        </div>
                                                        <div className='col-md-4 mb-2'>
                                                            <input
                                                                className="form-control"
                                                                name="nama"
                                                                defaultValue={item.nama || ""}
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="nama"
                                                                type="text"
                                                                required />
                                                        </div>
                                                        <div className={itemsDosen.length > 1 ? "col-md-6 mb-2" : "col-md-6 mb-2"}>
                                                            <input className="form-control"
                                                                defaultValue={item.afiliasi || "Institut Asia Malang"}
                                                                name="afiliasi"
                                                                onChange={(event) => handleInputDosen(index, event)}
                                                                placeholder="afiliasi"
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
                                )}

                                <h2 className="az-dashboard-title mt-3">Luaran</h2>
                                <div className="row row-xl">
                                    <div className="col-md-6 mt-4 mb-3">
                                        <label>Kategori Luaran</label>
                                        <select className='form-control' name="kategori_luaran" onChange={handlerInput} value={form.kategori_luaran} required>
                                            <option value="">- pilih -</option>
                                            <option value="Jurnal Internasional Berputasi Q1 – Q2">Jurnal Internasional Berputasi Q1 – Q2</option>
                                            <option value="Jurnal Internasional Berputasi Q3 – Q4">Jurnal Internasional Berputasi Q3 – Q4</option>
                                            <option value="Jurnal Internasional">Jurnal Internasional</option>
                                            <option value="Jurnal Nasional S1 – S2">Jurnal Nasional S1 – S2</option>
                                            <option value="Jurnal Nasional S3 – S4">Jurnal Nasional S3 – S4</option>
                                            <option value="Jurnal Nasional S5 – S6">Jurnal Nasional S5 – S6</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mt-4 mb-3">
                                        <label>Nama Jurnal</label>
                                        <input className="form-control" name="nama_jurnal" onChange={handlerInput} value={form.nama_jurnal} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>ISSN/EISSN</label>
                                        <input className="form-control" name="issn" onChange={handlerInput} value={form.issn} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>URL JURNAL</label>
                                        <input className="form-control" name="url_jurnal" onChange={handlerInput} value={form.url_jurnal} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Judul Artikel</label>
                                        <input className="form-control" name="judul_artikel" onChange={handlerInput} value={form.judul_artikel} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>DOI</label>
                                        <input className="form-control" name="doi" onChange={handlerInput} value={form.doi} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Status Artikel</label>
                                        <select className='form-control' name="status_artikel" onChange={handlerInput} value={form.status_artikel} required>
                                            <option value="">- pilih -</option>
                                            <option value="Accepted">Accepted</option>
                                            <option value="Published">Published</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Status Pengusul</label>
                                        <select className='form-control' name="status_pengusul" onChange={handlerInput} value={form.status_pengusul} required>
                                            <option value="">- pilih -</option>
                                            <option value="Ketua">Ketua</option>
                                            <option value="Anggota">Anggota</option>
                                        </select>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mb-3 ">Unggah Dokumen.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-6">
                                        <p href="#" style={{ marginBottom: 5, cursor: 'pointer' }}>Laporan</p>
                                        <input className="form-control" name="naskah_artikel" type="file" onChange={handleFileChange} />
                                        {list_detail_pelaporan_penelitian.naskah_artikel && (
                                            <a href={form.naskah_artikel} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.naskah_artikel}`}>
                                                <i className="typcn typcn-download" /> unduh
                                            </a>
                                        )}
                                    </div>
                                    <div className="col-md-6">
                                        <p href="#" style={{ marginBottom: 5, cursor: 'pointer' }}>Bukti Luaran</p>
                                        <input className="form-control" name="bukti_submit" type="file" onChange={handleFileChange} />
                                        {list_detail_pelaporan_penelitian.bukti_submit && (
                                            <a href={form.bukti_submit} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.bukti_submit}`}>
                                                <i className="typcn typcn-download" /> unduh
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <p align="right">
                                    <button className="btn btn-success btn-with-icon mb-4 mt-4" type='submit' disabled={loading}>
                                        <i className="typcn typcn-archive" /> {loading ? "Loading..." : "Simpan"}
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
