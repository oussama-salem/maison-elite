import { Link } from "react-router-dom";
import { ROUTES } from "../constants";

const NotFound = () => {
  return (
    <section className="section-y">
      <div className="site-container">
        <div className="mx-auto max-w-xl rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-card)]">
          <p className="text-7xl font-black text-[var(--color-accent)]">404</p>
          <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
          <p className="mt-3 text-[var(--color-text-muted)]">
            This address does not match any active Maison Elite page.
          </p>
          <Link to={ROUTES.home} className="btn-primary mt-6">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
