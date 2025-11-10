import React, { Fragment, useEffect, useState } from 'react'
import { isDosen } from '../../../../services/auth/validation';
import { usePenelitianDosen } from '../../../../services/dosen/penelitian'
import HeaderDosen from '../../components/header'
import { Authentication } from '../../../../utils/authentication';
import { addSeparator, removeSeparator } from '../../../../utils/separator';
import { useValidationPengajuan } from '../../../../services/validation';
import { useRumpunIlmu } from '../../../../services/operator/dataIlmu';
import { useParams } from 'react-router-dom';
import swal from "sweetalert";

const initialState = {
    judul: "",
    bidang_keilmuan: {
        rumpun: "",
        pohon: "",
        cabang: ""
    },
    bidang_fokus: "",
    pengusul: [],
    mahasiswa: [],
    nama_mitra: "",
    alamat_mitra: "",
    pendanaan: "",
    tahun_luaran: "",
    kategori_luaran: "",
    status_luaran: "",
    target_jurnal: "",
    anggaran: "",
    proposal: "",
    pernyataan: "",
    mitra_internasional: ""
}

export default function PenelitianUsulanBaru() {
    let { id } = useParams();
    const { detailPenelitian, addPenelitianInternal, editPenelitianInternal, dropdownDosen, detail_penelitian, list_dosen, loading } = usePenelitianDosen()
    const { dataRumpunIlmu, list_rumpunilmu } = useRumpunIlmu();
    const [form, setForm] = useState(initialState)
    const [proposalFile, setFileProposal] = useState(null);
    const [pernyataanFile, setFilePernyataan] = useState(null);
    const [mitraFile, setFileMitra] = useState(null);
    const [itemsDosen, setItemsDosen] = useState([
        {
            status_pengusul: '',
            nidn: '',
            nama_dosen: '',
            jurusan: '',
            afiliasi: ''
        }
    ]);
    const [itemsMahasiswa, setItemsMahasiswa] = useState([]);
    const [itemsAnggaran, setItemsAnggaran] = useState([
        {
            komponen: '',
            item: '',
            satuan: '',
            volume: 0,
            harsat: 0,
            total: 0
        }
    ]);
    const [validasiPengajuan, setvalidasiPengajuan] = useState({ status: false, message: "" })
    const [listPohonIlmu, setListPohonIlmu] = useState([])
    const [listCabangIlmu, setListCabangIlmu] = useState([])

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };

    const addInputDosen = () => {
        setItemsDosen([
            ...itemsDosen,
            {
                status_pengusul: '',
                nidn: '',
                nama_dosen: '',
                afiliasi: ''
            }
        ]);
    };

    const addInputMahsiswa = () => {
        setItemsMahasiswa([
            ...itemsMahasiswa,
            {
                nim: '',
                nama_mahasiswa: ''
            }
        ]);
    };

    const addInputAnggaran = () => {
        setItemsAnggaran([...itemsAnggaran, { jenis: '', komponen: '', item: '', satuan: '', volume: '', harsat: '', total: 0 }]);
    };

    const removeInputDosen = (index) => {
        const newItems = [...itemsDosen];
        newItems.splice(index, 1);
        setItemsDosen(newItems);
    };

    const removeInputMahasiswa = (index) => {
        const newItems = [...itemsMahasiswa];
        newItems.splice(index, 1);
        setItemsMahasiswa(newItems);
    };

    const removeInputAnggaran = (index) => {
        const newItems = [...itemsAnggaran];
        newItems.splice(index, 1);
        setItemsAnggaran(newItems);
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

    const handleInputMahasiswa = (index, event) => {
        const { name, value } = event.target;
        const newItems = [...itemsMahasiswa];
        newItems[index][name] = value;
        setItemsMahasiswa(newItems);
    };

    const handleInputChangeAnggaran = (index, event) => {
        const { name, value } = event.target;

        setItemsAnggaran(prevItems => {
            const newItems = [...prevItems];

            newItems[index] = {
                ...newItems[index],
                [name]: name === "harsat" ? removeSeparator(value) || 0 : value,
            };

            if (name === "volume" || name === "harsat") {
                newItems[index]["total"] = parseInt(newItems[index]["volume"] || 0) * parseInt(newItems[index]["harsat"] || 0);
            }

            return newItems;
        });
    };

    const countTotal = () => {
        return itemsAnggaran.reduce((acc, item) => acc + (parseInt(item.total) || 0), 0);
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const fileType = name === 'proposal' ? 'proposalFile' : name === 'pernyataan' ? 'pernyataanFile' : name === 'mitra_internasional' ? 'mitraFile' : null;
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

        if (fileType === 'proposalFile') {
            setFileProposal(files[0]);
        } else if (fileType === 'pernyataanFile') {
            setFilePernyataan(files[0]);
        } else if (fileType === 'mitraFile') {
            setFileMitra(files[0]);
        }
    };

    const handleRumpun = (e) => {
        if (e.target.value !== '') {
            const data = JSON.parse(e.target.value);
            setListPohonIlmu(data.data_pohon_ilmu);
            setListCabangIlmu([]);
            setForm({
                ...form,
                bidang_keilmuan: {
                    ...form.bidang_keilmuan,
                    rumpun: data.rumpun_ilmu,
                    pohon: '',
                    cabang: ''
                },
            });
        } else {
            setForm({
                ...form,
                bidang_keilmuan: {
                    rumpun: '',
                    pohon: '',
                    cabang: ''
                },
            });
            setListPohonIlmu([]);
            setListCabangIlmu([]);
        }
    };

    const handlePohon = (e) => {
        if (e.target.value != '') {
            let data = JSON.parse(e.target.value)
            setListCabangIlmu(data.data_cabang_ilmu)
            setForm({
                ...form,
                bidang_keilmuan: {
                    ...form.bidang_keilmuan,
                    pohon: data.pohon_ilmu
                }
            })
        } else {
            setForm({
                ...form,
                bidang_keilmuan: {
                    ...form.bidang_keilmuan,
                    pohon: '',
                    cabang: ''
                }
            })
            setListCabangIlmu([])
        }
    }

    const handleCabang = (e) => {
        setForm({
            ...form,
            bidang_keilmuan: {
                ...form.bidang_keilmuan,
                cabang: e.target.value
            }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const fetchFileFromURL = async (url, fileName) => {
                const response = await fetch(url);
                const blob = await response.blob();
                return new File([blob], fileName, { type: "application/pdf" });
            };

            const formattedAnggaran = itemsAnggaran.map(item => ({
                komponen: item.komponen || "",
                item: item.item || "",
                satuan: item.satuan || "",
                volume: item.volume || 0,
                harga_satuan: item.harsat !== undefined && item.harsat !== "" ? item.harsat : (item.harga_satuan || 0),
                total: item.total !== undefined ? item.total : (parseInt(item.volume || 0) * parseInt(item.harsat || item.harga_satuan || 0))
            }));

            let form_data = {
                judul: form.judul,
                bidang_fokus: form.bidang_fokus,
                nama_mitra: form.nama_mitra,
                alamat_mitra: form.alamat_mitra,
                pendanaan: form.pendanaan,
                tahun_luaran: form.tahun_luaran,
                kategori_luaran: form.kategori_luaran,
                target_jurnal: form.target_jurnal,
                status_luaran: form.status_luaran,
                idUser: Authentication().id,
                nidn: Authentication().nidn,
                pengusul: JSON.stringify(itemsDosen),
                mahasiswa: JSON.stringify(itemsMahasiswa),
                anggaran: JSON.stringify(formattedAnggaran),
                proposal: proposalFile,
                pernyataan: pernyataanFile,
                mitra_internasional: mitraFile,
                bidang_keilmuan: form.bidang_keilmuan !== '' ? JSON.stringify(form.bidang_keilmuan) : ''
            }

            const formData = new FormData();

            if (id) {
                const dataProposalFile = await fetchFileFromURL(detail_penelitian.proposal, "proposal.pdf");
                formData.append("proposal", dataProposalFile);
            } else if (proposalFile) {
                formData.append("proposal", proposalFile);
            }

            if (id) {
                const dataPernayataanFile = await fetchFileFromURL(detail_penelitian.pernyataan, "pernyataan.pdf");
                formData.append("pernyataan", dataPernayataanFile);
            } else if (pernyataanFile) {
                formData.append("pernyataan", pernyataanFile);
            }

            if (id && (localStorage.getItem('dummyMitra') === null)) {
                const dataMitraFile = await fetchFileFromURL(detail_penelitian.mitra_internasional, "mitra_internasional.pdf");
                formData.append("mitra_internasional", dataMitraFile);
            } else if (mitraFile) {
                formData.append("mitra_internasional", mitraFile);
            }


            for (const key in form_data) {
                formData.append(key, form_data[key]);
            }

            console.log(form_data);

            if (id) {
                if (proposalFile || pernyataanFile || mitraFile) {
                    await editPenelitianInternal(formData, id)
                } else {
                    if (proposalFile === 'proposal' || pernyataanFile === 'pernyartaan' || mitraFile === 'mitra_internasional') {
                        swal({
                            title: "Gagal mengirim data",
                            text: "File belum sesuai",
                            icon: "error",
                            timer: 3000,
                            buttons: false,
                        });
                        return;
                    }
                    await editPenelitianInternal(formData, id)
                }
            } else {
                if (proposalFile || pernyataanFile || mitraFile) {
                    await addPenelitianInternal(formData, id)
                } else {
                    if (proposalFile === 'proposal' || pernyataanFile === 'pernyataan' || mitraFile === 'mitra_internasional') {
                        swal({
                            title: "Gagal mengirim data",
                            text: "File belum sesuai",
                            icon: "error",
                            timer: 3000,
                            buttons: false,
                        });
                        return;
                    }
                    await addPenelitianInternal(formData)
                }
            }
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };

    useEffect(() => {
        if (id != null) {
            detailPenelitian(id).then(res => {
                setForm({
                    ...res.data,
                });
            });
        }
    }, [id]);

    useEffect(() => {
        if (detail_penelitian) {
            setForm(detail_penelitian || []);
        }
    }, [detail_penelitian]);

    useEffect(() => {
        if (detail_penelitian) {
            setForm(detail_penelitian || []);
            const anggotaList = detail_penelitian?.pengusul || [];
            setItemsDosen(anggotaList);
        }
    }, [detail_penelitian]);

    useEffect(() => {
        if (detail_penelitian) {
            setForm(detail_penelitian || []);
            const mahasiswaList = detail_penelitian?.mahasiswa || [];
            setItemsMahasiswa(mahasiswaList);
        }
    }, [detail_penelitian]);

    useEffect(() => {
        if (detail_penelitian) {
            setForm(detail_penelitian || []);

            const anggaranList = detail_penelitian?.anggaran?.map(item => ({
                komponen: item.komponen || "",
                item: item.item || "",
                satuan: item.satuan || "",
                volume: item.volume || 0,
                harga_satuan: item.harga_satuan || item.harsat || 0,
                total: item.total || (parseInt(item.volume || 0) * parseInt(item.harga_satuan || item.harsat || 0))
            })) || [];

            setItemsAnggaran(anggaranList);
        }
    }, [detail_penelitian]);

    useEffect(() => {
        dropdownDosen()
    }, [])

    useEffect(() => {
        async function getValidation() {
            const res = await useValidationPengajuan(Authentication().nidn, "penelitian")
            setvalidasiPengajuan(res)
            if (res.status === false && !id) {
                swal({
                    title: "Peringatan",
                    text: res.message,
                    icon: "warning",
                    buttons: "OK",
                    dangerMode: true,
                }).then(() => {
                    window.location.href = "/list-penelitian";
                });
            }
        }
        getValidation()
    }, [])

    useEffect(() => {
        async function getData() {
            await dataRumpunIlmu();

            if (form.bidang_keilmuan.rumpun) {
                const selectedRumpun = list_rumpunilmu.find(item => item.rumpun_ilmu === form.bidang_keilmuan.rumpun);

                if (selectedRumpun) {
                    setListPohonIlmu(selectedRumpun.data_pohon_ilmu);

                    const selectedPohon = selectedRumpun.data_pohon_ilmu.find(pohon => pohon.pohon_ilmu === form.bidang_keilmuan.pohon);
                    if (selectedPohon) {
                        setListCabangIlmu(selectedPohon.data_cabang_ilmu);
                    }
                }
            }
        }

        getData();
    }, [form.bidang_keilmuan]);

    if (isDosen()) {
        return (
            <Fragment>
                <HeaderDosen />
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <form onSubmit={handleSubmit}>
                            <div className="az-content-body">
                                <h2 className="az-dashboard-title mb-3">Usulan Baru Penelitian.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-12 mb-3">
                                        <label>Judul<span style={{ color: 'red' }}>*</span>.</label>
                                        <input className="form-control" name="judul" value={form.judul} onChange={handlerInput} type="text" required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Rumpun Ilmu<span style={{ color: 'red' }}>*</span>.</label>
                                        <select
                                            className="form-control"
                                            onChange={handleRumpun}
                                            value={form.bidang_keilmuan && form.bidang_keilmuan.rumpun
                                                ? JSON.stringify(list_rumpunilmu.find(item => item.rumpun_ilmu === form.bidang_keilmuan.rumpun))
                                                : ''}
                                        >
                                            <option value="">- pilih -</option>
                                            {list_rumpunilmu.map((list, i) => (
                                                <option key={i} value={JSON.stringify(list)}>{list.rumpun_ilmu}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Pohon Ilmu<span style={{ color: 'red' }}>*</span>.</label>
                                        <select
                                            className="form-control"
                                            onChange={handlePohon}
                                            value={form.bidang_keilmuan && form.bidang_keilmuan.pohon
                                                ? JSON.stringify(listPohonIlmu.find(item => item.pohon_ilmu === form.bidang_keilmuan.pohon))
                                                : ''}
                                        >
                                            <option value="">- pilih -</option>
                                            {listPohonIlmu.map((list, i) => (
                                                <option key={i} value={JSON.stringify(list)}>{list.pohon_ilmu}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Cabang Ilmu<span style={{ color: 'red' }}>*</span>.</label>
                                        <select
                                            className="form-control"
                                            onChange={handleCabang}
                                            value={form.bidang_keilmuan && form.bidang_keilmuan.cabang
                                                ? form.bidang_keilmuan.cabang
                                                : ''}
                                        >
                                            <option value="">- pilih -</option>
                                            {listCabangIlmu.map((list, i) => (
                                                <option key={i} value={list.cabang_ilmu}>{list.cabang_ilmu}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Bidang Fokus Penelitian<span style={{ color: 'red' }}>*</span>.</label>
                                        <select className='form-control' name="bidang_fokus" value={form.bidang_fokus} onChange={handlerInput} required>
                                            <option value="">- pilih -</option>
                                            <option value="Teknologi Informasi dan Komunikasi">Teknologi Informasi dan Komunikasi</option>
                                            <option value="Sosial Humaniora dan Seni Budaya">Sosial Humaniora dan Seni Budaya</option>
                                            <option value="Pendidikan">Pendidikan</option>
                                        </select>
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-3">Identitas Pengusul<span style={{ color: 'red' }}>*</span>.</h2>
                                <div className="row">
                                    <div className="col-md-12">
                                        <button type="button" className="btn btn-indigo btn-sm mb-3" onClick={addInputDosen}>
                                            <i className="typcn typcn-plus" /> Tambah Pengusul
                                        </button>
                                        <div>
                                            <label>Ketua Pengusul</label>
                                            <div className='row'>
                                                <div className='col-md-2 mb-2'>
                                                    <input type='text' className='form-control' value="Ketua Pengusul" disabled />
                                                </div>
                                                <div className='col-md-2 mb-2'>
                                                    <input type='text' className='form-control' value={Authentication().nidn} disabled />
                                                </div>
                                                <div className='col-md-4 mb-2'>
                                                    <input type='text' className='form-control' value={Authentication().nama} disabled />
                                                </div>
                                            </div>
                                        </div>
                                        {itemsDosen.map((item, index) => (
                                            <div key={index}>
                                                <label>Anggota Pengusul {index + 1}</label>
                                                <div className='row'>
                                                    <div className='col-md-2 mb-2'>
                                                        <select className='form-control'
                                                            name="status_pengusul"
                                                            onChange={(event) => handleInputDosen(index, event)}
                                                            key={item.status_pengusul}
                                                            defaultValue={item.status_pengusul}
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
                                                    <div className='col-md-4 mb-2'>
                                                        <input
                                                            className="form-control"
                                                            name="nama_dosen"
                                                            value={item.nama_dosen || ""}
                                                            onChange={(event) => handleInputDosen(index, event)}
                                                            placeholder="nama dosen"
                                                            type="text"
                                                            required />
                                                    </div>
                                                    <div className='col-md-2 mb-2'>
                                                        <select
                                                            className="form-control"
                                                            name="jurusan"
                                                            value={item.jurusan || ""}
                                                            onChange={(event) => handleInputDosen(index, event)}
                                                            placeholder="Jurusan"
                                                            required>
                                                            <option value="">Pilih Jurusan</option>
                                                            <option value="Teknik Informatika">Teknik Informatika</option>
                                                            <option value="Sistem Komputer">Sistem Komputer</option>
                                                            <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
                                                            <option value="Akuntansi">Akuntansi</option>
                                                            <option value="Manajemen">Manajemen</option>
                                                        </select>
                                                    </div>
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
                                    <div className="col-md-12">
                                        <button type="button" className="btn btn-indigo btn-sm mt-3 mb-3" onClick={addInputMahsiswa}>
                                            <i className="typcn typcn-plus" /> Tambah Mahasiswa
                                        </button>
                                        {itemsMahasiswa.map((item, index) => (
                                            <div key={index} >
                                                <label>Mahasiswa {index + 1}</label>
                                                <div className='row'>
                                                    <div className='col-md-3 mb-2'>
                                                        <input
                                                            className="form-control"
                                                            onChange={(event) => handleInputMahasiswa(index, event)}
                                                            name="nim"
                                                            placeholder="NIM"
                                                            value={item.nim || ""}
                                                            readOnly={false}
                                                            required />
                                                    </div>
                                                    <div className={itemsMahasiswa.length > 0 ? 'col-sm-7 mb-2' : 'col-sm-9 mb-2'}>
                                                        <input
                                                            className="form-control"
                                                            name="nama_mahasiswa"
                                                            onChange={(event) => handleInputMahasiswa(index, event)}
                                                            placeholder="nama mahasiswa"
                                                            type="text"
                                                            value={item.nama_mahasiswa || ""}
                                                            readOnly={false}
                                                            required />
                                                    </div>
                                                    {itemsMahasiswa.length > 0 && (
                                                        <div className="col-md-2 mb-2">
                                                            <p align="right">
                                                                <button type="button" className="btn btn-danger btn-sm" onClick={() => removeInputMahasiswa(index)}>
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
                                <h2 className="az-dashboard-title mt-3 mb-3">Identitas Mitra Penelitian.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-6 mb-3">
                                        <label>Nama Mitra</label>
                                        <input className="form-control" name="nama_mitra" value={form.nama_mitra} onChange={handlerInput} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Alamat Mitra</label>
                                        <input className="form-control" name="alamat_mitra" value={form.alamat_mitra} onChange={handlerInput} type="text" />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Pendanaan</label>
                                        <input className="form-control" name="pendanaan" value={form.pendanaan} onChange={handlerInput} type="text" />
                                    </div>
                                </div>
                                <h2 className="az-dashboard-title mt-3 mb-3">Luaran dan Target Pencapaian<span style={{ color: 'red' }}>*</span>.</h2>
                                <div className="row row-xl">
                                    <div className="col-md-6 mb-3">
                                        <label>Tahun</label>
                                        <input className="form-control" name="tahun_luaran" value={form.tahun_luaran} onChange={handlerInput} type="number" required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Kategori Luaran</label>
                                        <select className='form-control' name="kategori_luaran" value={form.kategori_luaran} onChange={handlerInput} required>
                                            <option value="">- pilih -</option>
                                            <option value="Jurnal Internasional Berputasi Q1 – Q2">Jurnal Internasional Berputasi Q1 – Q2</option>
                                            <option value="Jurnal Internasional Berputasi Q3 – Q4">Jurnal Internasional Berputasi Q3 – Q4</option>
                                            <option value="Jurnal Internasional">Jurnal Internasional</option>
                                            <option value="Jurnal Nasional S1 – S2">Jurnal Nasional S1 – S2</option>
                                            <option value="Jurnal Nasional S3 – S4">Jurnal Nasional S3 – S4</option>
                                            <option value="Jurnal Nasional S5 – S6">Jurnal Nasional S5 – S6</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Target Status Luaran</label>
                                        <select className='form-control' name="status_luaran" value={form.status_luaran} onChange={handlerInput} required>
                                            <option value="">- pilih -</option>
                                            <option value="Accept">Accept</option>
                                            <option value="Published">Published</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label>Target Jurnal</label>
                                        <input className="form-control" name="target_jurnal" value={form.target_jurnal} onChange={handlerInput} type="text" required />
                                    </div>
                                </div>
                                <div>
                                    <h2 className="az-dashboard-title mt-3 mb-3">Anggaran <span style={{ color: 'red' }}>*</span>.</h2>
                                    <button className="btn btn-indigo btn-sm mb-3" type="button" onClick={addInputAnggaran}>
                                        <i className="typcn typcn-plus" /> Tambah Anggaran
                                    </button>
                                    <div className="table-responsive">
                                        <table className="table table-hover" >
                                            <thead>
                                                <tr>
                                                    <th width="20%">Keterangan</th>
                                                    <th width="25%">Item</th>
                                                    <th width="15%">Satuan</th>
                                                    <th width="10%">Volume</th>
                                                    <th width="15%">Harga Satuan</th>
                                                    <th width="15%">Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {itemsAnggaran.map((item, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <textarea
                                                                className='form-control'
                                                                name="komponen"
                                                                defaultValue={item.komponen || ""}
                                                                onChange={(event) => handleInputChangeAnggaran(index, event)}
                                                                readOnly={false}
                                                                required
                                                            />
                                                        </td>
                                                        <td>
                                                            <textarea
                                                                className='form-control'
                                                                name="item"
                                                                defaultValue={item.item || ""}
                                                                onChange={(event) => handleInputChangeAnggaran(index, event)}
                                                                readOnly={false}
                                                                required
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                className='form-control'
                                                                type="text"
                                                                name="satuan"
                                                                defaultValue={item.satuan || ""}
                                                                onChange={(event) => handleInputChangeAnggaran(index, event)}
                                                                readOnly={false}
                                                                required
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                className='form-control'
                                                                type="text"
                                                                name="volume"
                                                                defaultValue={item.volume || ""}
                                                                onChange={(event) => handleInputChangeAnggaran(index, event)}
                                                                readOnly={false}
                                                                required
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                className='form-control'
                                                                type="text"
                                                                name="harsat"
                                                                defaultValue={addSeparator(item.harsat || item.harga_satuan || "")}
                                                                onChange={(event) => handleInputChangeAnggaran(index, event)}
                                                                readOnly={false}
                                                                required
                                                            />
                                                        </td>
                                                        <td>
                                                            {addSeparator(item.total)}
                                                        </td>
                                                        {itemsAnggaran.length > 1 && (
                                                            <td width="5%">
                                                                <button className="btn btn-danger btn-sm mb-3" type="button" onClick={() => removeInputAnggaran(index)}>
                                                                    <i className="typcn typcn-minus" />
                                                                </button>
                                                            </td>
                                                        )}
                                                    </tr>
                                                ))}
                                            </tbody>
                                            <tfoot>
                                                <tr>
                                                    <th width="20%" colSpan={4}>Keterangan</th>
                                                    <th width="15%">Sub Total</th>
                                                    <th width="15%">
                                                        {addSeparator(countTotal())}
                                                    </th>
                                                </tr>
                                            </tfoot>
                                        </table>
                                    </div>
                                </div>
                                <div className='mb-2'>
                                    <div className="row">
                                        <div className="col-md-4">
                                            <h2 className="az-dashboard-title mt-3 mb-3">Upload Proposal<span style={{ color: 'red' }}>*</span>.</h2>
                                            <a href="/download/TEMPLATE PROPOSAL PENELITIAN INTERNAL.docx" style={{ marginBottom: 5, color: '#1C273C' }}> <i className="typcn typcn-download" /> Unduh Template Proposal</a>
                                            <input className="form-control" name="proposal" onChange={handleFileChange} type="file" />
                                            {form.proposal && (
                                                <a href={form.proposal} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh proposal'>
                                                    <i className="typcn typcn-attachment-outline" /> Proposal
                                                </a>
                                            )}
                                        </div>
                                        <div className="col-md-4">
                                            <h2 className="az-dashboard-title mt-3 mb-3">Upload Pernyataan Kesanggupan<span style={{ color: 'red' }}>*</span>.</h2>
                                            <a href="/download/SURAT PERNYATAAN KETUA PENELITIAN.docx" style={{ marginBottom: 5, color: '#1C273C' }}><i className="typcn typcn-download" /> Unduh Template Pernyataan Kesanggupan</a>
                                            <input className="form-control" name="pernyataan" onChange={handleFileChange} type="file" />
                                            {form.pernyataan && (
                                                <a href={form.pernyataan} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh surat pernyataan kesanggupan'>
                                                    <i className="typcn typcn-attachment-outline" /> Pernyataan Kesanggupan
                                                </a>
                                            )}
                                        </div>
                                        <div className="col-md-4">
                                            <h2 className="az-dashboard-title mt-3 mb-3">Upload Pernyataan Mitra Internasional.</h2>
                                            {id && (
                                                <p style={{ color: 'black' }}>Pastikan untuk menggungah kembali file Mitra Internasional jika dibutuhkan, disaat setiap melakukan proses update data</p>
                                            )}
                                            <a href="/download/TEMPLATE SURAT PERNYATAAN INTERNASIONAL PENELITIAN.docx" style={{ marginBottom: 5, color: '#1C273C' }}><i className="typcn typcn-download" /> Unduh Template Pernyataan Mitra Internasional</a>
                                            <input className="form-control" name="mitra_internasional" onChange={handleFileChange} type="file" />
                                            {form.mitra_internasional && (
                                                <a href={form.mitra_internasional} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title='unduh surat pernyataan mitra internasional'>
                                                    <i className="typcn typcn-attachment-outline" /> Pernyataan Mitra Internasional
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <p align="right">
                                    <button className="btn btn-success btn-with-icon mb-4" type='submit' disabled={loading}>
                                        <i className="typcn typcn-archive" /> {loading ? "Loading..." : "Simpan dan Ajukan"}
                                    </button>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </Fragment >
        )
    }
}