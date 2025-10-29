import { Link } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <>
      <div id='container'>
        <div id='sign-in'>
          <h1>Login</h1>
          <form>
            <label htmlFor="user">User: </label>
            <input type="text" id='user' />

            <label htmlFor="password">Password: </label>
            <input type="text" id='password' />

            <div id='check-connector'>
              <input type="checkbox" id='connector' />
              <label htmlFor="connector">stay connected</label>
            </div>

            <a href='/sign-up' id='sign-up-link'>sign-up</a>
            {/* <a href='#' id='sign-up'>sign up</a> */}

            <button type="submit">Sign IN</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
