import React, { useEffect, useRef, useState } from 'react'

export default function ModalCabang({ detailPohon, detailCabang, dataRumpunIlmu, addCabangIllmu, editCabangIlmu }) {
    const [items, setItems] = useState([""]);
    const [loading_sub, setLoadingSub] = useState(false)
    const [cabang_ilmu, setCabangIlmu] = useState("")
    const modal = useRef()

    const handleChange = (index, event) => {
        const values = [...items];
        values[index] = event.target.value;
        setItems(values);
    };

    const handleAdd = () => {
        setItems([...items, ""]);
    };

    const handleRemove = (index) => {
        const values = [...items];
        values.splice(index, 1);
        setItems(values);
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (detailCabang === null) {
            let data = {
                cabang_ilmu: items
            }
            let id_pohon = detailPohon.id_pohon_ilmu
            if (items.length > 0) {
                setLoadingSub(true)
                await addCabangIllmu(id_pohon, data)
                await dataRumpunIlmu()
                setItems([""])
                setLoadingSub(false)
                modal.current.click()
            } else {
                swal({
                    title: "Data Kosong!",
                    text: "menutup jendela...",
                    icon: "info",
                    timer: 3000,
                    buttons: false,
                });
            }
        } else {
            let data = {
                cabang_ilmu: cabang_ilmu
            }
            setLoadingSub(true)
            await editCabangIlmu(detailCabang.id_cabang_ilmu, data)
            await dataRumpunIlmu()
            setCabangIlmu([""])
            setLoadingSub(false)
            modal.current.click()
        }
    }

    useEffect(() => {
        if (detailCabang != null) {
            setCabangIlmu(detailCabang.cabang_ilmu)
        } else {
            setCabangIlmu("")
        }
    }, [detailCabang])

    return (
        <div
            className="modal fade bd-example-modal-xl"
            id="modal-cabang"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="mySmallModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-md">
                <div className="modal-content">
                    <div className="modal-header">
                        <h4 className="modal-title">Cabang Ilmu</h4>
                        <button
                            type="button"
                            className="close"
                            data-dismiss="modal"
                            ref={modal}
                        >
                            &times;
                        </button>
                    </div>

                    <div className="modal-body">
                        <form onSubmit={handleSubmit}>
                            {detailCabang === null ?
                                <>
                                    <label>Induk Pohon Ilmu</label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={detailPohon != null && detailPohon.pohon_ilmu}
                                        disabled
                                    />
                                    <br />
                                    {items.map((val, index) => (
                                        <div key={index} className='row'>
                                            <div className="col-md-10 mb-1">
                                                <input
                                                    placeholder='Nama cabang ilmu...'
                                                    className="form-control"
                                                    type="text"
                                                    value={val}
                                                    onChange={(event) => handleChange(index, event)}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-2 mb-1">
                                                <p align="right" style={{ margin: 0 }}>
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleRemove(index)}
                                                    >
                                                        <i className="typcn typcn-minus" />
                                                    </button>
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <p align="right" className='mt-4' style={{ margin: '0' }}>
                                        <button
                                            type="button"
                                            className="btn btn-indigo btn-sm mr-2"
                                            onClick={handleAdd}
                                        >
                                            Tambah Cabang Ilmu
                                        </button>
                                        <button type="submit" className="btn btn-success btn-sm" disabled={loading_sub}>
                                            {loading_sub ? "Loading..." : "Simpan"}
                                        </button>
                                    </p>
                                </> :
                                <>
                                    <label>Nama Cabang Ilmu</label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={cabang_ilmu}
                                        onChange={(e) => setCabangIlmu(e.target.value)}
                                    />
                                    <br />
                                    <p align="right" className='mt-4' style={{ margin: '0' }}>
                                        <button type="submit" className="btn btn-success btn-sm" disabled={loading_sub}>
                                            {loading_sub ? "Loading..." : "Simpan"}
                                        </button>
                                    </p>
                                </>
                            }
                        </form>
                    </div>

                </div>
            </div>
        </div>
    )
}
