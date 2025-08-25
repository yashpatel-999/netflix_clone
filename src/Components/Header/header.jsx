import { Link } from "react-router-dom";
import './header.css'
const Header = () => {
    return(
        <div className="header-container">
            <div className="inner-header">
            <div className="logo-container">
                <img src="https://res.cloudinary.com/dkbwvxds2/image/upload/v1747734347/Group_7399_yr4jer.png" className="logo-img"/>
                <div>
                    <Link to="/" className="nav-items">Home</Link>
                    <Link to="/popular" className="nav-items">Popular</Link>
                </div>
            </div>    
                <div className="header-icons">
                    <Link to="/search" className="nav-items">
                        <img src="https://res.cloudinary.com/dkbwvxds2/image/upload/v1747673246/search_dq9yss.png" className="search-img"/>
                    </Link>
                    <Link to="/account" className="nav-items">
                        <img src="https://res.cloudinary.com/dkbwvxds2/image/upload/v1747673403/Avatar_pxojch.png" className="account-img"/>
                    </Link>
                </div>    
            </div>
        </div>
    )
}
export default Header;   