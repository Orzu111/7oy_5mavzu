import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from '../components/Header'; // 🔥 to‘g‘ri yo‘l

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
