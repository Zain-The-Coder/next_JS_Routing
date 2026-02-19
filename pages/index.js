import React from 'react'
import Link from 'next/link';
import axios from 'axios';

export default function index (props) {
  let {greet , filteredData} = props ;

  return (
    <>
    <h1 className='text-center text-[35px]'>Welcome To Dynamic Routing App</h1>
    <h2 className='mt-[30px] text-center text-[20px]'>
      <Link href='/usersdata' className='cursor-pointer text-red-500' >Click Me</Link> 
      <br />To See Details Of Users </h2>
      <div>
        <h3>{greet}</h3>
        <ul>
          {filteredData.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export async function getStaticProps () {
  let myResponse = await axios.get('https://jsonplaceholder.typicode.com/todos/');
  let finalData = myResponse.data;
  return (
    {
      props : {
        greet : "hello world" ,
        filteredData : finalData ,
      }
    }
  )
}
