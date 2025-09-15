import React, { useState } from 'react'
import regimg from "../../../assets/Authentication-bro.svg"
import { Link, useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import * as zod from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import { callRegApi } from '../../../apis/authapi'



const schema = zod
  .object({
    name:zod.string().max(22,"the max length 22 char"),
    email:zod.email(),
    password:zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,"password is not valid"),
    age:zod.string().refine((data)=> data >= 18 , "the age must be 18" ),
    phone:zod.string().regex(/^01[0125][0-9]{8}$/,"the phone is not valid")
    
  })

export default function Register() {

    const [isloading, setisloading] = useState(false)
    const [error, seterror] = useState(null)
    const route = useNavigate()

  
 const {register , handleSubmit , formState:{errors}} = useForm({
  mode:"onChange", resolver:zodResolver(schema)
 });

 function handleRegister(data){

  setisloading(true)

  // console.log("hello every body", data);
   callRegApi(data)
  .then((res)=>{
    console.log(res);
    seterror(null)
    route("/login")
  })
 .catch((err) =>{
    // console.log(err.response.data.msg);
    seterror(err.response.data.msg)
    
  } )
 .finally(()=>setisloading(false))
  

 }


  return (
    <div className="register-container">
      <div className="register-content">
        {/* Image Section */}
        <div className="register-image-section">
          <img src={regimg} className="register-image" alt="Authentication" />
        </div>

        {/* Form Section */}
        <div className="register-form-section">
          <div className="register-form-container">
            <h1 className="register-title">Sign Up</h1>
            <p className="register-subtitle">Create your account to get started.</p>

            <form onSubmit={handleSubmit(handleRegister)} className="register-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    {...register("name")} 
                    className="form-input" 
                    type="text" 
                    placeholder="Enter your full name" 
                  />
                  {errors.name && (
                    <p className="error-message">{errors.name.message}</p>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input 
                    {...register("age")} 
                    className="form-input" 
                    type="number" 
                    placeholder="Enter your age" 
                  />
                  {errors.age && (
                    <p className="error-message">{errors.age.message}</p>
                  )}
                </div>
              </div>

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
                <label className="form-label">Phone Number</label>
                <input 
                  {...register("phone")} 
                  className="form-input" 
                  type="tel" 
                  placeholder="Enter your phone number" 
                />
                {errors.phone && (
                  <p className="error-message">{errors.phone.message}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input 
                  {...register("password")} 
                  className="form-input" 
                  type="password" 
                  placeholder="Create a strong password" 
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
                    Creating Account...
                  </>
                ) : (
                  "Sign Up"
                )}
              </button>

              {error && (
                <p className="error-display">{error}</p>
              )}

              <div className="auth-link">
                <p>Already have an account? <Link to="/login" className="link">Sign in</Link></p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .register-container {
          width: 100%;
          height: 100%;
        }

        .register-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: center;
          min-height: 100%;
        }

        .register-image-section {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }

        .register-image {
          width: 100%;
          max-width: 400px;
          height: auto;
        }

        .register-form-section {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }

        .register-form-container {
          width: 100%;
          max-width: 450px;
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          border: 1px solid #e5e7eb;
        }

        .register-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          text-align: center;
          margin-bottom: 0.5rem;
        }

        .register-subtitle {
          color: #6b7280;
          text-align: center;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .register-form {
          width: 100%;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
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

        .password-requirements {
          margin-top: 0.5rem;
          padding: 0.75rem;
          background: #f8fafc;
          border-radius: 0.5rem;
          border: 1px solid #e2e8f0;
        }

        .requirements-text {
          font-size: 0.8rem;
          color: #6b7280;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .requirements-list {
          margin: 0;
          padding-left: 1rem;
          font-size: 0.75rem;
          color: #6b7280;
        }

        .requirements-list li {
          margin-bottom: 0.25rem;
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
          .register-content {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .register-image-section {
            padding: 1rem;
            order: 2;
          }

          .register-image {
            max-width: 300px;
          }

          .register-form-section {
            padding: 1rem;
            order: 1;
          }

          .register-form-container {
            padding: 1.5rem;
            max-width: 100%;
          }

          .register-title {
            font-size: 1.75rem;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }

        @media (max-width: 480px) {
          .register-form-container {
            padding: 1rem;
            margin: 0;
          }

          .register-title {
            font-size: 1.5rem;
          }

          .register-subtitle {
            font-size: 0.875rem;
          }

          .form-input {
            padding: 0.75rem;
            font-size: 16px; /* Prevents zoom on iOS */
          }

          .submit-button {
            padding: 0.75rem;
          }

          .password-requirements {
            padding: 0.5rem;
          }

          .requirements-text {
            font-size: 0.75rem;
          }

          .requirements-list {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </div>
  )
}