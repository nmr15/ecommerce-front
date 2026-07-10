import { Button, Input } from '../components/importComponents'
import './auth.scss'

const Login = () =>
{
  return (
    <>
      <div className="auth-container">
        <div className="auth">
          <div className="auth-heading">
            <h2>Login</h2>
          </div>
          <form className="auth-form">
            <Input type={"email"} name={"email"} value={email}  placeholder={"Email address"} />
            <Input type={"password"} name={"password"} value={password} placeholder={"Password"} />
            <Button variant={"accent"} text={"Submit"} />
          </form>
        </div>
      </div>
    </>
  )
}

export default Login
