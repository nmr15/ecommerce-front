import { useState } from "react"
import { Button, Input } from '../components/importComponents'
import axios from 'axios'

const Register = () => 
{
  // const [formData, setFormData] = useState({
  //   username: '',
  //   password: '',
  //   email: ''
  // });

  const [message, setMessage] = useState('');

  // const { username, password, email } = formData;

  // const changeHandler = (e) =>
  // {
  //   setFormData({ ...formData, [e.target.name]: e.target.value});
  //   console.log(formData);
  // };

  // const formSubmit = async (e) =>
  // {
  //   e.preventDefault();

  //   try
  //   {
  //     const res = await axios.post('http://localhost:5000/api/auth/register',
  //     {
  //       username, password, email
  //     });
  //     setMessage('Registration successful');
  //   }
  //   catch (err)
  //   {
  //     console.error(err);
  //     setMessage('Registration failed');
  //   }
  // };

  return (
    <>
      <div className="auth-container">
        <div className="auth">
          <div className="auth-heading">
            <h2>Register</h2>
          </div>
          <form className="auth-form">
            <Input type={"text"} name={"firstName"} value={"firstName"}  placeholder={"First name"} />
            <Input type={"text"} name={"lastName"} value={"lastName"}  placeholder={"Last name"} />
            <Input type={"password"} name={"password"} value={"password"}  placeholder={"Password"} />
            <Input type={"email"} name={"email"} value={"email"}  placeholder={"Email address"} />
            <Input type={"number"} name={"phone"} value={"phone"}  placeholder={"Phone No."} />
            <Button variant={"accent"} text={"Submit"} />
          </form>
        </div>
      </div>
    </>
  )
}

export default Register
