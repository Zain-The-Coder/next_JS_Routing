import React from 'react';
import data from '../Data';
import Link from 'next/link';

const usersData = () => {
    console.log(data);
  return (
    <>
    <h2 className='ml-[20px] uppercase text-[30px]'>The Users</h2>
    <ul className='flex flex-col'>
        {data.map(item => <Link href={{pathname : '/usersdata/eachuser' , query : {id : item.id}}}
          className='text-[18px] m-[10px]'
         key={item.id}>{item.name}</Link>)}
    </ul>
    <Link className='bg-white text-black px-[10px] py-[3px]' href='/'>Go To Back</Link>
    </>
  )
}

export default usersData ;