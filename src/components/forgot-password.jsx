import { Link } from "react-router-dom";

export function ForgotPassword() {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <form className="form-control text-center" style={{ width: '500px', padding: '30px' }}>
        <h5>Reset your password</h5>
        <div>
          We will send you an email to reset your password
        </div>
        <div className="mt-4">
          <input type="email" placeholder="Enter your email" className="form-control py-2" />
        </div>
        <div className="mt-4">
          <button className="btn btn-success py-2 w-100">SUBMIT</button>
        </div>
        <div className="mt-3 text-start">
          <Link to="/login" className="text-dark text-decoration-none">Back to Login</Link>
        </div>
      </form>
    </div>
  )
}