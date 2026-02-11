'use client'

export default function Header({ title }: { title: string }) {
  const handleLogout = () => {
    // Nanti implement logout logic
    console.log('Logout')
  }

  return (
    <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
      <h2 className="text-2xl font-semibold">{title}</h2>
      
      <div className="flex items-center gap-4">
        <span className="text-gray-600">Admin User</span>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </header>
  )
}