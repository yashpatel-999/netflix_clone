import Header from "../Header/header.jsx";
import './home.css'
import HomeIntro from "./homeIntro/homeIntro.jsx";
import Cookies from "js-cookie";
import { Navigate } from "react-router";
const Home=()=>{
    const jwtToken=Cookies.get('jwt_token');
    if(jwtToken===undefined){
        return <Navigate to="/login"/>
    }    
    return(
        <div>
            <Header/>
            <HomeIntro/>
        </div>
    )
}
export default Home;