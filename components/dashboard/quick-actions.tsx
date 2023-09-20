'use client'

import { Button } from '@/components/ui/button'
import { Plus, Download, Upload, Settings } from 'lucide-react'

export function QuickActions() {
  return (
    <div className="flex items-center space-x-2">
      <Button size="sm" variant="outline">
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>
      <Button size="sm" variant="outline">
        <Upload className="h-4 w-4 mr-2" />
        Import
      </Button>
      <Button size="sm" variant="outline">
        <Settings className="h-4 w-4 mr-2" />
        Settings
      </Button>
      <Button size="sm">
        <Plus className="h-4 w-4 mr-2" />
        Add New
      </Button>
    </div>
  )
}
