import React, { useEffect,useRef, useState} from 'react'
import './TitleCard.css'; // Assuming you have a CSS file for styling
import card_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom';




const TitleCard = ({title,category}) => {

  const cardsRef = useRef();
/*Storriing stat from api catch i believe */
  const [apiData, setApiData] = React.useState([]);

  const handleWheel=(event)=>{
    event.preventDefault();
      cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res =>setApiData(res.results))
  .catch(err => console.error(err));
      cardsRef.current.addEventListener('wheel',handleWheel);
    },[])

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NDNiNTVjZmFiNTA4YjJlMDUxZTdmYWM2M2VkNDM1YyIsIm5iZiI6MTc0NDk2OTQyNC4wODE5OTk4LCJzdWIiOiI2ODAyMWVkMDJjODVlNzk2NjM5OWE4YzEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.VMxx0Bmk71FF9s09qaO-KHUjKawZTIor5P_NSr3F7Ys'
  }
};




  return (
    <div className="title-cards">
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card,index)=>{
          return <Link to={`/player/${card.id}`} className='card' key={index}>
            <img src={'https://image.tmdb.org/t/p/w500'+card.backdrop_path} alt=""/>
            <p>{card.original_title}</p>
            </Link>//To add whenn clicked on the card it will take to the player page with the id of the movie
        })}
      </div>
    </div>
  ) 
}

export default TitleCard
