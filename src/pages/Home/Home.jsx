import React from 'react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import Levels from '../../components/Levels/Levels';
import History from '../../components/History/History';
import Partners from '../../components/Partners/Partners';
import Footer from '../../components/Footer/Footer';
import './home.css';

export default function Home() {
  return (
    <>
    <Header />
    <Hero />
    <Levels />
    <History />
    <Partners />
    <Footer />

    </>
  )
}
