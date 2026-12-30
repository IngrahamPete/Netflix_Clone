import { useEffect, useState } from 'react'
import { useParams,useNavigate } from 'react-router-dom';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png'

const Player = () => {

  const navigate = useNavigate();

  const {id}= useParams();

  const [apiData, setApiData] = useState(null);
  const [message, setMessage] = useState('Loading trailer…');

  useEffect(() => {
    const controller = new AbortController();
    setApiData(null);
    setMessage('Loading trailer…');
    fetch(`/api/movies/${encodeURIComponent(id)}/videos`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Video request failed');
        return response.json();
      })
      .then(({ results }) => {
        if (controller.signal.aborted) return;
        const video = results.find(item => item.site === 'YouTube' && item.type === 'Trailer' && item.key);
        if (video) setApiData(video);
        else setMessage('No trailer available for this title.');
      })
      .catch(() => {
        if (!controller.signal.aborted) setMessage('Could not load the trailer.');
      });
    return () => controller.abort();
  }, [id]);

  return (
    <div>
      <div className="player">
        <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-1)}} />
        {apiData ? <>
          <iframe width='90%' height ='90%' src={`https://www.youtube.com/embed/${apiData.key}`}
           title="Trailer" frameBorder="0" allowFullScreen></iframe>
          <div className="player-info">
            <p> {apiData.published_at?.slice(0,10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>

          </div>
        </> : <p role="status">{message}</p>}
      </div>

    </div>
  )
}

export default Player
