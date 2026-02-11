export default function CashierPage() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {/* Menu List */}
      <div className="col-span-2 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Menu</h2>
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="border rounded p-4 cursor-pointer hover:bg-gray-50">
              <h3 className="font-semibold">Nasi Goreng {i}</h3>
              <p className="text-gray-600">Rp 25,000</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Order</h2>
        <p className="text-gray-500 text-sm">No items yet</p>
        
        <div className="mt-6 pt-4 border-t">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>Rp 0</span>
          </div>
          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>Rp 0</span>
          </div>
          
          <button className="w-full mt-4 px-4 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
            Submit Order
          </button>
        </div>
      </div>
    </div>
  )
}