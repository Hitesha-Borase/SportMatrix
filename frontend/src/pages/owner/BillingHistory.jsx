import React, { useState } from 'react'
import DataTable from '../../components/ui/DataTable'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'

const billingHistory = [
    { id: 'INV-1001', customer: 'Amit Sharma', type: 'Turf Booking', amount: '₹1,200', method: 'UPI', status: 'Completed', date: 'May 22, 2026' },
    { id: 'INV-1002', customer: 'Neha Patel', type: 'Equipment Rental', amount: '₹420', method: 'Cash', status: 'Completed', date: 'May 23, 2026' },
    { id: 'INV-1003', customer: 'Karan Singh', type: 'Gaming Session', amount: '₹650', method: 'Card', status: 'Completed', date: 'May 24, 2026' },
    { id: 'INV-1004', customer: 'Pooja Verma', type: 'Turf Booking', amount: '₹980', method: 'UPI', status: 'Pending', date: 'May 25, 2026' },
    { id: 'INV-1005', customer: 'Ravi Kumar', type: 'Merchandise', amount: '₹320', method: 'Cash', status: 'Completed', date: 'May 26, 2026' },
]

const refundHistory = [
    { id: 'REF-2001', customer: 'Sneha Reddy', type: 'Turf Cancellation', amount: '₹1,200', method: 'UPI', status: 'Refunded', date: 'May 20, 2026' },
    { id: 'REF-2002', customer: 'Vikram Singh', type: 'Deposit Return', amount: '₹500', method: 'Cash', status: 'Pending', date: 'May 21, 2026' },
    { id: 'REF-2003', customer: 'Pooja Verma', type: 'Double Charge Reversal', amount: '₹980', method: 'Card', status: 'Refunded', date: 'May 25, 2026' },
]

const columns = [
    { key: 'id', label: 'Invoice' },
    { key: 'customer', label: 'Customer' },
    { key: 'type', label: 'Type' },
    { key: 'amount', label: 'Amount' },
    { key: 'method', label: 'Payment Method' },
    { key: 'status', label: 'Status', render: (value) => <Badge variant={value === 'Completed' ? 'success' : value === 'Pending' ? 'warning' : 'default'} dot>{value}</Badge> },
    { key: 'date', label: 'Date' },
    { key: 'actions', label: '', render: () => <button className="text-emerald-600 hover:text-emerald-800 text-xs font-bold underline cursor-pointer">View</button> },
]

const refundColumns = [
    { key: 'id', label: 'Refund ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'type', label: 'Reason' },
    { key: 'amount', label: 'Amount' },
    { key: 'method', label: 'Method' },
    { key: 'status', label: 'Status', render: (value) => <Badge variant={value === 'Refunded' ? 'success' : value === 'Pending' ? 'warning' : 'default'} dot>{value}</Badge> },
    { key: 'date', label: 'Date' },
]

export default function BillingHistory() {
    const [activeTab, setActiveTab] = useState('invoices')
    const totalRevenue = billingHistory.reduce((total, item) => total + Number(item.amount.replace(/₹|,/g, '')), 0)
    const pendingInvoices = billingHistory.filter(item => item.status === 'Pending')
    const pendingCount = pendingInvoices.length
    const pendingAmount = pendingInvoices.reduce((total, item) => total + Number(item.amount.replace(/₹|,/g, '')), 0)
    const totalRefunds = refundHistory.reduce((total, item) => total + Number(item.amount.replace(/₹|,/g, '')), 0)

    return (
        <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-[1.8fr_1fr]">
                <div className="rounded-[28px] border border-slate-200/70 bg-gradient-to-r from-cyan-50 via-slate-50 to-rose-50 p-4 shadow-soft text-slate-900">
                    <div className="space-y-3">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-emerald-600 font-semibold">Owner Finance</p>
                        <h1 className="text-xl font-black tracking-tight">Billing History</h1>
                        <p className="max-w-xl text-sm text-slate-500">Premium ledger view for POS invoices and payment status across walk-in sales.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                    <Card className="bg-gradient-to-br from-cyan-500 to-slate-800 text-white border-0 shadow-xl shadow-cyan-400/10 p-4">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-slate-200 font-semibold">Invoices</p>
                        <p className="mt-2 text-2xl font-black">{billingHistory.length}</p>
                    </Card>
                    <Card className="bg-gradient-to-br from-fuchsia-500 to-violet-900 text-white border-0 shadow-xl shadow-fuchsia-400/10 p-4">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-slate-200 font-semibold">Revenue</p>
                        <p className="mt-2 text-2xl font-black">₹{totalRevenue.toLocaleString()}</p>
                    </Card>
                    <Card className="bg-gradient-to-br from-amber-400 to-orange-700 text-slate-950 border-0 shadow-xl shadow-amber-300/20 p-4">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-slate-950 font-semibold">Pending Payments</p>
                        <div className="flex items-end gap-3 mt-2">
                            <p className="text-2xl font-black">{pendingCount} <span className="text-sm font-semibold opacity-80">invoices</span></p>
                            {pendingAmount > 0 && (
                                <p className="text-lg font-black bg-white/30 px-2 py-0.5 rounded-lg shadow-sm">₹{pendingAmount.toLocaleString()}</p>
                            )}
                        </div>
                    </Card>
                </div>
            </div>

            <div className="flex gap-2 border-b border-slate-200">
                <button
                    onClick={() => setActiveTab('invoices')}
                    className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'invoices' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    Invoices
                </button>
                <button
                    onClick={() => setActiveTab('refunds')}
                    className={`pb-3 px-4 text-sm font-bold border-b-2 transition-colors cursor-pointer ${activeTab === 'refunds' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                    Refunds
                </button>
            </div>

            {activeTab === 'invoices' && (
                <Card className="overflow-hidden border border-slate-200/70 bg-white/95 shadow-2xl shadow-slate-900/10 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-200/70 bg-slate-50/90 px-5 py-4">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.35em] text-slate-500 font-semibold">Transaction ledger</p>
                            <h2 className="text-lg font-black text-slate-950 mt-1">Recent POS Invoices</h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase text-slate-600">Live sync</span>
                            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase text-slate-600">POS audit</span>
                        </div>
                    </div>
                    <div className="p-4">
                        <DataTable columns={columns} data={billingHistory} />
                    </div>
                </Card>
            )}

            {activeTab === 'refunds' && (
                <Card className="overflow-hidden border border-slate-200/70 bg-white/95 shadow-2xl shadow-slate-900/10 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-200/70 bg-slate-50/90 px-5 py-4">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.35em] text-slate-500 font-semibold">Refund ledger</p>
                            <h2 className="text-lg font-black text-slate-950 mt-1">Recent Refunds</h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase text-slate-600">Reversal sync</span>
                        </div>
                    </div>
                    <div className="p-4">
                        <DataTable columns={refundColumns} data={refundHistory} />
                    </div>
                </Card>
            )}
        </div>
    )
}
