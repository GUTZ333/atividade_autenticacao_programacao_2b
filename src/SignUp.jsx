import './SignUp.css'

function SignUp() {

  return (
    <>
      <div id='container'>
        <div id='sign-up'>
          <h1>Sign UP</h1>
          <form>
            <label htmlFor="name">Name: </label>
            <input type="text" id='name' />

            <label htmlFor="email">Email: </label>
            <input type="text" id='email' />

            <label htmlFor="password">Password: </label>
            <input type="text" id='password' />

            <a href='/' id='sign-in-link'>sign-up</a>

            <button type='submit'>Sign UP</button>
          </form>
        </div>
      </div>
      
    </>
  )
}

export default SignUp;
