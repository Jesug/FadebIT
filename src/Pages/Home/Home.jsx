import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Hero from '../../Components/Hero/Hero'
import BannerOne from '../../Components/BannerOne/BannerOne'
import BannerTwo from '../../Components/BannerTwo/BannerTwo'
import BannerThree from '../../Components/BannerThree/BannerThree'
import OurBlog from '../../Components/OurBlog/OurBlog'
import OurServices from '../../Components/OurServices/OurServices'

const Home = () => {
  return (
    <div>
        <Hero />
        <BannerOne />
        <BannerTwo />
        <BannerThree />
        <OurBlog />
        <OurServices />
    </div>
  )
}

export default Home