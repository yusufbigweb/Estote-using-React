import React from 'react'
import rightArrow from '../../assets/images/arrow-right.svg'
import self_icon from '../../assets/images/self.png'
import rommace_icon from '../../assets/images/romance.png'
import trading_icon from '../../assets/images/trading.png'
import manga_icon from '../../assets/images/manga.png'
import hindi_icon from '../../assets/images/hindi-book.png'
import student_icon from '../../assets/images/student.png'
import preloved_icon from '../../assets/images/preloved-book.png'
import comic_icon from '../../assets/images/comic.png'
import { Link } from 'react-router-dom'
import Books from '../Collections/Books'



function Categories() {
  return (
    <div className='max-w-[1440px] m-auto px-8'>
        <h2 className='text-3xl uppercase font-[600] py-10'>Shop By Categories</h2>

        <div className="max-w-[1140px] m-auto row grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-md:gap-[40px] gap-[100px]">
          <Link to={`collections/books`}>
            <div className="cols">
                <div className="img border w-full flex justify-center px-4 py-4 overflow-hidden">
                  <img src={self_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Self-help <span>(On Sale)</span> <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
            </Link>
            <div className="cols">
                <div className="img border flex justify-center px-4 py-4 overflow-hidden">
                  <img src={rommace_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Rommace <span>(On Sale)</span> <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
            <div className="cols">
                <div className="img border  flex justify-center px-4 py-4 overflow-hidden">
                  <img src={trading_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Trading <span>Books</span> <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
            <div className="cols">
                <div className="img border flex justify-center px-4 py-4 overflow-hidden">
                  <img src={manga_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Manga <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
        </div>
        <div className="max-w-[1140px] m-auto py-[50px] row grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-md:gap-[40px] gap-[100px]">
            <div className="cols">
                <div className="img border w-full flex justify-center px-4 py-4 overflow-hidden">
                  <img src={hindi_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Hindi<span>Books</span> <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
            <div className="cols">
                <div className="img border flex justify-center px-4 py-4 overflow-hidden">
                  <img src={student_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Kids <span>Book</span> <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
            <div className="cols">
                <div className="img border  flex justify-center px-4 py-4 overflow-hidden">
                  <img src={preloved_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Preloved <span>Books</span> <img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
            <div className="cols">
                <div className="img border flex justify-center px-4 py-4 overflow-hidden">
                  <img src={comic_icon} className='w-[150px]  hover:scale-110 duration-[300ms]' alt="" />
                </div>
                <h2 className='font-[600] text-xl py-3'>Comics<img className='inline w-[22px]' src={rightArrow} alt="" /></h2>
            </div>
        </div>

    </div>
  )
}

export default Categories