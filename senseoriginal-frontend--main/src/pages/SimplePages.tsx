import React from 'react';
import { motion } from 'motion/react';
import { DataTable } from '../components/common/DataTable';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { carts, wishlists, reviews, searchQueries, notifications, addresses } from '../lib/mockData';
import { formatRelativeTime, formatCurrency, formatDate, getStatusColor } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '../components/ui/button';
import { CheckCircle, XCircle, TrendingUp, Search as SearchIcon } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function CartMonitoring() {
  const columns = [
    { key: 'id', label: 'Cart ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'items', label: 'Items', sortable: true },
    { key: 'total', label: 'Total', sortable: true, render: (value: number) => formatCurrency(value) },
    { key: 'lastUpdated', label: 'Last Updated', sortable: true, render: (value: string) => formatRelativeTime(value) },
    { key: 'status', label: 'Status', sortable: true, render: (value: string) => <Badge className={getStatusColor(value)}>{value}</Badge> }
  ];

  const activeCarts = carts.filter(c => c.status === 'Active').length;
  const abandonedCarts = carts.filter(c => c.status === 'Abandoned').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Cart Monitoring</h1>
        <p className="text-gray-500 dark:text-gray-400">Track active and abandoned carts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Active Carts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-green-600 dark:text-green-400">{activeCarts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Abandoned Carts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-orange-600 dark:text-orange-400">{abandonedCarts}</div>
          </CardContent>
        </Card>
      </div>

      <DataTable columns={columns} data={carts} />
    </div>
  );
}

export function WishlistOverview() {
  const columns = [
    { key: 'id', label: 'Item ID', sortable: true },
    { key: 'product', label: 'Product', sortable: true },
    { key: 'count', label: 'Wishlisted By', sortable: true },
    { key: 'category', label: 'Category', sortable: true, render: (value: string) => <Badge variant="outline">{value}</Badge> }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Wishlist Overview</h1>
        <p className="text-gray-500 dark:text-gray-400">Popular wishlisted items and insights</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Most Wishlisted Products</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={wishlists.slice(0, 8)}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
              <XAxis dataKey="product" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#ec4899" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <DataTable columns={columns} data={wishlists} />
    </div>
  );
}

export function ReviewModeration() {
  const handleApprove = (review: any) => {
    toast.success(`Review approved`);
  };

  const handleReject = (review: any) => {
    toast.error(`Review rejected`);
  };

  const columns = [
    { key: 'id', label: 'Review ID', sortable: true },
    { key: 'product', label: 'Product', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'rating', label: 'Rating', sortable: true, render: (value: number) => '⭐'.repeat(value) },
    { key: 'comment', label: 'Comment', sortable: false },
    { key: 'date', label: 'Date', sortable: true, render: (value: string) => formatDate(value) },
    { key: 'status', label: 'Status', sortable: true, render: (value: string) => <Badge className={getStatusColor(value)}>{value}</Badge> }
  ];

  const ratingDistribution = [
    { rating: '5 Star', count: 145 },
    { rating: '4 Star', count: 89 },
    { rating: '3 Star', count: 34 },
    { rating: '2 Star', count: 12 },
    { rating: '1 Star', count: 8 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Review Moderation</h1>
        <p className="text-gray-500 dark:text-gray-400">Approve or reject customer reviews</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rating Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ratingDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
              <XAxis type="number" />
              <YAxis dataKey="rating" type="category" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#f59e0b" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <DataTable
        columns={columns}
        data={reviews}
        onEdit={(review) => {
          if (review.status === 'Pending') {
            handleApprove(review);
          }
        }}
        onDelete={handleReject}
      />
    </div>
  );
}

export function NotificationCenter() {
  const columns = [
    { key: 'type', label: 'Type', sortable: true, render: (value: string) => <Badge>{value}</Badge> },
    { key: 'title', label: 'Title', sortable: true },
    { key: 'message', label: 'Message', sortable: false },
    { key: 'date', label: 'Date', sortable: true, render: (value: string) => formatRelativeTime(value) },
    { key: 'read', label: 'Status', sortable: true, render: (value: boolean) => <Badge className={value ? getStatusColor('Delivered') : getStatusColor('Pending')}>{value ? 'Read' : 'Unread'}</Badge> }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Notification Center</h1>
          <p className="text-gray-500 dark:text-gray-400">System alerts and broadcast messages</p>
        </div>
        <Button>Create Broadcast</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {['Info', 'Warning', 'Error', 'Success'].map((type) => (
          <Card key={type}>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl mb-1">{notifications.filter(n => n.type === type).length}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{type}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <DataTable columns={columns} data={notifications} />
    </div>
  );
}

export function SearchAnalytics() {
  const columns = [
    { key: 'query', label: 'Search Query', sortable: true },
    { key: 'count', label: 'Search Count', sortable: true },
    { key: 'results', label: 'Results Found', sortable: true },
    { key: 'trend', label: 'Trend', sortable: false, render: () => <TrendingUp className="w-4 h-4 text-green-600" /> }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Search Analytics</h1>
        <p className="text-gray-500 dark:text-gray-400">Top queries and search trends</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Search Queries</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={searchQueries}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
              <XAxis dataKey="query" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#14b8a6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <DataTable columns={columns} data={searchQueries} />
    </div>
  );
}

export function AddressManagement() {
  const columns = [
    { key: 'id', label: 'Address ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'type', label: 'Type', sortable: true, render: (value: string) => <Badge variant="outline">{value}</Badge> },
    { key: 'address', label: 'Address', sortable: false },
    { key: 'city', label: 'City', sortable: true },
    { key: 'state', label: 'State', sortable: true },
    { key: 'zip', label: 'ZIP', sortable: true }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Address Book</h1>
        <p className="text-gray-500 dark:text-gray-400">Customer delivery addresses</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Geographic Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
            <p className="text-gray-500 dark:text-gray-400">Map visualization placeholder</p>
          </div>
        </CardContent>
      </Card>

      <DataTable columns={columns} data={addresses} />
    </div>
  );
}
