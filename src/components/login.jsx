import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "./header";
import Footer from "./footer";

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  let navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      setError('Please fill all fields');
      return;
    }
    const storedUsers = JSON.parse(localStorage.getItem('users'));
    const user = storedUsers.find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password);
    if (!user) {
      setError("Invalid email or password");
      return;
    }
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    navigate('/')
  };
  return (
    <div>
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <form onSubmit={handleSubmit} className="form-control text-center" style={{ width: '750px', padding: '30px' }}>
          <h5>Login</h5>
          <div>
            Don't have account yet?<Link to="/register" className="text-decoration-none"><span className="text-dark  fs-5">Create account</span></Link>
          </div>
          <div className="mt-4 d-flex justify-content-center gap-2">
            <button className="btn btn-primary bi bi-facebook mx-1"> Facebook</button>
            <button className="btn btn-danger bi bi-google"> Google</button>
          </div>
          {error && <div className="alert alert-danger mt-3">{error}</div>}
          <div>
            <input
              type="text"
              placeholder="Email"
              className="mt-5 py-2 border-1 form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              className="mt-3 py-2 border-1 form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="mt-2 text-start">
            <Link to="/forgot-password" className=" text-dark text-decoration-none">Forgot your password?</Link>
          </div>
          <div className="mt-4">
            <button type="submit" className="btn btn-success py-2 w-100">SIGN IN</button>
          </div>
          <Link to="/"><div className="mt-2 text-start text-dark text-decoration-underline">Return to store</div></Link>
        </form>
      </div>
      <Footer />
    </div>
  )
}