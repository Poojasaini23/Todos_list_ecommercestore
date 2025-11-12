import React from 'react'
import "./Player.css"
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate } from 'react-router-dom'

const Player = () => {

  const navigate = useNavigate();

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-1)}} />
      <iframe src='https://www.youtube.com/embed/s2JB70KyaIs' title='trailer' frameBorder="0" allowFullScreen width='90%' height='90%'></iframe>
      <div className="player-info">
        <p>Published Date</p>
        <p>Name</p>
        <p>Type</p>
      </div>
    </div>
  )
}

export default Player