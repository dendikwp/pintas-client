import React, { Fragment, useEffect, useState } from 'react'
import HeaderOp from '../components/header'
import { isDosen, isOperator } from '../../../services/auth/validation';
import { usePenelitianDosen } from '../../../services/dosen/penelitian';
import { useParams } from 'react-router-dom';
import { addSeparator } from '../../../utils/separator';
import HeaderDosen from '../../dosen/components/header';
import { Authentication } from '../../../utils/authentication';
import { useMonitoring } from '../../../services/operator/monitoring';

export default function UploadSuratPenelitian() {

    let { id } = useParams();
    const { detailPenelitian, detail_penelitian, loading } = usePenelitianDosen()
    const { UnggahSuratPenelitian } = useMonitoring()
    const [tugasFile, setTugasFile] = useState(null);
    const [kontrakFile, setKontrakFile] = useState(null);
    const [form, setForm] = useState([])

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const fileType = name === 'surat_kontrak' ? 'kontrakFile' : name === 'surat_tugas' ? 'tugasFile' : null;
        if (fileType === 'kontrakFile') {
            setKontrakFile(files[0]);
        } else if (fileType === 'tugasFile') {
            setTugasFile(files[0]);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        try {
            const fetchFileFromURL = async (url, fileName) => {
                const response = await fetch(url);
                const blob = await response.blob();
                return new File([blob], fileName, { type: "application/pdf" });
            };

            let form_data = {
                ...form,
                id: detail_penelitian.id,
                nidn: detail_penelitian.nidn,
                surat_tugas: tugasFile,
                surat_kontrak: kontrakFile
            }

            const formData = new FormData();


            if (id) {
                const dataSuratTugas = await fetchFileFromURL(detail_penelitian.surat_tugas, "surat_tugas.pdf");
                formData.append("surat_tugas", dataSuratTugas);
            } else if (tugasFile) {
                formData.append("surat_tugas", tugasFile);
            }

            if (id) {
                const dataSuratKontrak = await fetchFileFromURL(detail_penelitian.surat_kontrak, "surat_kontrak.pdf");
                formData.append("surat_kontrak", dataSuratKontrak);
            } else if (kontrakFile) {
                formData.append("surat_kontrak", kontrakFile);
            }

            for (const key in form_data) {
                formData.append(key, form_data[key]);
            }
            console.log(form_data)
            await UnggahSuratPenelitian(formData)
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    };


    useEffect(() => {
        if (id != null) {
            detailPenelitian(id)
        }
    }, [id])


    return (
        <Fragment>
            {isOperator() ?
                <HeaderOp /> : isDosen() ? <HeaderDosen /> : null}
            {loading ? <div className="loader mt-5 mb-5"></div> :
                <div className="az-content az-content-dashboard">
                    <div className="container">
                        <div className="az-content-body">
                            <h2 className="az-dashboard-title mb-4">Upload Surat Tugas Untuk Penelitian <br /><hr />  {detail_penelitian.judul}.</h2>
                            <div className="row row-xl">
                                <div className="col-md-6 mb-3">
                                    <label>Surat Kontrak</label>
                                    <input type='file' className='form-control' name='surat_kontrak' onChange={handleFileChange}></input>
                                    {detail_penelitian.surat_kontrak && <a href={detail_penelitian.surat_kontrak} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title="">
                                        <i className="typcn typcn-eye" /> lihat
                                    </a>}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>Surat Tugas</label>
                                    <input type='file' className='form-control' name='surat_tugas' onChange={handleFileChange}></input>
                                    {detail_penelitian.surat_tugas && <a href={detail_penelitian.surat_tugas} target='_blank' className="btn btn-indigo btn-with-icon mb-4" title="">
                                        <i className="typcn typcn-eye" /> lihat
                                    </a>}
                                </div>
                                <div className="col-md-12 mb-3">
                                    <p align="right" style={{ marginBottom: 0 }}>
                                        <button className="btn btn-success btn-with-icon" type='submit' onClick={handleUpload}>
                                            <i className="typcn typcn-archive" /> Simpan
                                        </button>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </Fragment >
    )
}
