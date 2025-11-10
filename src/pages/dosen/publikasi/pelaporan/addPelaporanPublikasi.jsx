import React, { Fragment, useEffect, useState } from 'react'
import HeaderDosen from '../../components/header'
import { isDosen } from '../../../../services/auth/validation'
import { Authentication } from '../../../../utils/authentication';
import { usePelaporanDosen } from '../../../../services/dosen/pelaporan';
import { useParams } from 'react-router-dom';

const initialState = {
    kategori_publikasi: "",
    peran: "",
}

export default function AddPelaporanPublikasi() {
    const nidn = Authentication().nidn;
    const { dropdownDosen, getDetailPelaporanPublikasi, addPelaporanPublikasi, updatePelaporanPublikasi, list_dosen, list_detail_pelaporan_publikasi, loading } = usePelaporanDosen()
    const [anggota, setAnggota] = useState('');
    const [itemsDosen, setItemsDosen] = useState([
        {
            nidn: '',
            nama_dosen: '',
            nama: '',
            afiliasi: '',
        }
    ]);
    const [form, setForm] = useState(initialState);
    const [hkiFile, setHkiFile] = useState(null);
    const [patenFile, setPatenFile] = useState(null);
    const [jenisPublikasi, setJenisPublikasi] = useState('');
    let { id } = useParams();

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
        const fileType = name === 'bukti_hki' ? 'hkiFile' : name === 'bukti_paten' ? 'patenFile' : null;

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

        if (fileType === 'hkiFile') {
            setHkiFile(files[0]);
        } else if (fileType === 'patenFile') {
            setPatenFile(files[0]);
        }
    };

    const addInputDosen = () => {
        setItemsDosen([
            ...itemsDosen,
            {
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

    const handleJenisPublikasi = (event) => {
        setJenisPublikasi(event.target.value);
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
                jenis_pelaporan: id ? form.jenis_pelaporan : jenisPublikasi,
                ...(jenisPublikasi === "HKI" && { bukti_hki: hkiFile }),
                ...(jenisPublikasi === "Paten" && { bukti_paten: patenFile }),
            };

            const formData = new FormData();

            if (id) {
                const buktiHkiFile = await fetchFileFromURL(list_detail_pelaporan_publikasi.bukti_hki);
                formData.append("bukti_hki", buktiHkiFile);
            } else if (hkiFile) {
                formData.append("bukti_hki", hkiFile);
            }

            if (id) {
                const buktiPatenFile = await fetchFileFromURL(list_detail_pelaporan_publikasi.bukti_paten);
                formData.append("bukti_paten", buktiPatenFile);
            } else if (patenFile) {
                formData.append("bukti_paten", patenFile);
            }

            for (const key in form_data) {
                formData.append(key, form_data[key]);
            }

            if (id) {
                if (hkiFile || patenFile) {
                    await updatePelaporanPublikasi(formData);
                } else {
                    if (jenisPublikasi === 'HKI' || jenisPublikasi === 'Paten') {
                        swal({
                            title: "Gagal mengirim data",
                            text: "File belum sesuai",
                            icon: "error",
                            timer: 3000,
                            buttons: false,
                        });
                        return;
                    }
                    await updatePelaporanPublikasi(formData);
                }
            } else {
                if ( hkiFile || patenFile) {
                    await addPelaporanPublikasi(formData, Authentication().nidn);
                } else {
                    if (jenisPublikasi === 'HKI' || jenisPublikasi === 'Paten') {
                        swal({
                            title: "Gagal mengirim data",
                            text: "File belum sesuai",
                            icon: "error",
                            timer: 3000,
                            buttons: false,
                        });
                        return;
                    }
                    await addPelaporanPublikasi(formData, Authentication().nidn);
                }
            }
        } catch (error) {
            console.error("Terjadi kesalahan:", error);
        }
    };


    useEffect(() => {
        dropdownDosen();
    }, []);

    useEffect(() => {
        if (id != null) {
            getDetailPelaporanPublikasi(id).then(res => {
                setForm({
                    ...res.data,
                });
            });
        }
    }, [id]);

    useEffect(() => {
        if (list_detail_pelaporan_publikasi) {
            setForm(list_detail_pelaporan_publikasi || []);
            const anggotaList = list_detail_pelaporan_publikasi?.anggota || [];
            setItemsDosen(anggotaList);
            const hasNamaDosen = anggotaList.some(item => item.nama_dosen && item.nama_dosen.trim() !== "");
            setAnggota(hasNamaDosen ? 'Dosen' : 'Non Dosen');

        }
    }, [list_detail_pelaporan_publikasi]);

    if (isDosen()) {
        const list_anggota = list_detail_pelaporan_publikasi.anggota ?? []
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <form onSubmit={handleSubmit}>
                            <div className="az-content-body">
                                <h2 className="az-dashboard-title mb-3">Pelaporan Publikasi.</h2>
                                <div className="row">
                                    <div className="col-md-12">
                                        <div>
                                            <label></label>
                                            <div className='row'>
                                                <div className='col-md-4 mb-2'>
                                                    <input type='text' className='form-control' value={Authentication().nama} disabled />
                                                </div>
                                                <div className='col-md-4 mb-2'>
                                                    <input type='text' className='form-control' value={Authentication().nidn} disabled />
                                                </div>
                                                <div className='col-md-4 mb-2'>
                                                    <select className='form-control' name='peran' onChange={handlerInput} value={form.peran}>
                                                        <option value=''>Pilih Peran</option>
                                                        <option value='Penulis Pertama'>Penulis Pertama</option>
                                                        <option value='Penulis Korespondensi'>Penulis Korespondensi</option>
                                                        <option value='Penulis Kedua'>Penulis Kedua</option>
                                                        <option value='Penulis Ketiga'>Penulis Ketiga</option>
                                                        <option value='Penulis Keempat'>Penulis Keempat</option>
                                                    </select>
                                                </div>
                                                <div className="col-md-12 mb-3">
                                                    <select className='form-control' name="anggota" onChange={handleSelectChange} value={anggota} disabled={id ? true : false} >
                                                        <option value='-'>Pilih Anggota</option>
                                                        <option value='Dosen' >Dosen</option>
                                                        <option value='Non Dosen'>Non Dosen</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        {/* {list_anggota.length > 0 && (
                                            <>
                                                <h2 className="az-dashboard-title mt-3 mb-4">Identitas Anggota.</h2>
                                                <div className="table-responsive mb-4">
                                                    <table className="table table-hover mg-b-0" id='table-search'>
                                                        <thead>
                                                            <tr>
                                                                <th width="5%">No</th>
                                                                <th width="15%">NIDN</th>
                                                                <th width="40%">Nama</th>
                                                                <th width="20%">Afiliasi</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {list_anggota.map((list, i) => (
                                                                <tr key={i}>
                                                                    <td>{i + 1}</td>
                                                                    <td>{list.nidn ? list.nidn : 'Non Dosen'}</td>
                                                                    <td>{list.nidn ? list.nama_dosen : list.nama}</td>
                                                                    <td>{list.afiliasi}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </>
                                        )}
 */}

                                        {anggota === 'Dosen' && (
                                            <div className="row row-xl">
                                                <div className="col-md-12 mb-2">
                                                    <h2 className="az-dashboard-title">Dosen.</h2>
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
                                                                        defaultValue={item.peran || ""}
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
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label>Kategori Publikasi*</label>
                                        <select className='form-control' name='kategori_publikasi' value={form.kategori_publikasi} onChange={handlerInput} required>
                                            <option hidden>pilih</option>
                                            <option value="Mandiri">Mandiri</option>
                                            <option value="Kolaboriasi antar dosen">Kolaboriasi antar dosen</option>
                                            <option value="Kolaboriasi dengan mahasiswa">Kolaboriasi dengan mahasiswa</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Jenis Publikasi*</label>
                                        <select className='form-control' name='jenis_pelaporan' required onChange={handleJenisPublikasi} disabled={id ? true : false}>
                                            <option value="">pilih</option>
                                            <option value="Jurnal" selected={form.jenis_pelaporan === 'Jurnal'}>Jurnal</option>
                                            <option value="Buku" selected={form.jenis_pelaporan === 'Buku'}>Buku</option>
                                            <option value="HKI" selected={form.jenis_pelaporan === 'HKI'}>HKI</option>
                                            <option value="Paten" selected={form.jenis_pelaporan === 'Paten'}>Paten</option>
                                            <option value="Seminar" selected={form.jenis_pelaporan === 'Seminar'}>Prosiding/Seminar</option>
                                        </select>
                                    </div>
                                    <div className='col-md-12'>
                                        <h2 className="az-dashboard-title mb-3">{jenisPublikasi}</h2>
                                    </div>
                                    <br />

                                    {(form.jenis_pelaporan === 'Jurnal' || jenisPublikasi === 'Jurnal') && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Jurnal</label>
                                                <input className="form-control" name="nama_jurnal" type="text" value={form.nama_jurnal} onChange={handlerInput} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Kategori Jurnal</label>
                                                <select className='form-control' name='kategori_jurnal' onChange={handlerInput} value={form.kategori_jurnal}>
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
                                                <input className="form-control" name="issn_jurnal" type="text" onChange={handlerInput} value={form.issn_jurnal} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>URL Jurnal</label>
                                                <input className="form-control" name="url_jurnal" type="text" onChange={handlerInput} value={form.url_jurnal} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul Artikel</label>
                                                <input className="form-control" name="judul_artikel" type="text" onChange={handlerInput} value={form.judul_artikel} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>DOI</label>
                                                <input className="form-control" name="doi" type="text" onChange={handlerInput} value={form.doi} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Status Artikel</label>
                                                <select className='form-control' name='status_artikel' onChange={handlerInput} value={form.status_artikel}>
                                                    <option hidden>pilih</option>
                                                    <option value="Draft">Draft</option>
                                                    <option value="Review">Review</option>
                                                    <option value="Accepted">Accepted</option>
                                                    <option value="Published">Published</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    {(form.jenis_pelaporan === 'Buku' || jenisPublikasi === 'Buku') && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_buku" type="text" onChange={handlerInput} value={form.judul_buku} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Penerbit</label>
                                                <input className="form-control" name="penerbit_buku" type="text" onChange={handlerInput} value={form.penerbit_buku} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>NO.ISBN</label>
                                                <input className="form-control" name="no_isbn" type="text" onChange={handlerInput} value={form.no_isbn} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Tahun</label>
                                                <input className="form-control" name="tahun_buku" type="text" onChange={handlerInput} value={form.tahun_buku} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Jenis</label>
                                                <select className='form-control' name='jenis_buku' onChange={handlerInput} value={form.jenis_buku} >
                                                    <option hidden>pilih</option>
                                                    <option value="Monograf">Monograf</option>
                                                    <option value="Buku Ajar">Buku Ajar</option>
                                                </select>
                                            </div>
                                        </>
                                    )}

                                    {(form.jenis_pelaporan === 'HKI' || jenisPublikasi === 'HKI') && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_hki" type="text" onChange={handlerInput} value={form.judul_hki} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 1</label>
                                                <input className="form-control" name="pencipta_satu" type="text" onChange={handlerInput} value={form.pencipta_satu} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afiliasi</label>
                                                <input className="form-control" name="afiliasi" type="text" onChange={handlerInput} value={form.afiliasi} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 2</label>
                                                <input className="form-control" name="pencipta_dua" type="text" onChange={handlerInput} value={form.pencipta_dua} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afilias</label>
                                                <input className="form-control" name="afilias" type="text" onChange={handlerInput} value={form.afilias} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Bukti</label>
                                                <input className="form-control" name="bukti_hki" type="file" onChange={handleFileChange} />
                                                {list_detail_pelaporan_publikasi.bukti_hki && (
                                                    <a href={form.bukti_hki} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.bukti_hki}`}>
                                                        <i className="typcn typcn-download" /> unduh
                                                    </a>
                                                )}
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nomor Sertifikat</label>
                                                <input className="form-control" name="sertifikat_hki" type="text" onChange={handlerInput} />
                                            </div>
                                        </>
                                    )}


                                    {(form.jenis_pelaporan === 'Paten' || jenisPublikasi === 'Paten') && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_paten" type="text" onChange={handlerInput} value={form.judul_paten} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 1</label>
                                                <input className="form-control" name="pencipta_satu" type="text" onChange={handlerInput} value={form.pencipta_satu} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afiliasi</label>
                                                <input className="form-control" name="afiliasi" type="text" onChange={handlerInput} value={form.afiliasi} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nama Pencipta 2</label>
                                                <input className="form-control" name="pencipta_dua" type="text" onChange={handlerInput} value={form.pencipta_dua} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Afilias</label>
                                                <input className="form-control" name="afilias" type="text" onChange={handlerInput} value={form.afilias} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Bukti</label>
                                                <input className="form-control" name="bukti_paten" type="file" onChange={handleFileChange} />
                                                {list_detail_pelaporan_publikasi.bukti_paten && (
                                                    <a href={form.bukti_paten} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title={`${form.bukti_paten}`}>
                                                        <i className="typcn typcn-download" /> unduh
                                                    </a>
                                                )}
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Nomor Sertifikat</label>
                                                <input className="form-control" name="sertifikat_paten" type="text" value={form.sertifikat_paten} onChange={handlerInput} />
                                            </div>
                                        </>
                                    )}


                                    {(form.jenis_pelaporan === 'Seminar' || jenisPublikasi === 'Seminar') && (
                                        <>
                                            <div className="col-md-6 mb-3">
                                                <label>Judul</label>
                                                <input className="form-control" name="judul_seminar" type="text" onChange={handlerInput} value={form.judul_seminar} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Tempat</label>
                                                <input className="form-control" name="tempat_seminar" type="text" onChange={handlerInput} value={form.tempat_seminar} />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label>Penyelenggara</label>
                                                <input className="form-control" name="penyelenggara" type="text" onChange={handlerInput} value={form.penyelenggara} />
                                            </div>
                                            {/* <div className="col-md-6 mb-3">
                                                <label>Tahun</label>
                                                <input className="form-control" name="tahun_seminar" type="text" onChange={handlerInput} value={form.tahun} />
                                            </div> */}
                                            <div className="col-md-6 mb-3">
                                                <label>Peringkat</label>
                                                <select className='form-control' name='peringkat_seminar' onChange={handlerInput} value={form.peringkat_seminar} >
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
