import { useEffect, useRef, useState } from 'react'
import './TitleCard.css';

import { Link } from 'react-router-dom';

const TitleCard = ({title,category}) => {

  const cardsRef = useRef();

  const [apiData, setApiData] = useState([]);

  const handleWheel=(event)=>{
    event.preventDefault();
      cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(() => {
    const controller = new AbortController();
    const row = cardsRef.current;
    const list = category || 'now_playing';
    fetch(`/api/movies/${list}`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Could not load movie list');
        return response.json();
      })
      .then(data => { if (!controller.signal.aborted) setApiData(data.results); })
      .catch(error => { if (!controller.signal.aborted) console.error(error.message); });
    row.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      controller.abort();
      row.removeEventListener('wheel', handleWheel);
    };
  }, [category]);

  return (
    <div className="title-cards">
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card)=>{
          return <Link to={`/player/${card.id}`} className='card' key={card.id}>
            <img src={'https://image.tmdb.org/t/p/w500'+card.backdrop_path} alt=""/>
            <p>{card.original_title}</p>
            </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCard
