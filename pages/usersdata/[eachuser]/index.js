import { useRouter } from 'next/router'
import React from 'react';
import data from '@/pages/Data';
import Link from 'next/link';

const eachUser = () => {
    let myRoute = useRouter();
    let parameters = myRoute.query;
    let { id } = parameters;
    console.log(id);

    if(!id) return <p>Loading....</p>

    let filterItem = data.find(item => item.id === Number(id));
    console.log(filterItem)

  return (
    <>
    <h2 className='text-[35px] mb-[29px]'>{filterItem.name}'s Projects</h2>
    <ul>
      {(filterItem.projects).map((item , index) =>  (
        <Link href={{pathname : `/usersdata/eachuser/eachproject` , query : {project : item}}} key={index}>{item}</Link>
      ))}
    </ul>
    <Link className='bg-white text-black px-[10px] py-[3px]' 
    href='/usersdata'>Go To Back</Link>
    </>
  )
}

export default eachUser