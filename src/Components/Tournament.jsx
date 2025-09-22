import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Tournament = () => {
    const [data,setData]=useState();
    const getData = async () => {
    try {
      const apiurl = "https://lichess.org/api/tournament";
      const response = await axios.get(apiurl);
    //   console.log(response);
      setData(response.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };
  useEffect(()=>{
getData();
  },[])
  console.log(data);
  return (
    <div>Tournament informaton

        <div>
            {data?.created?.map((tour)=>{
                <div key={tour?.id}>
                    <h1>{tour?.fullName}</h1>
                </div>
            })}
        </div>
    </div>
  )
}

export default Tournament