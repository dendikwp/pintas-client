import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useViewContext } from "../../../context/viewContext";
import { Authentication } from "../../../utils/authentication";
import { useNotifOperator } from "../../../services/operator/notifikasi";
import { useNavigate } from 'react-router-dom';

export default function HeaderOp() {
  const { getNotifUsulan, listNotifUsulan } = useNotifOperator()
  const POLLING_INTERVAL = 60000;
  const navigate = useNavigate();

  const {
    burgerMenu,
    akunMenu,
    notifMenu,
    burgerMenuAction,
    akunMenuAction,
    notifMenuAction,
    toggleItem,
    openItem,
  } = useViewContext();

  const location = useLocation();
  const { pathname } = location;

  function potongNama(string) {
    if (string.length <= 15) {
      return string;
    } else {
      return string.substring(0, 15) + "...";
    }
  }

  function isPathname(val) {
    if (pathname.indexOf(val) > -1) {
      return true;
    } else {
      return false;
    }
  }

  function handleLogout() {
    localStorage.clear();
    window.location.replace("/");
  }

  useEffect(() => {
    getNotifUsulan();
    const intervalId = setInterval(() => {
      getNotifUsulan();
    }, POLLING_INTERVAL);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="az-header">
      <div className="container">
        <div className="az-header-left">
          <Link to="/" className="az-logo">
            <span /> Pintas.
          </Link>
          <a
            onClick={() => burgerMenuAction("show")}
            className="az-header-menu-icon d-lg-none"
          >
            <span />
          </a>
        </div>
        <div className={`az-header-menu ${burgerMenu}`}>
          <div className="az-header-menu-header">
            <Link to="/" className="az-logo">
              <span /> Pintas.
            </Link>
            <a
              href="#"
              onClick={() => burgerMenuAction("hide")}
              className="close"
            >
              ×
            </a>
          </div>
          <ul className="nav">
            <li className="nav-item">
              <NavLink to="/dashboard-op" className="nav-link">
                <i className="typcn typcn-chart-area-outline" /> Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/monitoring" className="nav-link">
                <i className="typcn typcn-device-desktop" /> Monitoring
              </NavLink>
            </li>
            <li
              className={`nav-item ${openItem === "penelitian" ? "show" : ""}`}
            >
              <Link
                to="#"
                className={`nav-link with-sub ${isPathname("data") && "active"
                  }`}
                onClick={() => toggleItem("penelitian")}
              >
                <i className="typcn typcn-th-large" /> Data Pendukung
              </Link>
              <nav className="az-menu-sub" onClick={() => toggleItem("")}>
                <NavLink to="/data-dosen" className="nav-link">
                  <i className="typcn typcn-th-menu-outline" /> Data Dosen
                </NavLink>
                <NavLink to="/data-ilmu" className="nav-link">
                  <i className="typcn typcn-globe-outline" /> Data Ilmu
                </NavLink>
              </nav>
            </li>
            <li className="nav-item">
              <NavLink to="/setting-range" className="nav-link">
                <i className="typcn typcn-spanner" />
                Setting Range
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="az-header-right">
          {/* notfikasi */}
          <div id="notif-az-menu" class={`dropdown az-header-notification ${notifMenu}`}>
            <a href="#"
              className="new"
              data-count={isNaN(listNotifUsulan.penelitian + listNotifUsulan.pengabdian + listNotifUsulan.publikasi) ? 0 : listNotifUsulan.penelitian + listNotifUsulan.pengabdian + listNotifUsulan.publikasi}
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
                <p align="justify" className="az-notification-text"><strong> {Authentication().nama}</strong> jangan lupa untuk cek berkala usulan baru yang masuk.</p>
                <div className="az-notification-list">
                  <div className="media new" onClick={() => navigate(`/monitoring?jenis=penelitian`)}>
                    <div className="">
                      <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/1b8mq0f/research.png" alt="research" border="0" height="35" /></a>
                    </div>
                    <div className="media-body">
                      <p><strong>Penelitian</strong></p>
                      <p>Jumlah: {listNotifUsulan.penelitian}</p>
                    </div>
                  </div>
                  <div className="media new" onClick={() => navigate(`/monitoring?jenis=pengabdian`)}>
                    <div className="">
                      <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/q0FK3QR/process.png" alt="process" border="0" height="35" /></a>
                    </div>
                    <div className="media-body">
                      <p><strong>Pengabdian</strong></p>
                      <p>Jumlah :  {listNotifUsulan.pengabdian}</p>
                    </div>
                  </div>
                  <div className="media new" onClick={() => navigate(`/monitoring?jenis=publikasi`)}>
                    <div className="">
                      <a href="https://imgbb.com/"><img src="https://i.ibb.co.com/TMYV9QP/publication.png" alt="publication" border="0" height="35" /></a>
                    </div>
                    <div className="media-body">
                      <p><strong>Publikasi</strong></p>
                      <p>Jumlah :  {listNotifUsulan.publikasi}</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          {/* notifikasi */}
          <div
            id="akun-az-menu"
            className={`dropdown az-profile-menu ${akunMenu}`}
          >
            <a
              href="#"
              className="az-img-user"
              onClick={() => akunMenuAction("show")}
            >
              <img
                src="https://i.ibb.co.com/Cn8WHmp/user-1.png"
                alt="profil"
              />
            </a>
            <div className="dropdown-menu">
              <div className="az-dropdown-header d-sm-none">
                <a
                  href="#"
                  className="az-header-arrow"
                  onClick={() => akunMenuAction("hide")}
                >
                  <i className="icon ion-md-arrow-back" />
                </a>
              </div>
              <div className="az-header-profile">
                <h6>{potongNama(Authentication().nama)}</h6>
                <span>Operator</span>
              </div>
              <button
                type="submit"
                className="dropdown-item"
                onClick={handleLogout}
              >
                <i className="typcn typcn-power-outline" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={`az-navbar-backdrop ${burgerMenu}`}></div>
    </div>
  );
}
