
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "./header";
import Footer from "./footer";

export function Register() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  let navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!firstName || !lastName || !email || !password) {
      setError('Please fill all fields');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('users'));

    const alreadyRegistered = storedUsers.some((user) => user.email.toLowerCase() === email.toLowerCase());

    if (alreadyRegistered) {
      setError('This email is already registered');
      return;
    }
    storedUsers.push({ firstName, lastName, email, password });
    localStorage.setItem("users", JSON.stringify(storedUsers));
    navigate('/login');
  }
  return (
    <div>
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <form onSubmit={handleSubmit} className="form-control text-center" style={{ width: '750px', padding: '30px' }}>
          <h5>Create Account</h5>
          <div className="mt-4 d-flex justify-content-center gap-2">
            <button className="btn btn-primary bi bi-facebook mx-1"> Facebook</button>
            <button className="btn btn-danger bi bi-google"> Google</button>
          </div>
          {error && <div className="alert alert-danger mt-3">{error}</div>}
          <div>
            <input
              type="text"
              placeholder="First name"
              className="mt-5 py-2 border-1 form-control"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)} />
          </div>

          <div>
            <input
              type="text"
              placeholder="Last name"
              className="mt-3 py-2 border-1 form-control"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)} />
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              className="mt-3 py-2 border-1 form-control"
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

          <div className="mt-4">
            <button type="submit" className="btn btn-success py-2 w-100">CREATE</button>
          </div>

          <Link to="/">
            <div className="mt-2 text-start text-dark text-decoration-underline">Return to store</div>
          </Link>
        </form>
      </div>
      <Footer />
    </div>
  )
}