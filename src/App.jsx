import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Login from './pages/auth'
import DashboardOperator from "./pages/operators/dashboard"
import MonitoringOP from "./pages/operators/monitoring"
import DetailPengabdian from "./pages/operators/monitoring/detailPengabdian"
import DetailPublikasi from "./pages/operators/monitoring/detailPublikasi"
import RangeTanggal from "./pages/operators/rangeTanggal/rangeTanggal"
import DashboardDosen from "./pages/dosen/dashboard"
import DataDosen from "./pages/operators/dataDosen"
import NotFound from "./pages/404/404"
import PenelitianUsulanBaru from "./pages/dosen/penelitian/usulanBaru"
import DetailPenelitian from "./pages/operators/monitoring/detailPenelitian"
import ReviewUsulan from "./pages/dosen/reviewer"
import DataIlmu from "./pages/operators/dataIlmu"
import VerifikatorDosen from "./pages/dosen/verifikator"
import VerfikatorPenelitian from "./pages/dosen/verifikator/VerikatorPenelitian"
import PengabdianUsulanBaru from "./pages/dosen/pengabdian/usulanBaru"
import VerifikatorPengabdian from "./pages/dosen/verifikator/VerifikatorPengabdian"
import ListPenelitian from "./pages/dosen/penelitian/list"
import ListPengabdian from "./pages/dosen/pengabdian/list"
import PenelitianLaporanKemajuan from "./pages/dosen/penelitian/laporanKemajuan"
import PenelitianLaporanAkhir from "./pages/dosen/penelitian/laporanAkhir"
import PengabdianLaporanKemajuan from "./pages/dosen/pengabdian/laporanKemajuan"
import PengabdianLaporanAkhir from "./pages/dosen/pengabdian/laporanAkhir"
import PublikasiUsulanBaruInternal from "./pages/dosen/publikasi/usulanBaruInternal"
import PublikasiUsulanBaruEksternal from "./pages/dosen/publikasi/usulanBaruEksternal"
import ListPublikasi from "./pages/dosen/publikasi/list"
import VerifikatorPublikasi from "./pages/dosen/verifikator/VerifikatorPublikasi"
import PelaporanPengabdianEksternal from "./pages/dosen/pengabdian/pelaporan/eksternal"
import PelaporanPenelitianEksternal from "./pages/dosen/penelitian/pelaporan/eksternal"
import Agenda from "./pages/dosen/agenda"
import ListPelaporanPenelitian from "./pages/dosen/penelitian/pelaporan"
import ListPelaporanPengabdian from "./pages/dosen/pengabdian/pelaporan"
import ListPelaporanPublikasi from "./pages/dosen/publikasi/pelaporan"
import AddPelaporanPublikasi from "./pages/dosen/publikasi/pelaporan/addPelaporanPublikasi"
import UploadSuratPenelitian from "./pages/operators/monitoring/uploadSuratPenelitian"
import UploadSuratPengabdian from "./pages/operators/monitoring/uploadSuratPengabdian"
import ProgressPenelitian from "./pages/dosen/penelitian/detailProgress"
import ProgressPengabdian from "./pages/dosen/pengabdian/detailProgress"



function App() {
  return (
    <Router>
      <Routes>
        {/* dashboard operator  */}
        <Route index exact element={<Login />} />
        <Route path="/dashboard-op" element={<DashboardOperator />} />

        <Route path="/monitoring" element={<MonitoringOP />} />
        <Route path="/detail-pengabdian/:id" element={<DetailPengabdian />} />
        <Route path="/detail-penelitian/:id" element={<DetailPenelitian />} />
        <Route path="/detail-publikasi/:id" element={<DetailPublikasi />} />

        <Route path="/setting-range" element={<RangeTanggal />} />
        <Route path="/data-dosen" element={<DataDosen />} />
        <Route path="/data-ilmu" element={<DataIlmu />} />

        {/* end dashboard operator  */}

        {/* dashboard dosen  */}
        <Route path="/dashboard-dosen" element={<DashboardDosen />} />
        <Route path="/list-penelitian" element={<ListPenelitian />} />
        <Route path="/pengajuan-penelitian" element={<PenelitianUsulanBaru />} />
        <Route path="/pengajuan-penelitian/:id" element={<PenelitianUsulanBaru />} />
        <Route path="/laporan-kemajuan-penelitian/:id" element={<PenelitianLaporanKemajuan />} />
        <Route path="/laporan-akhir-penelitian/:id" element={<PenelitianLaporanAkhir />} />
        <Route path="/list-pengabdian" element={<ListPengabdian />} />
        <Route path="/pengajuan-pengabdian" element={<PengabdianUsulanBaru />} />
        <Route path="/pengajuan-pengabdian/:id" element={<PengabdianUsulanBaru />} />
        <Route path="/pelaporan-penelitian-eksternal" element={<PelaporanPenelitianEksternal />} />
        <Route path="/pelaporan-pengabdian-eksternal" element={<PelaporanPengabdianEksternal />} />
        <Route path="/pelaporan-publikasi-add" element={<AddPelaporanPublikasi />} />

        <Route path="/list-pelaporan-publikasi" element={<ListPelaporanPublikasi />} />
        <Route path="/list-pelaporan-penelitian" element={<ListPelaporanPenelitian />} />
        <Route path="/list-pelaporan-pengabdian" element={<ListPelaporanPengabdian />} />

        <Route path="/review-usulan" element={<ReviewUsulan />} />
        <Route path="/detail-review-1/:id" element={<DetailPenelitian />} />
        <Route path="/detail-review-2/:id" element={<DetailPengabdian />} />
        <Route path="/laporan-kemajuan-pengabdian/:id" element={<PengabdianLaporanKemajuan />} />
        <Route path="/laporan-akhir-pengabdian/:id" element={<PengabdianLaporanAkhir />} />

        <Route path="/pelaporan-penelitian-eksternal/:id" element={<PelaporanPenelitianEksternal />} />
        <Route path="/pelaporan-pengabdian-eksternal/:id" element={<PelaporanPengabdianEksternal />} />
        <Route path="/pelaporan-publikasi-add/:id" element={<AddPelaporanPublikasi />} />

        <Route path="/usulan-publikasi-internal" element={<PublikasiUsulanBaruInternal />} />
        <Route path="/usulan-publikasi-eksternal" element={<PublikasiUsulanBaruEksternal />} />
        <Route path="/list-publikasi" element={<ListPublikasi />} />

        <Route path="/verifikasi-usulan" element={<VerifikatorDosen />} />
        <Route path="/verifikasi-usulan-1/:id" element={<VerfikatorPenelitian />} />
        <Route path="/verifikasi-usulan-2/:id" element={<VerifikatorPengabdian />} />
        <Route path="/verifikasi-usulan-3/:id" element={<VerifikatorPublikasi />} />

        <Route path="/surat-penelitian/:id" element={<UploadSuratPenelitian />} />
        <Route path="/surat-pengabdian/:id" element={<UploadSuratPengabdian />} />

        <Route path="/progress-penelitian/:id" element={<ProgressPenelitian />} />
        <Route path="/progress-pengabdian/:id" element={<ProgressPengabdian />} />

        <Route path="/agenda" element={<Agenda />} />
        {/* end dashboard dosen  */}

        <Route path="/not-found" element={<NotFound />} />
        <Route
          path="*"
          element={<Navigate to="/not-found" replace />}
        />
      </Routes>
    </Router>

  )
}
export default App
