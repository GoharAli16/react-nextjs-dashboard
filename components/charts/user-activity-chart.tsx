'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { day: 'Mon', users: 4000, sessions: 2400 },
  { day: 'Tue', users: 3000, sessions: 1398 },
  { day: 'Wed', users: 2000, sessions: 9800 },
  { day: 'Thu', users: 2780, sessions: 3908 },
  { day: 'Fri', users: 1890, sessions: 4800 },
  { day: 'Sat', users: 2390, sessions: 3800 },
  { day: 'Sun', users: 3490, sessions: 4300 },
]

export function UserActivityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="day" 
                className="text-sm"
                tick={{ fill: 'currentColor' }}
              />
              <YAxis 
                className="text-sm"
                tick={{ fill: 'currentColor' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
                formatter={(value: number, name: string) => [
                  value.toLocaleString(),
                  name === 'users' ? 'Users' : 'Sessions'
                ]}
                labelFormatter={(label) => `Day: ${label}`}
              />
              <Bar
                dataKey="users"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="sessions"
                fill="hsl(var(--chart-2))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
