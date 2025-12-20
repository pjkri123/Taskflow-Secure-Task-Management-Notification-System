const Dashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Top Navbar */}
      <header className="h-16 bg-white shadow flex items-center px-6">
        <h1 className="text-xl font-bold text-indigo-600">TaskFlow Dashboard</h1>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Welcome 👋</h2>
        <p className="text-gray-600">
          This is your full-page dashboard.
        </p>
      </main>
    </div>
  )
}

export default Dashboard