import React from 'react';
import './originals.css';
import ReactSlick from '../reactSlick/reactSlick';
const Originals = ({props}) => {
    return (
        <div className="originals-movies-conatiner">
            <div className="originals-now-container">
            <h2>Trending Now</h2>
            <ReactSlick props={props}/>
            </div>
        </div>
    );
};
export default Originals;    