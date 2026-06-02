import AdminSidebar from '@/components/admin/AdminSidebar'
import PinGate from '@/components/admin/PinGate'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PinGate>
      <div className="min-h-screen bg-obsidian flex">
        <AdminSidebar />
        {/* lg: offset for desktop sidebar; mobile: top padding for mobile header */}
        <div className="flex-1 lg:ml-64 min-h-screen">
          <main className="p-4 md:p-6 lg:p-8 pt-20 lg:pt-8">{children}</main>
        </div>
      </div>
    </PinGate>
  )
}
