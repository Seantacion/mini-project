import Sidebar from '@/components/ui/Sidebar'
import Header from '@/components/ui/Header'

const adminMenuItems = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/menu', label: 'Menu Management' },
  { href: '/admin/orders', label: 'Orders' },
  { href: '/admin/settings', label: 'Settings' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar items={adminMenuItems} />
      
      <div className="flex-1">
        <Header title="Admin Panel" />
        <main className="p-6 bg-gray-50 min-h-[calc(100vh-73px)]">
          {children}
        </main>
      </div>
    </div>
  )
}