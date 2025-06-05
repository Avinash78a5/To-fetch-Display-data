import { useState } from 'react'
import './App.css'
import Cards from  './components/Cards';
import { useEffect } from 'react';

function App() {
 
  useEffect(()=>{
    async function fetchQuotes(){
    const fetchData = await fetch('/api');
    console.log(fetchData);
    const fetchedData = await fetchData.json();

    console.log(fetchedData);
    setData(fetchedData);
    }
    fetchQuotes();
  },[]);


  const [data,setData] = useState([])


    

  return (
    <>
      <h1 className='text-3xl bg-blue-800 m-4 p-4 font-bold text-white'>This is a simple Application to fetch data from backend endpoint and display it in the UI</h1>
      {/* {data.length === 0 ? (<h1>No data fetched</h1>) : (<Cards name="avinash" role="developer"/>)} */}
      {data.map((data)=>
        (
           <Cards key={data.id} name={data.name} role={data.role}/>
        )
      )}
    </>
  )
}

export default App
