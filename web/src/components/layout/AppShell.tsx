import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { BottomPanel } from './BottomPanel'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-hidden p-4">
            {children}
          </main>
          <BottomPanel />
        </div>
      </div>
    </div>
  )
}
