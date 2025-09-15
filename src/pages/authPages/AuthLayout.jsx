import React from 'react'
import { Outlet } from 'react-router'
import logoimg from "../../assets/Notes-bro.svg"

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-header">
          <h1 className="auth-brand">
            Note <span className="brand-accent">App</span>
          </h1>
          <img src={logoimg} className="auth-logo" alt="Note App Logo" />
        </div>
        <div className="auth-content">
          <Outlet/>
        </div>
      </div>
      
      <style jsx>{`
        .auth-layout {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #ddf6ee 0%, #eaf3eb 100%);
          padding: 1rem;
        }

        .auth-container {
          width: 100%;
          max-width: 1200px;
          background: #f9fffb;
          border: 2px solid #1ebbcc;
          border-radius: 1.5rem;
          position: relative;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .auth-header {
          position: absolute;
          top: 1rem;
          left: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          z-index: 10;
        }

        .auth-brand {
          font-size: 1.5rem;
          font-weight: 800;
          color: #1f2937;
          margin: 0;
        }

        .brand-accent {
          color: #92e3a9;
        }

        .auth-logo {
          width: 40px;
          height: 40px;
        }

        .auth-content {
          width: 100%;
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        @media (max-width: 768px) {
          .auth-layout {
            padding: 0.5rem;
          }

          .auth-container {
            border-radius: 1rem;
            margin: 0;
          }

          .auth-header {
            top: 0.75rem;
            left: 0.75rem;
          }

          .auth-brand {
            font-size: 1.25rem;
          }

          .auth-logo {
            width: 32px;
            height: 32px;
          }

          .auth-content {
            padding: 1rem;
            min-height: 70vh;
          }
        }

        @media (max-width: 480px) {
          .auth-layout {
            padding: 0.25rem;
          }

          .auth-container {
            border-radius: 0.75rem;
          }

          .auth-header {
            top: 0.5rem;
            left: 0.5rem;
          }

          .auth-brand {
            font-size: 1.125rem;
          }

          .auth-logo {
            width: 28px;
            height: 28px;
          }

          .auth-content {
            padding: 0.75rem;
          }
        }
      `}</style>
    </div>
  )
}
