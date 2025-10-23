import './SignUp.css'

function SignUp() {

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
          </form>
        </div>
      </div>
    </>
  )
}

export default SignUp;
