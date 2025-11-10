import React from 'react';

function JenisPublikasi({ jenis }) {
    if (jenis === "Internal") {
        return <span className="badge badge-pill badge-info">Internal</span>
    } else if (jenis === "Eksternal") {
        return <span className="badge badge-pill badge-danger">Eksternal</span>
    }
}

export default JenisPublikasi;