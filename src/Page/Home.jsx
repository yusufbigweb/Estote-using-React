import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import SliderBanner from '../Components/Slider-Banner/SliderBanner'
import Categories from '../Components/Categories/Categories'

const Home = () => {
  return (
    <div>
        <SliderBanner/>
        <Categories/>
    </div>
  )
}

export default Home