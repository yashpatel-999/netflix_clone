import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './reactSlick.css'

const ReactSlick = ({props}) => {
  const dataList=props;
  console.log(dataList)
  const settings = {
  dots: false,
  infinite: true,
  speed: 100,
  slidesToShow: 5,
  slidesToScroll: 1,
  arrows: true,
  swipeToSlide: true,
  touchMove: true,
  cssEase: "ease-in-out",
  responsive: [
    {
      breakpoint: 1280,
      settings: { slidesToShow: 6 },
    },
    {
      breakpoint: 1024,
      settings: { slidesToShow: 6 },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 4 },
    },
    {
      breakpoint: 640,
      settings: { slidesToShow: 4 },
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 3 },
    },
  ],
};

  return (
    
      <Slider {...settings}>
        {dataList.map((eachItem) => (
          <div key={eachItem.id} >
            <img
              src={eachItem.poster_path}
              className="trending-now-img"
            />
          </div>
        ))}
      </Slider>
  );
};

export default ReactSlick;
