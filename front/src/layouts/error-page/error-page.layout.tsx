import React from "react";
import { Link } from "react-router-dom";
import "./error-page.styles.scss";

const ErrorPageLayout: React.FC = () => {
  return (
    <div className="error-page-layout">
      <div className="error-card">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="back-home-btn">
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPageLayout;
