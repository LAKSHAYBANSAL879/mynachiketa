import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Tournament = () => {
    const [data,setData]=useState();
    const getData = async () => {
    try {
      const apiurl = "https://lichess.org/api/tournament";
      const response = await axios.get(apiurl);
      console.log("response is ",response.data);
      setData(response.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };
  useEffect(()=>{
getData();
  },[])
  console.log("data is",data);
  return (
    <div> Recently created Tournament informaton

        <div>
            {data?.created?.map((tour)=>{
                return(
                <div key={tour?.id}>
                    <h4>Name: {tour?.fullName}</h4>
                </div>
            )})}
        </div>
    </div>
  )
}

export default Tournament