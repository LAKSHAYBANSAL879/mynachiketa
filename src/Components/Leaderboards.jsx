import React, { useState } from 'react';
import axios from 'axios';

const Leaderboard= () => {
  const [username, setUsername] = useState("");
const [apidata,setApi]=useState();
  const getData = async () => {
    try {
      const apiurl = `https://lichess.org/api/user/${username}`;
      console.log("apiurl is", apiurl);
      const response = await axios.get(apiurl);
      console.log(response.data);
      setApi(response.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const onSubmitForm = (e) => {
    e.preventDefault();
    getData();
  };

  return (
    <div>
      <div>Profile page, get info from your profile</div>
      
    </div>
  );
};

export default Leaderboard;
