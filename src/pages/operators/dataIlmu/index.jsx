import React, { Fragment, useEffect, useState } from "react";
import HeaderOp from "../components/header";
import { useRumpunIlmu } from "../../../services/operator/dataIlmu";
import ModalRumpun from "./modalRumpun";
import ModalPohon from "./modalPohon";
import ModalCabang from "./modalCabang";

export default function DataIlmu() {
  const { dataRumpunIlmu, addRumpunIllmu, editRumpunIlmu, deleteRumpunIlmu, addPohonIllmu, editPohonIlmu, deletePohonIlmu, addCabangIllmu, editCabangIlmu, deleteCabangIlmu, list_rumpunilmu } = useRumpunIlmu();
  const [detailRumpun, setDetailRumpun] = useState(null);
  const [detailPohon, setDetailPohon] = useState(null);
  const [detailCabang, setDetailCabang] = useState(null);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getData() {
      await dataRumpunIlmu()
      setLoading(false)
    }

    getData()
  }, [])

  const handleDelete = async (id, type) => {
    if (type === "list") {
      await deletePohonIlmu(id)
    } else if (type === "group") {
      await deleteRumpunIlmu(id)
    } else if (type === "sub") {
      await deleteCabangIlmu(id)
    }
  }

  return (
    <Fragment>
      <HeaderOp />
      <div className="az-content az-content-dashboard">
        <div className="container">
          <div className="az-content-body">
            <h2 className="az-dashboard-title mb-4">Data Ilmu.</h2>
            {loading ? <div className="loader mt-5 mb-5"></div> :
              <Fragment>
                <button
                  className="btn btn-indigo mb-4"
                  data-toggle="modal"
                  data-target="#modal-rumpun"
                  onClick={() => setDetailRumpun(null)}
                >
                  <i className="bi-clipboard-plus" /> &nbsp; Tambah Rumpun
                </button>
                <ul className="nav__list">
                  {!loading && list_rumpunilmu.length < 1 ?
                    <h4 className="text-center mt-2">Tidak Ada Data.</h4>
                    :
                    <Fragment>
                      {!loading && list_rumpunilmu.map((group, i) => {
                        return (
                          <li className="li-group" key={i}>
                            <span className="btn-edit-group typcn typcn-pencil mr-3" onClick={() => setDetailRumpun(group)} data-toggle="modal" data-target="#modal-rumpun"></span>
                            <span className="btn-delete-group typcn typcn-trash mr-3" onClick={() => handleDelete(group.id_rumpun_ilmu, "group")}></span>
                            <span className="btn-plus-group typcn typcn-plus mr-3" onClick={() => (setDetailRumpun(group), setDetailPohon(null))} data-toggle="modal" data-target="#modal-pohon" title="tambah pohon ilmu"></span>
                            <input id={"group" + group.id_rumpun_ilmu} type="checkbox" hidden />
                            <label htmlFor={"group" + group.id_rumpun_ilmu} className="label-group"><span className="fa fa-asterisk" />&nbsp;&nbsp;{group.rumpun_ilmu}</label>
                            <ul className="group-list">
                              {group.data_pohon_ilmu.length < 1 ?
                                <li><p className="text-center">Tidak ada data.</p></li>
                                :
                                <Fragment>
                                  {
                                    group.data_pohon_ilmu.map((list, i2) => {
                                      return (
                                        <li key={i2} className="mt-1 mb-2">
                                          <span className="btn-edit-list typcn typcn-pencil" onClick={() => setDetailPohon(list)} data-toggle="modal" data-target="#modal-pohon" title="edit pohon ilmu"></span>
                                          <span className="btn-delete-list typcn typcn-trash mr-3" onClick={() => handleDelete(list.id_pohon_ilmu, "list")}></span>
                                          <span className="btn-plus-list typcn typcn-plus mr-3" onClick={() => (setDetailPohon(list), setDetailCabang(null))} data-toggle="modal" data-target="#modal-cabang" title="tambah cabang ilmu"></span>
                                          <input id={"list" + list.id_pohon_ilmu} type="checkbox" hidden />
                                          <label htmlFor={"list" + list.id_pohon_ilmu} className="label-list"><span className="fa fa-leaf" />&nbsp;&nbsp;{list.pohon_ilmu}</label>
                                          <ul className="sub-group-list">
                                            {list.data_cabang_ilmu.length < 1 ?
                                              <li><p className="ml-1">Tidak ada data.</p></li>
                                              :
                                              <Fragment>
                                                {list.data_cabang_ilmu.map((sub, i3) => {
                                                  return (
                                                    <li className="li-sub" key={i3}>
                                                      <span className="btn-delete-sub typcn typcn-trash" onClick={() => handleDelete(sub.id_cabang_ilmu, "sub")}></span>
                                                      <span className="btn-edit-sub typcn typcn-pencil mr-3" onClick={() => setDetailCabang(sub)} data-toggle="modal" data-target="#modal-cabang" title="edit cabang ilmu"></span>
                                                      <span className="typcn typcn-flow-merge" />&nbsp;&nbsp;{sub.cabang_ilmu}
                                                    </li>
                                                  )
                                                })}
                                              </Fragment>
                                            }
                                          </ul>
                                        </li>
                                      )
                                    })
                                  }
                                </Fragment>
                              }
                            </ul>
                          </li>
                        )
                      })}
                    </Fragment>
                  }

                </ul>
              </Fragment>
            }
          </div>
        </div>
      </div>
      <ModalRumpun
        detailRumpun={detailRumpun}
        addRumpunIllmu={addRumpunIllmu}
        editRumpunIlmu={editRumpunIlmu}
        dataRumpunIlmu={dataRumpunIlmu}
      />
      <ModalPohon
        detailRumpun={detailRumpun}
        detailPohon={detailPohon}
        addPohonIllmu={addPohonIllmu}
        dataRumpunIlmu={dataRumpunIlmu}
        editPohonIlmu={editPohonIlmu}
      />
      <ModalCabang
        detailPohon={detailPohon}
        detailCabang={detailCabang}
        addCabangIllmu={addCabangIllmu}
        editCabangIlmu={editCabangIlmu}
        dataRumpunIlmu={dataRumpunIlmu}
      />
    </Fragment>
  );
}
