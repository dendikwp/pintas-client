import React from 'react';

function StatusPublikasi({status}) {
    if (status === "Pengajuan") {
        return <span className="badge badge-pill badge-warning"><i className="typcn typcn-watch" /> Pengajuan</span>
    } else if (status === "Disetujui") {
        return <span className="badge badge-pill badge-success"><i className="typcn typcn-tick" /> Disetujui</span>
    } else if (status === "Ditolak") {
        return <span className="badge badge-pill badge-danger"><i className="typcn typcn-cancel" /> Ditolak</span>
    } else if (status === "Acc Administrator") {
        return <span className="badge badge-pill badge-info"><i className="typcn typcn-tick" /> Acc Administrator</span>
    }
}

export default StatusPublikasi;