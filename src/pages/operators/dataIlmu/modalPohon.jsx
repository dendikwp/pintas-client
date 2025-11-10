import React, { useEffect, useRef, useState } from 'react'

export default function ModalPohon({ detailRumpun, addPohonIllmu, dataRumpunIlmu, detailPohon, editPohonIlmu }) {
    const [items, setItems] = useState([""]);
    const [loading_list, setLoadingList] = useState(false)
    const [pohon_ilmu, setPohonIlmu] = useState("")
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
        if (detailPohon === null) {
            let data = {
                pohon_ilmu: items
            }
            let id_rumpun = detailRumpun.id_rumpun_ilmu
            if (items.length > 0) {
                setLoadingList(true)
                await addPohonIllmu(id_rumpun, data)
                await dataRumpunIlmu()
                setItems([""])
                setLoadingList(false)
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
                pohon_ilmu: pohon_ilmu
            }
            setLoadingList(true)
            await editPohonIlmu(detailPohon.id_pohon_ilmu, data)
            await dataRumpunIlmu()
            setPohonIlmu([""])
            setLoadingList(false)
            modal.current.click()
        }
    }

    useEffect(() => {
        if (detailPohon != null) {
            setPohonIlmu(detailPohon.pohon_ilmu)
        } else {
            setPohonIlmu("")
        }
    }, [detailPohon])


    return (
        <div
            className="modal fade bd-example-modal-xl"
            id="modal-pohon"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="mySmallModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-md">
                <div className="modal-content">
                    <div className="modal-header">
                        <h4 className="modal-title">Pohon Ilmu</h4>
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
                            {detailPohon == null ?
                                <>
                                    <label>Induk Rumpun Ilmu</label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={detailRumpun != null && detailRumpun.rumpun_ilmu}
                                        disabled
                                    />
                                    <br />
                                    {items.map((val, index) => (
                                        <div key={index} className='row'>
                                            <div className="col-sm-10 mb-1">
                                                <input
                                                    placeholder='Nama pohon ilmu...'
                                                    className="form-control"
                                                    type="text"
                                                    value={val}
                                                    onChange={(event) => handleChange(index, event)}
                                                    required
                                                />
                                            </div>
                                            <div className="col-sm-2 mb-1">
                                                <p align="right" style={{ margin: '0' }}>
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
                                            Tambah Pohon Ilmu
                                        </button>
                                        <button type="submit" className="btn btn-success btn-sm" disabled={loading_list}>
                                            {loading_list ? "Loading..." : "Simpan"}
                                        </button>
                                    </p>
                                </>
                                :
                                <>
                                    <label>Nama Pohon</label>
                                    <input
                                        className="form-control"
                                        type="text"
                                        value={pohon_ilmu}
                                        onChange={(e) => setPohonIlmu(e.target.value)}
                                        required
                                    />
                                    <p align="right" className="mt-4" style={{ margin: '0' }}>
                                        <button type="submit" className="btn btn-success btn-sm" disabled={loading_list}>
                                            {loading_list ? "Loading..." : " Simpan"}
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
