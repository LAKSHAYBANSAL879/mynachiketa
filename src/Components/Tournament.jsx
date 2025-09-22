import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Tournament = () => {
    const [data,setData]=useState();
    const getData = async () => {
    try {
      const apiurl = "https://lichess.org/api/tournament";
      const response = await axios.get(apiurl);
      console.log(response);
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
    <div>Tournament</div>
  )
}

export default Tournament