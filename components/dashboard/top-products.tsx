'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    sales: 1250,
    revenue: 125000,
    growth: '+12.5%',
    status: 'trending',
  },
  {
    id: 2,
    name: 'Smart Watch',
    sales: 980,
    revenue: 196000,
    growth: '+8.2%',
    status: 'popular',
  },
  {
    id: 3,
    name: 'Laptop Stand',
    sales: 750,
    revenue: 37500,
    growth: '+15.3%',
    status: 'trending',
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    sales: 650,
    revenue: 65000,
    growth: '+5.7%',
    status: 'stable',
  },
  {
    id: 5,
    name: 'Phone Case',
    sales: 1200,
    revenue: 24000,
    growth: '+22.1%',
    status: 'trending',
  },
]

export function TopProducts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id} className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {product.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {product.sales.toLocaleString()} sales
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge
                  variant={
                    product.status === 'trending'
                      ? 'default'
                      : product.status === 'popular'
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {product.status}
                </Badge>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    ${product.revenue.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    {product.growth}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
