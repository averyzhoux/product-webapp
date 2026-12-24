import { Link, useLocation } from "react-router";

export function NotFound() {
	const pathname = useLocation().pathname;
	return (
		<main className="nf">
			<div className="nf-code">404</div>
			<h1 className="nf-title">This page does not exist.</h1>
			<p className="nf-text">
				The page you requested could not be found. It may have been moved, removed,
				or the URL may contain an error.
			</p>
			<p className="nf-ref">
				Reference: <span>{pathname}</span>
			</p>
			<div className="nf-actions">
				<Link className="nf-btn nf-btn-primary" to="/">
					Back to Home
				</Link>
				<Link className="nf-btn" to="/search">
					Search
				</Link>
			</div>
			<footer className="nf-foot">Product Webapp · Edge Network</footer>
		</main>
	);
}
