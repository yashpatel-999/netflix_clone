import './homeIntro.css';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import TrendingNow from './trendingNow/trendingNow.jsx';
import Originals from './originals/originals.jsx';


const HomeIntro = () => {
    const [trendingNow, setTrendingNow] = useState([]);
    const [originals,setOriginals]=useState([])
    const [isLoading, setIsLoading] = useState(true);
    const jwtToken=Cookies.get('jwt_token');
    const urlTrending="https://apis.ccbp.in/movies-app/trending-movies";
    const urlOrriginals="https://apis.ccbp.in/movies-app/originals";
    const options = {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${jwtToken}`,
        },
    };
    useEffect(() => {
        const fetchTrendingNow = async () => {
            const response = await fetch(urlTrending, options);
            const data = await response.json();
            if (response.ok) {
                setTrendingNow(data.results); // Store the array of movies
                setIsLoading(false);
            } else {
                setIsLoading(false);
                console.error('Error fetching trending movies:', data.error_msg);
            }
        };
        const fetchOriginals = async () => {
            const response = await fetch(urlOrriginals, options);
            const data = await response.json();
            if (response.ok) {
                setOriginals(data.results); // Store the array of movies
                setIsLoading(false);
            } else {
                setIsLoading(false);
                console.error('Error fetching trending movies:', data.error_msg);
            }
        };
        fetchTrendingNow();
        fetchOriginals();
    }, []);
    if (isLoading || trendingNow.length === 0) {
        return (
            <div className='home-intro-container-Loading' >
                <div className='home-intro-Loading'>
                    <h1>Loading...</h1>
                </div>
            </div>
        );
    }
    const randomIndex = Math.floor(Math.random() * trendingNow.length);
    const randomMovie = trendingNow[randomIndex];
    const { title, backdrop_path, overview, id } = randomMovie;
    return (
        <div>
            <div
                className='home-intro-container'
                style={{
                    backgroundImage: `url(${backdrop_path})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'cover',
                }}
            >
                <div className='home-inner-intro'>
                    <h1>{title}</h1>
                    <p>{overview}</p>
                    <button className='play-btn'>Play</button>
                </div>
            </div>
            <TrendingNow props={trendingNow} />
            <Originals props={originals}/>
        </div>
    );
}
export default HomeIntro;