import React, { useState } from 'react'
import regimg from "../../../assets/Authentication-bro.svg"
import { Link, useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import * as zod from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { calllogApi } from '../../../apis/authapi'



const schema = zod
  .object({
    email:zod.email(),
    password:zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,"password is not valid")
   
  })

export default function Login() {

    const [isloading, setisloading] = useState(false)
    const [error, seterror] = useState(null)
    const route = useNavigate()

  
 const {register , handleSubmit , formState:{errors}} = useForm({
  mode:"onChange", resolver:zodResolver(schema)
 });

 function handleLogin(data){

  setisloading(true)

  // console.log("hello every body", data);
   calllogApi(data)
  .then((res)=>{
    console.log(res)
    seterror(null)
    localStorage.setItem("token",res.data.token)

    route("/")
  })
 .catch((err) =>{
    // console.log(err.response.data.msg);
    seterror(err.response.data.msg)
    
  } )
  .finally(()=>setisloading(false))
  

 }


  return (
    <div className="login-container">
      <div className="login-content">
        {/* Image Section */}
        <div className="login-image-section">
          <img src={regimg} className="login-image" alt="Authentication" />
        </div>

        {/* Form Section */}
        <div className="login-form-section">
          <div className="login-form-container">
            <h1 className="login-title">Sign In</h1>
            <p className="login-subtitle">Welcome back! Please sign in to your account.</p>

            <form onSubmit={handleSubmit(handleLogin)} className="login-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  {...register("email")} 
                  className="form-input" 
                  type="email" 
                  placeholder="Enter your email" 
                />
                {errors.email && (
                  <p className="error-message">{errors.email.message}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input 
                  {...register("password")} 
                  className="form-input" 
                  type="password" 
                  placeholder="Enter your password" 
                />
                {errors.password && (
                  <p className="error-message">{errors.password.message}</p>
                )}
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={isloading}
              >
                {isloading ? (
                  <>
                    <span className="loader me-2"></span>
                    Signing In...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

              {error && (
                <p className="error-display">{error}</p>
              )}

              <div className="auth-link">
                <p>Don't have an account? <Link to="/register" className="link">Sign up</Link></p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .login-container {
          width: 100%;
          height: 100%;
        }

        .login-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: center;
          min-height: 100%;
        }

        .login-image-section {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }

        .login-image {
          width: 100%;
          max-width: 400px;
          height: auto;
        }

        .login-form-section {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }

        .login-form-container {
          width: 100%;
          max-width: 400px;
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          border: 1px solid #e5e7eb;
        }

        .login-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          text-align: center;
          margin-bottom: 0.5rem;
        }

        .login-subtitle {
          color: #6b7280;
          text-align: center;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .login-form {
          width: 100%;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
        }

        .form-input {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: #f9fafb;
        }

        .form-input:focus {
          outline: none;
          border-color: #1ebbcc;
          background: white;
          box-shadow: 0 0 0 3px rgba(30, 187, 204, 0.1);
        }

        .error-message {
          color: #ef4444;
          font-size: 0.875rem;
          margin-top: 0.25rem;
        }

        .submit-button {
          width: 100%;
          padding: 0.875rem 1rem;
          background: linear-gradient(135deg, #92e3af, #10b981);
          color: white;
          border: none;
          border-radius: 0.75rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-bottom: 1rem;
        }

        .submit-button:hover:not(:disabled) {
          background: linear-gradient(135deg, #10b981, #059669);
          transform: translateY(-1px);
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }

        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .error-display {
          color: #f59e0b;
          text-align: center;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }

        .auth-link {
          text-align: center;
        }

        .auth-link p {
          color: #6b7280;
          margin: 0;
        }

        .link {
          color: #1ebbcc;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .link:hover {
          color: #059669;
          text-decoration: underline;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .login-content {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .login-image-section {
            padding: 1rem;
            order: 2;
          }

          .login-image {
            max-width: 300px;
          }

          .login-form-section {
            padding: 1rem;
            order: 1;
          }

          .login-form-container {
            padding: 1.5rem;
            max-width: 100%;
          }

          .login-title {
            font-size: 1.75rem;
          }
        }

        @media (max-width: 480px) {
          .login-form-container {
            padding: 1rem;
            margin: 0;
          }

          .login-title {
            font-size: 1.5rem;
          }

          .login-subtitle {
            font-size: 0.875rem;
          }

          .form-input {
            padding: 0.75rem;
            font-size: 16px; /* Prevents zoom on iOS */
          }

          .submit-button {
            padding: 0.75rem;
          }
        }
      `}</style>
    </div>
  )
}