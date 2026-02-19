import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const eachProject = () => {
    let myRoute = useRouter() ;
    let { project } = myRoute.query;
    console.log(project)
    if(!project) return <p>Loading....</p>

        function slowAlert() {
            alert("Bus Krdy Namonay , Or Kitne Nesting Karwayega !")
        }
  return (
    <>
    <h2 className='text-[33px] font-bold m-[30px]'>{project}</h2>
    <p className='text-center my-[20px] cursor-pointer text-red-700' 
    onClick={slowAlert}>Click For More Details</p>
    <Link className='bg-white text-black px-[10px] py-[3px]' 
    href='/usersdata/eachuser'>Go To Back</Link>
    </>
  )
}

export default eachProject