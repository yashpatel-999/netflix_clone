import './login.css';
import Cookies from 'js-cookie';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();
    const jwtToken=Cookies.get('jwt_token')
    if(jwtToken!==undefined){
        return <Navigate to="/" replace/>
    }
    const displayErrorMessage = (message) => {
        setErrorMessage(message);
    }
    const onUserNameChange = (e) => {
        setUsername(e.target.value);
    }
    const onPasswordChange = (e) => {
        setPassword(e.target.value);
    }
    const onSubmitCredentials = async (e) =>{
        e.preventDefault();
        const user = {
            username: username,
            password: password
        }
        const url="https://apis.ccbp.in/login";
        const options = {
            method: 'POST',
            body: JSON.stringify(user),
        }
        const response = await fetch(url, options);
        const data = await response.json();
        if(response.ok === true){
            Cookies.set('jwt_token', data.jwt_token, { expires: 30 });
            navigate('/', { replace: true });
        }    
        else{
            setUsername('');
            setPassword('');
            displayErrorMessage(data.error_msg);
            setIsError(true);
        }
    }  
    return(
        <div className="login">
             <img className="logo-login" src="https://res.cloudinary.com/dkbwvxds2/image/upload/v1747734347/Group_7399_yr4jer.png"/>
        <div className='login-container'>
            <div className='login-form'>
                <h1>Login</h1>
                <form className='login-form-inner' onSubmit={onSubmitCredentials}>
                    <div className="userDetails">
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" name="username" onChange={onUserNameChange} value={username}/>
                    </div>
                    <div className="userDetails">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" onChange={onPasswordChange} value={password}/>
                    </div>
                    {isError && <p className='error-message'>{errorMessage}</p>}
                    <button type="submit" className='login-btn'>Login</button>
                </form>
            </div>
        </div>
        </div>
    )
}
export default Login;