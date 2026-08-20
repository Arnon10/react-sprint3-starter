import { AppCard } from '../cmps/AppCard.jsx'
import { showSuccessMsg } from '../services/event-bus.service.js'
const { Link, NavLink } = ReactRouterDOM

export function Home() {
    return <section className="home">
        <h1>Appsus</h1>
        <h2>Your favorite apps in one place</h2>
        {/* <button onClick={() => showSuccessMsg('Yep, that works')}>Show Msg</button> */}
        <div className="app-cards">
            <AppCard
                title="Mail"
                icon="✉️"
                description="Your personal mailbox"
                to="/mail"
            />
            <AppCard
                title="Notes"
                icon="📝"
                description="Keep your thoughts organized"
                to="/note"
            />
        </div>
    </section>
}