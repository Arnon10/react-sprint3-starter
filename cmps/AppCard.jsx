const { Link } = ReactRouterDOM

export function AppCard({ title, icon, description, to }) {
    return(
        <Link to={to} className="app-card">
            <div className="app-card-icon">{icon}</div>
            <h2>{title}</h2>
            <p>{description}</p>
        </Link>
    )
}
