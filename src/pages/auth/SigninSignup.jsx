import { useState } from "react";
import "./signinsignup.css";
import logo from "../../../public/logo.png";

const SigninSignup = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="Sign_in_container">
      <div className="sign_in_child">
        {/* Left Branding Panel */}
        <div className="auth_brand_panel">
          <img src={logo} alt="University" className="auth_brand_logo" />
          <h2>University Student Portal</h2>
          <p>
            Manage your admission dossier, tuition clearance, coursework, and
            examinations in one unified workspace.
          </p>
        </div>
        <div className="auth_form_panel">
          <div className="auth_tabs">
            <button
              type="button"
              className={`auth_tab_btn ${!isSignUp ? "active" : ""}`}
              onClick={() => setIsSignUp(false)}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth_tab_btn ${isSignUp ? "active" : ""}`}
              onClick={() => setIsSignUp(true)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            {isSignUp && (
              <div className="auth_form_group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="auth_form_group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="auth_form_group">
              <label htmlFor="password">Password</label>
              <div className="auth_input_wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder={isSignUp ? "Create a password" : "Enter your password"}
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  required
                />
                <button
                  type="button"
                  className="auth_toggle_pw"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="auth_form_row">
                <span className="auth_forgot">Forgot password?</span>
              </div>
            )}

            <button type="submit" className="auth_submit_btn">
              {isSignUp ? "Create Applicant Account" : "Sign In to Portal"}
            </button>
          </form>

          <p className="auth_switch_text">
            {isSignUp ? "Already have an account? " : "New applicant? "}
            <span onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? "Sign In" : "Create Account"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SigninSignup;