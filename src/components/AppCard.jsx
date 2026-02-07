function AppCard({ app }) {
  const handleOpenApp = () => {
    // Navigate to the sub-app
    window.location.href = app.path
  }

  return (
    <div className="app-card">
      <div className="card-content">
        <h2 className="card-title">{app.name}</h2>
        <p className="card-description">{app.description}</p>
        <button 
          className="card-button" 
          onClick={handleOpenApp}
          aria-label={`Open ${app.name}`}
        >
          Open App
        </button>
      </div>
    </div>
  )
}

export default AppCard
