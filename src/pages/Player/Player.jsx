import React, { useEffect ,useState} from 'react'
import { useParams,useNavigate } from 'react-router-dom'; // Import useParams to get the video ID from the URL  
import './Player.css'; // Assuming you have a CSS file for styling
import back_arrow_icon from '../../assets/back_arrow_icon.png'








const Player = () => {

  const navigate = useNavigate(); // Import useNavigate to programmatically navigate

  const {id}= useParams(); // Get the video ID from the URL parameters
  // Assuming you're using react-router-dom to get the video ID from the URL
  const [apiData, setApiData] = useState({
    //Data from API Stores here
      name:"",
      keyz:"",
      published_at:"",
      typeof:"",
    
    });


    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDNiNTVjZmFiNTA4YjJlMDUxZTdmYWM2M2VkNDM1YyIsIm5iZiI6MTc0NDk2OTQyNC4wODE5OTk4LCJzdWIiOiI2ODAyMWVkMDJjODVlNzk2NjM5OWE4YzEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.VMxx0Bmk71FF9s09qaO-KHUjKawZTIor5P_NSr3F7Ys'
      }
    };
    
     // State to store API data
    
    useEffect(() => {
      // This effect runs once when the component mounts
      //to get the video data for the player
      fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0])) // Assuming the first result is the one you want
      .catch(err => console.error(err));
    
      
      // You can fetch data or perform any setup here if needed
    },[]); // Empty dependency array means this effect runs once when the component mounts
    
  return (
    <div>
      <div className="player">
        <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-1)}} />
        <iframe width='90%' height ='90%' src={`https://www.youtube.com/embed/${apiData.key}`}
         title="Trailer" frameBorder="0" allowFullScreen></iframe>
        <div className="player-info">
          <p> {apiData.published_at.slice(0,10)}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>

        </div>
      </div>
      
    </div>
  )
}

export default Player
