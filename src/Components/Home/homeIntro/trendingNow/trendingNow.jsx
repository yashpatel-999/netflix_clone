
import React from 'react';
import './trendingNow.css';
import ReactSlick from '../reactSlick/reactSlick';
const TrendingNow = ({props}) => {
    return (
        <div className="trending-movies-conatiner">
            <div className="trending-now-container">
            <h2>Trending Now</h2>
            <ReactSlick props={props}/>
            </div>
        </div>
    );
};
export default TrendingNow;    