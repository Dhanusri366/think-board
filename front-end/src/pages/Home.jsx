import React, { use, useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
import NavBar from '../components/navbar'
import RateLimited from '../components/RateLimited';

const Home = () => {
  const [rateLimited,setRateLimited]  = useState(false);
  const [notes,setNotes] = useState([]);
  const [loading,setLoading]= useState(true)
  useEffect(()=>{
    const fetchNotes = async()=>{
      try {
        const res = await fetch("/api/notes");
        
        console.log(res.data)
      } catch (error) {
        console.log("error fetching notes"+error)
      }
    }
    fetchNotes()
  },[])
  return (
    <div>
      <NavBar/>
      {rateLimited && <RateLimited/>}
    </div>
  )
}

export default Home