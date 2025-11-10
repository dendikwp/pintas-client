import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useViewContext } from '../../../context/viewContext'
import { Authentication } from '../../../utils/authentication'
import { useNotifDosen } from '../../../services/dosen/notifikasi'
import { useNavigate } from 'react-router-dom';

export default function HeaderDosen() {
    const { getNotifVerifikator, getNotifReviewer, listNotifReviewer, listNotifVerifikator } = useNotifDosen()
    const POLLING_INTERVAL = 60000;
    const idDosen = Authentication().id;
    const navigate = useNavigate();

    const { burgerMenu,
        akunMenu,
        notifMenu,
        burgerMenuAction,
        notifMenuAction,
        akunMenuAction, toggleItem, openItem } = useViewContext()

    const location = useLocation();
    const { pathname } = location;

    function potongNama(string) {
        if (string.length <= 15) {
            return string
        } else {
            return string.substring(0, 15) + "..."
        }
    }

    function handleLogout() {
        localStorage.clear();
        window.location.replace('/');
    }

    function isPathname(val) {
        if (pathname.indexOf(val) > -1) {
            return true
        } else {
            return false
        }
    }

    useEffect(() => {
        getNotifVerifikator();
        const intervalId = setInterval(() => {
            getNotifVerifikator();
        }, POLLING_INTERVAL);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        getNotifReviewer(idDosen);
        const intervalId = setInterval(() => {
            getNotifVerifikator();
        }, POLLING_INTERVAL);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="az-header">
            <div className="container">
                <div className="az-header-left">
                    <Link to="/" className="az-logo"><span /> pintas.</Link>
                    <a onClick={() => burgerMenuAction("show")} className="az-header-menu-icon d-lg-none"><span /></a>
                </div>
                <div className={`az-header-menu ${burgerMenu}`}>
                    <div className="az-header-menu-header">
                        <Link to="/" className="az-logo"><span /> Pintas</Link>
                        <a href="#" onClick={() => burgerMenuAction("hide")} className="close">×</a>
                    </div>
                    <ul className="nav">
                        <li className="nav-item" onClick={() => toggleItem('')}>
                            <NavLink to="/dashboard-dosen" className="nav-link"><i className="typcn typcn-chart-area-outline" /> Dashboard</NavLink>
                        </li>
                        <li className="nav-item" onClick={() => toggleItem('')}>
                            <NavLink to="/agenda" className="nav-link"><i className="typcn typcn-calendar" /> Agenda</NavLink>
                        </li>
                        <li className={`nav-item ${openItem === 'penelitian' ? 'show' : ''}`}>
                            <Link to="#" className={`nav-link with-sub ${isPathname("penelitian") && "active"}`} onClick={() => toggleItem('penelitian')}><i className="typcn typcn-pi-outline" /> Penelitian</Link>
                            <nav className="az-menu-sub" onClick={() => toggleItem('')}>
                                <NavLink to="/list-penelitian" className="nav-link"><i className="typcn typcn-folder" /> List Data</NavLink>
                                <NavLink to="/pengajuan-penelitian" className="nav-link" onClick={() => window.location.href = "/pengajuan-penelitian"}><i className="typcn typcn-upload" /> Usulan Baru</NavLink>
                                <NavLink to="/list-pelaporan-penelitian" className="nav-link" onClick={() => window.location.href = "/list-pelaporan-penelitian"}><i className="typcn typcn-chart-bar-outline" /> Pelaporan</NavLink>
                            </nav>
                        </li>
                        <li className={`nav-item ${openItem === 'pengabdian' ? 'show' : ''}`}>
                            <Link to="#" className={`nav-link with-sub ${isPathname("pengabdian") && "active"}`} onClick={() => toggleItem('pengabdian')}><i className="typcn typcn-group" /> Pengabdian</Link>
                            <nav className="az-menu-sub" onClick={() => toggleItem('')}>
                                <NavLink to="/list-pengabdian" className="nav-link"><i className="typcn typcn-folder" /> List Data</NavLink>
                                <NavLink to="/pengajuan-pengabdian" onClick={() => window.location.href = "/pengajuan-pengabdian"} className="nav-link"><i className="typcn typcn-upload" /> Usulan Baru</NavLink>
                                <NavLink to="/list-pelaporan-pengabdian" className="nav-link"><i className="typcn typcn-chart-bar-outline" /> Pelaporan</NavLink>
                            </nav>
                        </li>
                        <li className={`nav-item ${openItem === 'publikasi' ? 'show' : ''}`}>
                            <Link to="#" className={`nav-link with-sub ${isPathname("publikasi") && "active"}`} onClick={() => toggleItem('publikasi')}><i className="typcn typcn-volume" /> Publikasi</Link>
                            <nav className="az-menu-sub" onClick={() => toggleItem('')}>
                                <NavLink to="/list-publikasi" className="nav-link"><i className="typcn typcn-folder" /> List Data</NavLink>
                                <NavLink to="/usulan-publikasi-internal" className="nav-link"><i className="typcn typcn-message-typing" /> Usulan Internal</NavLink>
                                <NavLink to="/usulan-publikasi-eksternal" className="nav-link"><i className="typcn typcn-message-typing" /> Usulan Eksternal</NavLink>
                                <NavLink to="/list-pelaporan-publikasi" className="nav-link"><i className="typcn typcn-chart-bar-outline" /> Pelaporan</NavLink>
                            </nav>
                        </li>
                        {Authentication().akses === "reviewer" ?
                            <li className="nav-item" onClick={() => toggleItem('')}>
                                <NavLink to="/review-usulan" className={`nav-link ${isPathname("review") && "active"}`}><i className="typcn typcn-eye" /> Review</NavLink>
                            </li>
                            : null}
                        {Authentication().akses === "verifikator" ?
                            <li className="nav-item" onClick={() => toggleItem('')}>
                                <NavLink to="/verifikasi-usulan" className="nav-link"><i className="typcn typcn-book" /> Verifikator</NavLink>
                            </li>
                            : null}
                    </ul>
                </div>
                <div className="az-header-right">

                    {/* notfikasi verifikator */}
                    {Authentication().akses === "verifikator" ?
                        <div id="notif-az-menu" className={`dropdown az-header-notification ${notifMenu}`}>
                            <a href="#"
                                className="new"
                                data-count={isNaN(listNotifVerifikator.penelitian_internal + listNotifVerifikator.penelitian_eksternal + listNotifVerifikator.pengabdian_internal + listNotifVerifikator.pengabdian_eksternal + listNotifVerifikator.publikasi) ? 0 : listNotifVerifikator.penelitian_internal + listNotifVerifikator.penelitian_eksternal + listNotifVerifikator.pengabdian_internal + listNotifVerifikator.pengabdian_eksternal + listNotifVerifikator.publikasi}
                                onClick={() => notifMenuAction("show")}>
                                <i className="typcn typcn-bell"></i>
                            </a>

                            <div className="dropdown-menu">
                                <div className="az-dropdown-header mg-b-20 d-sm-none">
                                    <a href="#" className="az-header-arrow" onClick={() => notifMenuAction("hide")}><i className="icon ion-md-arrow-back"></i></a>
                                </div>
                                <div>
                                    <h6 className="az-notification-title">Hai. &nbsp;
                                        <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/HK6YfKG/emoticon-square-smiling-face-with-closed-eyes.png" alt="emoticon-square-smiling-face-with-closed-eyes" border="0" height="25" /></a>
                                    </h6>
                                    <p align="justify" className="az-notification-text"><strong> {Authentication().nama}</strong> jangan lupa untuk mengverifikasi usulan baru yang masuk.</p>
                                    <div className="az-notification-list">
                                        <div className="media new" onClick={() => navigate(`/verifikasi-usulan?jenis=penelitian`)}>
                                            <div className="">
                                                <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/1b8mq0f/research.png" alt="research" border="0" height="35" /></a>
                                            </div>
                                            <div className="media-body">
                                                <table>
                                                    <tr>
                                                        <td><strong>Penelitian</strong></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Internal</td>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;:</td>
                                                        <td>{listNotifVerifikator.penelitian_internal}</td>
                                                    </tr>
                                                    <tr>
                                                        <td>Eksternal</td>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;:</td>
                                                        <td>{listNotifVerifikator.penelitian_eksternal}</td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </div>
                                        <div className="media new" onClick={() => navigate(`/verifikasi-usulan?jenis=pengabdian`)}>
                                            <div className="">
                                                <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/q0FK3QR/process.png" alt="process" border="0" height="35" /></a>
                                            </div>
                                            <div className="media-body">
                                                <table>
                                                    <tr>
                                                        <td><strong>Pengabdian</strong></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Internal</td>
                                                        <td>:</td>
                                                        <td>{listNotifVerifikator.pengabdian_internal}</td>
                                                    </tr>
                                                    <tr>
                                                        <td>Eksternal</td>
                                                        <td>:</td>
                                                        <td>{listNotifVerifikator.pengabdian_eksternal}</td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </div>
                                        <div className="media new" onClick={() => navigate(`/verifikasi-usulan?jenis=publikasi`)}>
                                            <div className="">
                                                <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/TMYV9QP/publication.png" alt="publication" border="0" height="35" /></a>
                                            </div>
                                            <div className="media-body">
                                                <table>
                                                    <tr>
                                                        <td><strong>Publikasi</strong></td>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</td>
                                                        <td>{listNotifVerifikator.publikasi}</td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        : null}
                    {/* notifikasi verifikator*/}


                    {/* notfikasi reviewer */}
                    {Authentication().akses === "reviewer" && idDosen ?
                        <div id="notif-az-menu" className={`dropdown az-header-notification ${notifMenu}`}>
                            <a href="#"
                                className="new"
                                data-count={isNaN(listNotifReviewer.penelitian + listNotifReviewer.pengabdian) ? 0 : listNotifReviewer.penelitian + listNotifReviewer.pengabdian}
                                onClick={() => notifMenuAction("show")}>
                                <i className="typcn typcn-bell"></i>
                            </a>

                            <div className="dropdown-menu">
                                <div className="az-dropdown-header mg-b-20 d-sm-none">
                                    <a href="#" className="az-header-arrow" onClick={() => notifMenuAction("hide")}><i className="icon ion-md-arrow-back"></i></a>
                                </div>
                                <div>
                                    <h6 className="az-notification-title">Hai. &nbsp;
                                        <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/HK6YfKG/emoticon-square-smiling-face-with-closed-eyes.png" alt="emoticon-square-smiling-face-with-closed-eyes" border="0" height="25" /></a>
                                    </h6>
                                    <p align="justify" className="az-notification-text"><strong> {Authentication().nama}</strong> jangan lupa untuk mengverifikasi usulan baru yang masuk.</p>
                                    <div className="az-notification-list">
                                        <div className="media new" onClick={() => navigate(`/review-usulan?jenis=penelitian`)}>
                                            <div className="">
                                                <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/1b8mq0f/research.png" alt="research" border="0" height="35" /></a>
                                            </div>
                                            <div className="media-body">
                                                <table>
                                                    <tr>
                                                        <td><strong>Penelitian</strong></td>
                                                        <td>&nbsp;&nbsp;&nbsp;&nbsp;:</td>
                                                        <td>{listNotifReviewer.penelitian}</td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </div>
                                        <div className="media new" onClick={() => navigate(`/review-usulan?jenis=pengabdian`)}>
                                            <div className="">
                                                <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/q0FK3QR/process.png" alt="process" border="0" height="35" /></a>
                                            </div>
                                            <div className="media-body">
                                                <table>
                                                    <tr>
                                                        <td><strong>Pengabdian</strong></td>
                                                        <td>:</td>
                                                        <td>{listNotifReviewer.pengabdian}</td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        : null}
                    {/* notifikasi reviewer*/}


                    <div id="akun-az-menu" className={`dropdown az-profile-menu ${akunMenu}`}>
                        <a href="#" className="az-img-user" onClick={() => akunMenuAction("show")}>
                            <img src="https://i.ibb.co.com/Cn8WHmp/user-1.png" alt="profil" />
                        </a>
                        <div className="dropdown-menu">
                            <div className="az-dropdown-header d-sm-none">
                                <a href="#" className="az-header-arrow" onClick={() => akunMenuAction("hide")}>
                                    <i className="icon ion-md-arrow-back" />
                                </a>
                            </div>
                            <div className="az-header-profile">
                                <h6>{potongNama(Authentication().nama)}</h6>
                                <span>Dosen</span>
                            </div>
                            <button type="submit" className="dropdown-item" onClick={handleLogout}><i className="typcn typcn-power-outline" /> Sign Out</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`az-navbar-backdrop ${burgerMenu}`}></div>
        </div>
    )
}
