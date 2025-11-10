import React, { useEffect, useRef, useState } from 'react'

export default function ModalRumpun({ detailRumpun, addRumpunIllmu, editRumpunIlmu, dataRumpunIlmu }) {
    const [loading_rumpun, setLoadingRumpun] = useState(false);
    const [rumpun_ilmu, setRumpunIlmu] = useState("")
    const modal = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (detailRumpun === null) {
            let data = {
                rumpun_ilmu: rumpun_ilmu
            }
            setLoadingRumpun(true)
            await addRumpunIllmu(data)
            await dataRumpunIlmu()
            setRumpunIlmu([""])
            setLoadingRumpun(false)
            modal.current.click()
        } else {
            let data = {
                rumpun_ilmu: rumpun_ilmu
            }
            setLoadingRumpun(true)
            await editRumpunIlmu(detailRumpun.id_rumpun_ilmu, data)
            await dataRumpunIlmu()
            setRumpunIlmu([""])
            setLoadingRumpun(false)
            modal.current.click()
        }
    }

    useEffect(() => {
        if (detailRumpun != null) {
            setRumpunIlmu(detailRumpun.rumpun_ilmu)
        } else {
            setRumpunIlmu("")
        }
    }, [detailRumpun])

    return (
        <div
            className="modal fade bd-example-modal-xl"
            id="modal-rumpun"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="mySmallModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-md">
                <div className="modal-content">
                    <div className="modal-header">
                        <h4 className="modal-title">Rumpun Ilmu</h4>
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
                            <label>Nama Rumpun</label>
                            <input
                                className="form-control"
                                type="text"
                                name="rumpun_ilmu"
                                value={rumpun_ilmu}
                                onChange={(e) => setRumpunIlmu(e.target.value)}
                                required
                            />
                            <p align="right" className="mt-4" style={{ margin: '0' }}>
                                <button type="submit" className="btn btn-success btn-sm" disabled={loading_rumpun}>
                                    {loading_rumpun ? "Loading..." : " Simpan"}
                                </button>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
