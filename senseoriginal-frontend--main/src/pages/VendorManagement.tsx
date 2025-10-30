import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, XCircle, TrendingUp, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/button';
import { DataTable } from '../components/common/DataTable';
import { Badge } from '../components/ui/badge';
import { vendors } from '../lib/mockData';
import { formatDate, formatCurrency, getStatusColor } from '../lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function VendorManagement() {
  const [selectedVendor, setSelectedVendor] = useState<any>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleApprove = (vendor: any) => {
    toast.success(`Vendor ${vendor.name} approved successfully`);
  };

  const handleReject = (vendor: any) => {
    toast.error(`Vendor ${vendor.name} rejected`);
  };

  const handleView = (vendor: any) => {
    setSelectedVendor(vendor);
    setIsDetailOpen(true);
  };

  const vendorPerformanceData = [
    { month: 'Jan', sales: 45000 },
    { month: 'Feb', sales: 52000 },
    { month: 'Mar', sales: 61000 },
    { month: 'Apr', sales: 58000 },
    { month: 'May', sales: 70000 },
    { month: 'Jun', sales: 85000 }
  ];

  const columns = [
    { key: 'id', label: 'Vendor ID', sortable: true },
    { key: 'name', label: 'Vendor Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: string) => (
        <Badge className={getStatusColor(value)}>{value}</Badge>
      )
    },
    { key: 'products', label: 'Products', sortable: true },
    {
      key: 'totalSales',
      label: 'Total Sales',
      sortable: true,
      render: (value: number) => formatCurrency(value)
    },
    {
      key: 'commission',
      label: 'Commission',
      sortable: true,
      render: (value: number) => formatCurrency(value)
    },
    {
      key: 'rating',
      label: 'Rating',
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span>{value}</span>
        </div>
      )
    },
    {
      key: 'joinDate',
      label: 'Join Date',
      sortable: true,
      render: (value: string) => formatDate(value)
    }
  ];

  const pendingVendors = vendors.filter((v) => v.status === 'Pending');
  const approvedVendors = vendors.filter((v) => v.status === 'Approved');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">
          Vendor Management
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Approve vendors, monitor performance, and manage payouts
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Pending Approval</CardTitle>
              <CheckCircle className="w-4 h-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{pendingVendors.length}</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Active Vendors</CardTitle>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{approvedVendors.length}</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">Total Commission</CardTitle>
              <DollarSign className="w-4 h-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">
                {formatCurrency(vendors.reduce((acc, v) => acc + v.commission, 0))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Pending Approvals */}
      {pendingVendors.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Pending Approvals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingVendors.slice(0, 5).map((vendor, index) => (
                  <motion.div
                    key={vendor.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div>
                      <p className="text-sm text-gray-900 dark:text-gray-100">
                        {vendor.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {vendor.email}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleApprove(vendor)}
                      >
                        <CheckCircle className="w-4 h-4 mr-1 text-green-600" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(vendor)}
                      >
                        <XCircle className="w-4 h-4 mr-1 text-red-600" />
                        Reject
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* All Vendors Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <DataTable
          columns={columns}
          data={vendors}
          onView={handleView}
        />
      </motion.div>

      {/* Vendor Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Vendor Performance</DialogTitle>
            <DialogDescription>
              View detailed vendor metrics and sales performance.
            </DialogDescription>
          </DialogHeader>
          {selectedVendor && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Vendor Name</p>
                  <p className="text-gray-900 dark:text-gray-100">{selectedVendor.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-gray-100">{selectedVendor.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Sales</p>
                  <p className="text-gray-900 dark:text-gray-100">
                    {formatCurrency(selectedVendor.totalSales)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Commission</p>
                  <p className="text-gray-900 dark:text-gray-100">
                    {formatCurrency(selectedVendor.commission)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-gray-900 dark:text-gray-100 mb-4">
                  Sales Performance
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={vendorPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--background)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="sales" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">Process Payout</Button>
                <Button variant="outline" className="flex-1">
                  View Products
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
