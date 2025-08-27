"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';

const AboutPage = () => {
       const router =useRouter();
       const isLoggedIn = true;
       const handleNavigation = ()=>{
              if( isLoggedIn ){
                     router.push("/about/address")
              }
              else{
                     router.push('/')
              }
       }
       return (
              <div>
                    <p className='text-center mt-30'> this is about page</p>
                    <Link className=' flex justify-center mt-16 btn bg-sky-400' href="/about/address">
                    Address
                    </Link>
                    <button className=' flex justify-center mt-20 bg-gray-600 w-full' type='button' onClick={handleNavigation}>Address </button>
              </div>
       );
};

export default AboutPage;