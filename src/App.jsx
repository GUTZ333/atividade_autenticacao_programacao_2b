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
              <label htmlFor="connector">Manter conectado</label>
            </div>

            <a href='#' id='forgot-password'>esqueceu a senha?</a>
          </form>
        </div>
      </div>
    </>
  )
}

export default App
