import AppCard from '../components/AppCard'
import { apps } from '../data/apps'

function LandingPage() {
  return (
    <div className="landing-page">
      <header className="header">
        <h1 className="title">My Portfolio</h1>
        <p className="subtitle">Explore my applications</p>
      </header>

      <main className="cards-container">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} All rights reserved</p>
      </footer>
    </div>
  )
}

export default LandingPage
