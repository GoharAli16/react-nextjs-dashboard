'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { formatRelativeTime } from '@/lib/utils'

const activities = [
  {
    id: 1,
    user: {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/avatars/john.jpg',
    },
    action: 'created a new project',
    target: 'E-commerce Dashboard',
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
  },
  {
    id: 2,
    user: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      avatar: '/avatars/jane.jpg',
    },
    action: 'updated',
    target: 'User Management',
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
  },
  {
    id: 3,
    user: {
      name: 'Mike Johnson',
      email: 'mike@example.com',
      avatar: '/avatars/mike.jpg',
    },
    action: 'deleted',
    target: 'Old Analytics Report',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
  },
  {
    id: 4,
    user: {
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      avatar: '/avatars/sarah.jpg',
    },
    action: 'commented on',
    target: 'API Documentation',
    timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
  },
  {
    id: 5,
    user: {
      name: 'David Brown',
      email: 'david@example.com',
      avatar: '/avatars/david.jpg',
    },
    action: 'shared',
    target: 'Design System',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
                <AvatarFallback>
                  {activity.user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className="font-medium">{activity.user.name}</span>{' '}
                  <span className="text-gray-600 dark:text-gray-400">
                    {activity.action}
                  </span>{' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {formatRelativeTime(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
