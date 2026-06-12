import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, LogOut, Store } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { disconnectStore } from '@/api/auth.api'
import { getErrorMessage } from '@/api/axios'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export function Navbar({ onMenuClick }) {
  const navigate = useNavigate()
  const { storeInfo, clearToken } = useAuthStore()
  const [disconnectOpen, setDisconnectOpen] = useState(false)
  const [disconnecting, setDisconnecting] = useState(false)

  const storeDomain =
    storeInfo?.shop_domain ||
    storeInfo?.shopDomain ||
    storeInfo?.shop ||
    storeInfo?.domain ||
    'Connected Store'

  const handleDisconnect = async () => {
    setDisconnecting(true)
    try {
      await disconnectStore()
      clearToken()
      toast.success('Store disconnected')
      navigate('/connect')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setDisconnecting(false)
      setDisconnectOpen(false)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#2a2a2a] bg-[#0f0f0f]/80 px-4 backdrop-blur-sm lg:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-lg p-2 text-[#666666] transition-colors hover:bg-white/5 hover:text-[#f5f5f5] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 sm:flex">
            <Store className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-[#f5f5f5]">{storeDomain}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDisconnectOpen(true)}
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Disconnect</span>
          </Button>
        </div>
      </header>

      <Dialog open={disconnectOpen} onOpenChange={setDisconnectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Disconnect store?</DialogTitle>
            <DialogDescription>
              This will remove your connection to {storeDomain}. You&apos;ll need to reconnect to continue using Shopiops.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDisconnectOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDisconnect} disabled={disconnecting}>
              {disconnecting ? 'Disconnecting…' : 'Disconnect'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
