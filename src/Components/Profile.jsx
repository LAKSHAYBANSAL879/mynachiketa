import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Profile = () => {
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
      <form onSubmit={onSubmitForm}>
        <input
          type="text"
          placeholder="Enter your lichess profile name please"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">submit</button>
      </form>
     <div>
      <h1>Showing user info</h1>
      <div>
        <h2>Name: {apidata?.id}</h2>
        <h2>Title: {apidata?.title}</h2>
        <h2>Games Played: {apidata?.count?.all || 0}</h2>
        <h2>Blitz rating {apidata?.perfs?.blitz?.rating || 0}</h2>
        <h2>Rapid Ratings: {apidata?.perfs?.rapid?.rating || 0}</h2>
        <h2>Classical Ratings: {apidata?.perfs?.classical?.rating || 0}</h2>

<Link to='/tournament'>Tournaments info</Link>
      </div>
     </div>
    </div>
  );
};

export default Profile;
