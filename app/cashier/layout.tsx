import Sidebar from '@/components/ui/Sidebar'
import Header from '@/components/ui/Header'

const cashierMenuItems = [
  { href: '/cashier', label: 'New Order' },
  { href: '/cashier/orders', label: 'Order List' },
]

export default function CashierLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar items={cashierMenuItems} />
      
      <div className="flex-1">
        <Header title="Cashier" />
        <main className="p-6 bg-gray-50 min-h-[calc(100vh-73px)]">
          {children}
        </main>
      </div>
    </div>
  )
}