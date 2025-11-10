import React, { Fragment, useRef, useState } from 'react'

export default function ProposalPengabdian({ postPengabdian, list_questions, loading_question, modal_data }) {
    const modal = useRef(null)
    const [skor, setSkor] = useState([])
    const [loading_props, setloading_props] = useState(false)
    const [form, setForm] = useState("")

    const handlerInput = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });
    };

    function handlerSkor(index, event) {
        const values = [...skor];
        values[index] = parseFloat(event.target.value);
        setSkor(values);
    }

    const handlerSubmit = async (e) => {
        e.preventDefault();
        let sum_skor = 0;
        skor.forEach(num => {
            sum_skor += num;
        })
        let data = {
            id: modal_data.id,
            nilai: sum_skor,
            komentar: form.komentar
        }
        setloading_props(true)
        await postPengabdian(modal_data.id_reviewer, data, modal_data.filter, modal_data.status_reviewer)
        modal.current.click();
        setloading_props(false)
    }

    return (
        <div
            id="reviewer-proposal-pengabdian"
            className="modal bd-example-modal-lg"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="myLargeModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <form onSubmit={handlerSubmit}>
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">
                                Penilaian Proposal Pengabdian
                            </h5>
                            <br />
                            <button
                                type="button"
                                className="close"
                                data-dismiss="modal"
                                aria-label="Close"
                                ref={modal}
                            >
                                <span aria-hidden="true">×</span>
                            </button>
                        </div>
                        <div className="modal-body">
                            {loading_question ? <div className="loader mt-5 mb-5"></div> :
                                <Fragment>
                                    {
                                        list_questions.map((list, i) => {
                                            return (
                                                <Fragment key={i}>
                                                    <div className="row">
                                                        <div className="col-md-12">
                                                            <p>
                                                                <b>{i + 1}. {list.kriteria}</b>
                                                            </p>
                                                            <select className='form-control' name="rumusan_masalah" onChange={(event) => handlerSkor(i, event)} required>
                                                                <option hidden>pilih skor</option>
                                                                {list.penilaian.map((list_skor, x) => {
                                                                    return (
                                                                        <option value={list_skor.nilai} key={x}>{list_skor.skor} - {list_skor.keterangan}</option>
                                                                    )
                                                                })}
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <hr />
                                                </Fragment>
                                            )
                                        })
                                    }
                                        <div className="row">
                                            <div className="col-md-12">
                                                <textarea
                                                    className="form-control"
                                                    rows="3"
                                                    name="komentar"
                                                    placeholder="Beri Komentar ..."
                                                    onChange={handlerInput}
                                                ></textarea>
                                            </div>
                                        </div>
                                    <hr />
                                </Fragment>
                            }
                            <p align="right" style={{ margin: 0 }}>
                                <button type="submit" className="btn btn-success btn-sm" disabled={loading_props}>
                                    {loading_props ? "Loading..." : "Simpan"}
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
