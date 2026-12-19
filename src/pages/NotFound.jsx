import { Link } from 'react-router-dom'

// Real 404 page. Before, every unknown URL showed the home page with a 200 status,
// which Google reports as "soft 404" and can treat as duplicate content.
export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div>
        <h1>Page not found</h1>
        <p>The page you are looking for has moved or no longer exists.</p>
        <p><Link to="/" className="btn btn-grad">Back to the home page</Link></p>
      </div>
    </section>
  )
}
