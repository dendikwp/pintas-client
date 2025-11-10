import React, { createContext, useContext, useEffect, useState } from "react";

const ViewContext = createContext();

export function useViewContext() {
  return useContext(ViewContext);
}

export function ViewProvider({ children }) {
  const [burgerMenu, setBurgerMenu] = useState("");
  const [akunMenu, setAkunMenu] = useState("");
  const [openItem, setOpenItem] = useState(null);
  const [notifMenu, setNotifMenu] = useState("");

  const toggleItem = (itemName) => {
    setOpenItem(itemName === openItem ? null : itemName);
  };

  const burgerMenuAction = (burgerMenu) => {
    setBurgerMenu(burgerMenu);
  };

  const akunMenuAction = (akunMenu) => {
    setAkunMenu(akunMenu);
  };

  const notifMenuAction = (notifMenu) => {
    setNotifMenu(notifMenu);
  };


  useEffect(() => {
    const handleClickOutsideMenu = (event) => {
      const akunArea = document.getElementById('akun-az-menu');
      const notifArea = document.getElementById('notif-az-menu');

      if (akunArea && !akunArea.contains(event.target)) {
        setAkunMenu('hide');
      }
      if (notifArea && !notifArea.contains(event.target)) {
        setNotifMenu('hide');
      }
    };

    document.addEventListener('click', handleClickOutsideMenu);
    document.addEventListener('touchstart', handleClickOutsideMenu);
    return () => {
      document.removeEventListener('click', handleClickOutsideMenu);
      document.removeEventListener('touchstart', handleClickOutsideMenu);
    };
  }, []);

  const ViewContextValue = {
    burgerMenuAction,
    burgerMenu,
    akunMenuAction,
    akunMenu,
    notifMenuAction,
    notifMenu,
    toggleItem,
    openItem,
  };

  return (
    <ViewContext.Provider value={ViewContextValue}>
      {children}
    </ViewContext.Provider>
  );
}