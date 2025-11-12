import React, { useEffect, useRef } from "react";
import "./TitleCards.css";
import cards_data from "../../assets/cards/Cards_data";

import { Link } from 'react-router-dom';

const TitleCards = ({title, category}) => {

  const cardsRef = useRef();



//   const API_KEY = '43683455';

// const MovieSearch = () => {
//   const [movie, setMovie] = useState(null);

//   useEffect(() => {
//     axios.get(`http://www.omdbapi.com/?t=Inception&apikey=${API_KEY}`)
//       .then(response => {
//         setMovie(response.data);
//       })
//       .catch(error => {
//         console.error('Error fetching data:', error);
//       });
//   }, []);




const handleWheel = event => {
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
};

useEffect(() => {
  cardsRef.current.addEventListener("wheel", handleWheel);
}, []);

  return (
    <div className='titleCards'>
      <h2>{title?title: "Popular on Netflix"}</h2>
      <div className='card-list' ref={cardsRef}>
        {cards_data.map((card, index) => {
          return (
            <Link to="/player/20" className='card' key={index}>
              <img src={card.image} alt='' />
              <p>{card.name}</p>
            </Link>
          );
        })}
      </div>

   {/* <div className="p-4">
      {movie ? (
        <div className="bg-gray-100 p-4 rounded shadow">
          <h2 className="text-2xl font-bold">{movie.Title}</h2>
          <p>{movie.Plot}</p>
          <img src={movie.Poster} alt={movie.Title} className="mt-4 rounded" />
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div> */}

    </div>

  );
};
// };

export default TitleCards;
