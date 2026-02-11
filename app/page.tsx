import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Mini Project</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin"
            className="block px-8 py-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <h2 className="text-2xl font-semibold">Admin Panel</h2>
            <p className="text-sm mt-2 opacity-90">Manage menu & settings</p>
          </Link>
          
          <Link
            href="/cashier"
            className="block px-8 py-6 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            <h2 className="text-2xl font-semibold">Cashier</h2>
            <p className="text-sm mt-2 opacity-90">Take orders</p>
          </Link>
          
          <Link
            href="/display"
            className="block px-8 py-6 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            <h2 className="text-2xl font-semibold">Display</h2>
            <p className="text-sm mt-2 opacity-90">Order queue</p>
          </Link>
        </div>
      </div>
    </div>
  )
}