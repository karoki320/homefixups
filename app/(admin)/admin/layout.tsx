import AdminSidebar from '@/components/admin/AdminSidebar'
import PinGate from '@/components/admin/PinGate'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PinGate>
      <div className="min-h-screen bg-obsidian flex">
        <AdminSidebar />
        <div className="flex-1 ml-64 min-h-screen">
          <main className="p-8">{children}</main>
        </div>
      </div>
    </PinGate>
  )
}
