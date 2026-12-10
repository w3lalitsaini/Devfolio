import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/ui/Navbar'
import Footer from '../components/ui/Footer'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const Layout = () => {
  const location = useLocation()
  useEffect(() => {
    const titles = {'/':'Your work, in one place','/templates':'Portfolio & resume examples','/service':'How Devfolio works','/pricing':'Plans for your next chapter','/about':'About Devfolio','/faq':'Frequently asked questions','/privacy':'Privacy policy','/terms':'Terms of use','/cookies':'Cookie policy','/contact':'Contact Devfolio'}
    const title = titles[location.pathname] || 'Create your portfolio'
    document.title = `${title} — Devfolio`
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${title}. Build a portfolio website or resume with Devfolio.`)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://devfolio-saas.vercel.app${location.pathname}`)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://devfolio-saas.vercel.app${location.pathname}`)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${title} — Devfolio`)
  }, [location.pathname])
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout
