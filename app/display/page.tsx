export default function DisplayPage() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Order Queue</h1>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Preparing */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Preparing</h2>
          <div className="space-y-4">
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <span className="text-3xl font-bold">#001</span>
                <span className="text-gray-400">Table 5</span>
              </div>
              <ul className="text-gray-300 space-y-1">
                <li>2x Nasi Goreng</li>
                <li>1x Es Teh</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ready */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-green-400">Ready</h2>
          <div className="space-y-4">
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <span className="text-3xl font-bold">#002</span>
                <span className="text-gray-400">Table 3</span>
              </div>
              <ul className="text-gray-300 space-y-1">
                <li>1x Mie Goreng</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}