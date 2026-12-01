import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page-container">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>

      <Link to="/">Return Home</Link>
    </div>
  );
}

export default NotFound;