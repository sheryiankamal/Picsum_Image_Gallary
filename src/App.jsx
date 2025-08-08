import axios from 'axios'
import React, { useState,  useEffect} from 'react'

const App = () => {

  const [data, setData] = useState([])
  const getData=async()=>{
    const response= await axios.get("https://picsum.photos/v2/list?page=2&limit=15");
    const res=response.data;
    setData(res);
  }

  // useEffect(() => {
  //   getData()
  // },[])

  return (
    <div className='ml-9 mt-6'>
      <button onClick={()=>{
        getData();
        setTimeout(()=>{setData([])},15000)
      }} className='ml-5 h-10 w-30 mr-5 fixed bg-red-900 rounded-xl active:scale-75 font-bold '><h1>Get Images</h1></button>
        {data.map((elem,idx)=>{
            return<div key={idx} className='h-35 py-3 px-3 w-50 inline-block m-5 rounded bg-emerald-700'>
                    <img className='h-30 w-50'  src={elem.download_url} alt="" />
                  </div>
        })}
    </div>
  )

}

export default App