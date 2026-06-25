"use client";

import React, { useState, useMemo } from "react";

interface TransactionItem {
  name: string;
  quantity: number;
  price: number;
}

interface Transaction {
  id: string;
  timestamp: string;
  customer: string;
  paymentMethod: "Cash" | "Card" | "LankaQR";
  items: TransactionItem[];
  total: number;
  status: "Completed" | "Refunded";
}

// Mock grocery transactions for June 2026
const initialTransactions: Transaction[] = [
  {
    id: "TXN-84920",
    timestamp: "June 20, 2026, 08:30 PM",
    customer: "Walk-in Customer",
    paymentMethod: "Card",
    items: [
      { name: "Organic Red Apples (1kg)", quantity: 2, price: 850 },
      { name: "Pasteurized Whole Milk (1L)", quantity: 1, price: 380 },
      { name: "Whole Wheat Sourdough", quantity: 1, price: 420 },
    ],
    total: 2500,
    status: "Completed",
  },
  {
    id: "TXN-84919",
    timestamp: "June 20, 2026, 08:12 PM",
    customer: "K. Perera",
    paymentMethod: "Cash",
    items: [
      { name: "Fresh Bananas (1kg)", quantity: 1, price: 450 },
      { name: "Large Eggs (Pack of 10)", quantity: 1, price: 550 },
      { name: "Natural Set Yogurt", quantity: 1, price: 180 },
    ],
    total: 1180,
    status: "Completed",
  },
  {
    id: "TXN-84918",
    timestamp: "June 20, 2026, 07:45 PM",
    customer: "Walk-in Customer",
    paymentMethod: "LankaQR",
    items: [
      { name: "White Basmati Rice (1kg)", quantity: 2, price: 650 },
    ],
    total: 1300,
    status: "Completed",
  },
  {
    id: "TXN-84917",
    timestamp: "June 20, 2026, 06:15 PM",
    customer: "S. Silva",
    paymentMethod: "Card",
    items: [
      { name: "Organic Wild Honey (500g)", quantity: 1, price: 1250 },
      { name: "Raw Unsalted Almonds (200g)", quantity: 2, price: 950 },
    ],
    total: 3150,
    status: "Refunded",
  },
  {
    id: "TXN-84916",
    timestamp: "June 20, 2026, 05:20 PM",
    customer: "Walk-in Customer",
    paymentMethod: "Cash",
    items: [
      { name: "Pasteurized Whole Milk (1L)", quantity: 2, price: 380 },
      { name: "Chocolate Chip Cookies", quantity: 1, price: 320 },
    ],
    total: 1080,
    status: "Completed",
  },
];

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

  // Filter Logic
  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter((t) => {
      const matchesSearch =
        t.id.toLowerCase().includes(search.toLowerCase()) ||
        t.customer.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      const matchesMethod = methodFilter === "All" || t.paymentMethod === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [search, statusFilter, methodFilter]);

  // Top Metrics Calculations
  const completedTxns = initialTransactions.filter((t) => t.status === "Completed");
  const totalRevenue = completedTxns.reduce((acc, curr) => acc + curr.total, 0);
  const avgOrderValue = completedTxns.length > 0 ? Math.round(totalRevenue / completedTxns.length) : 0;

  return (
    <div style={styles.page}>
      <style>{`
        .btn-receipt {
          transition: all 0.15s ease;
        }
        .btn-receipt:hover {
          background-color: #e2f0e4 !important;
          color: #4b8954 !important;
        }
        .filter-pill {
          transition: all 0.2s ease;
        }
        .filter-pill:hover {
          background-color: #f1f7f2 !important;
          color: #5ca367 !important;
        }
        .table-row {
          transition: background-color 0.15s ease;
        }
        .table-row:hover {
          background-color: #fcfdfe;
        }
      `}</style>

      {/* Header Panel */}
      <div style={styles.headerRow}>
        <div>
          <h2 style={styles.heading}>Transactions</h2>
          <p style={styles.subheading}>Audit logs & digital receipts for terminal register</p>
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div style={styles.metricsGrid}>
        <div style={styles.metricCard}>
          <span style={styles.metricLabel}>Gross Sales Today</span>
          <span style={styles.metricValue}>LKR {totalRevenue.toLocaleString()}</span>
        </div>
        <div style={styles.metricCard}>
          <span style={styles.metricLabel}>Successful Orders</span>
          <span style={styles.metricValue}>{completedTxns.length}</span>
        </div>
        <div style={styles.metricCard}>
          <span style={styles.metricLabel}>Average Basket</span>
          <span style={styles.metricValue}>LKR {avgOrderValue.toLocaleString()}</span>
        </div>
      </div>

      {/* Search and Filters Toolbar */}
      <div style={styles.toolbar}>
        <input
          type="text"
          placeholder="Search by receipt ID or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <div style={styles.filterGroups}>
          {/* Status Filter */}
          <div style={styles.pillGroup}>
            {["All", "Completed", "Refunded"].map((status) => (
              <button
                key={status}
                className="filter-pill"
                onClick={() => setStatusFilter(status)}
                style={{
                  ...styles.filterPill,
                  backgroundColor: statusFilter === status ? "#f1f7f2" : "#ffffff",
                  color: statusFilter === status ? "#5ca367" : "#64748b",
                  borderColor: statusFilter === status ? "#5ca367" : "#e2e8f0",
                }}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Payment Method Filter */}
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            style={styles.methodSelect}
          >
            <option value="All">All Payment Types</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="LankaQR">LankaQR</option>
          </select>
        </div>
      </div>

      {/* Transactions Table Card */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Receipt ID</th>
              <th style={styles.th}>Date & Time</th>
              <th style={styles.th}>Customer</th>
              <th style={styles.th}>Payment Type</th>
              <th style={styles.th}>Items</th>
              <th style={styles.th}>Total Amount</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}></th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => {
              const isRefunded = t.status === "Refunded";
              return (
                <tr key={t.id} className="table-row" style={styles.tr}>
                  <td style={styles.tdId}>{t.id}</td>
                  <td style={styles.td}>{t.timestamp}</td>
                  <td style={styles.tdCustomer}>{t.customer}</td>
                  <td style={styles.td}>
                    <span style={styles.methodBadge}>{t.paymentMethod}</span>
                  </td>
                  <td style={styles.td}>{t.items.reduce((sum, i) => sum + i.quantity, 0)} items</td>
                  <td style={styles.tdTotal}>LKR {t.total.toLocaleString()}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: isRefunded ? "#ffebee" : "#e8f5e9",
                        color: isRefunded ? "#ef4444" : "#5ca367",
                      }}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td style={styles.tdActions}>
                    <button
                      className="btn-receipt"
                      onClick={() => setSelectedTxn(t)}
                      style={styles.receiptBtn}
                    >
                      View Receipt
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div style={styles.emptyStateContainer}>
            <span style={styles.emptyStateIcon}>🧾</span>
            <p style={styles.emptyStateText}>No transactions found</p>
            <p style={styles.emptyStateSubtext}>Try broadening your search query or removing active filters.</p>
          </div>
        )}
      </div>

      {/* Digital Receipt Modal Overlay */}
      {selectedTxn && (
        <div style={styles.modalOverlay} onClick={() => setSelectedTxn(null)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h3 style={styles.modalTitle}>{selectedTxn.id}</h3>
                <p style={styles.modalSubtitle}>{selectedTxn.timestamp}</p>
              </div>
              <span
                style={{
                  ...styles.statusBadge,
                  backgroundColor: selectedTxn.status === "Refunded" ? "#ffebee" : "#e8f5e9",
                  color: selectedTxn.status === "Refunded" ? "#ef4444" : "#5ca367",
                }}
              >
                {selectedTxn.status}
              </span>
            </div>

            <div style={styles.receiptBox}>
              <p style={{ textAlign: "center", marginBottom: "16px", fontSize: "11px", color: "#94a3b8" }}>
                *** FRESHMART DIGITAL RECEIPT ***
              </p>

              <div style={styles.receiptMeta}>
                <span>Customer: {selectedTxn.customer}</span>
                <span>Paid via: {selectedTxn.paymentMethod}</span>
              </div>

              <div style={styles.receiptDivider} />

              {selectedTxn.items.map((item, idx) => (
                <div key={idx} style={styles.receiptLine}>
                  <span>{item.name} (x{item.quantity})</span>
                  <span>LKR {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}

              <div style={styles.receiptDivider} />

              <div style={styles.receiptLine}>
                <span style={{ fontWeight: 500 }}>Total Paid</span>
                <span style={{ fontWeight: 600, color: "#5ca367" }}>LKR {selectedTxn.total.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={() => setSelectedTxn(null)} style={styles.modalCloseBtn}>
              Close Receipt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    padding: "32px 40px",
    backgroundColor: "#fcfdfe",
    minHeight: "100vh",
    boxSizing: "border-box",
  },
  headerRow: {
    marginBottom: "24px",
  },
  heading: {
    fontSize: "22px",
    fontWeight: 500,
    color: "#1e293b",
    margin: 0,
  },
  subheading: {
    fontSize: "13px",
    color: "#64748b",
    margin: "4px 0 0",
  },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginBottom: "28px",
  },
  metricCard: {
    backgroundColor: "#ffffff",
    border: "1.5px solid #e2e8f0",
    borderRadius: "16px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },
  metricLabel: {
    fontSize: "12px",
    fontWeight: 500,
    color: "#64748b",
    marginBottom: "8px",
  },
  metricValue: {
    fontSize: "22px",
    fontWeight: 600,
    color: "#5ca367",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "20px",
  },
  searchInput: {
    width: "300px",
    height: "44px",
    padding: "0 20px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "22px",
    outline: "none",
    backgroundColor: "#ffffff",
    color: "#1e293b",
  },
  filterGroups: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  pillGroup: {
    display: "flex",
    gap: "8px",
  },
  filterPill: {
    padding: "8px 18px",
    borderRadius: "20px",
    border: "1.5px solid #e2e8f0",
    cursor: "pointer",
    fontSize: "12px",
    whiteSpace: "nowrap",
  },
  methodSelect: {
    height: "38px",
    padding: "0 14px",
    fontSize: "12px",
    borderRadius: "19px",
    border: "1.5px solid #e2e8f0",
    backgroundColor: "#ffffff",
    color: "#1e293b",
    outline: "none",
    cursor: "pointer",
  },
  tableCard: {
    backgroundColor: "#ffffff",
    border: "1.5px solid #e2e8f0",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    fontSize: "12px",
    fontWeight: 500,
    color: "#64748b",
    padding: "16px 24px",
    borderBottom: "1.5px solid #e2e8f0",
    backgroundColor: "#fcfdfe",
  },
  tr: {
    borderBottom: "1px solid #f1f5f9",
  },
  td: {
    fontSize: "13px",
    color: "#1e293b",
    padding: "16px 24px",
  },
  tdId: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#1e293b",
    padding: "16px 24px",
    fontFamily: "monospace",
  },
  tdCustomer: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#1e293b",
    padding: "16px 24px",
  },
  tdTotal: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#1e293b",
    padding: "16px 24px",
  },
  methodBadge: {
    fontSize: "12px",
    backgroundColor: "#f8fafc",
    border: "1px solid #cbd5e1",
    padding: "4px 10px",
    borderRadius: "8px",
    color: "#475569",
  },
  statusBadge: {
    fontSize: "11px",
    fontWeight: 500,
    padding: "5px 12px",
    borderRadius: "20px",
    display: "inline-block",
  },
  tdActions: {
    padding: "14px 24px",
    textAlign: "right",
  },
  receiptBtn: {
    fontSize: "12px",
    fontWeight: 500,
    color: "#5ca367",
    backgroundColor: "#f1f7f2",
    border: "none",
    borderRadius: "14px",
    padding: "8px 16px",
    cursor: "pointer",
  },
  emptyStateContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "48px",
    textAlign: "center",
  },
  emptyStateIcon: {
    fontSize: "32px",
    marginBottom: "12px",
  },
  emptyStateText: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#64748b",
    margin: 0,
  },
  emptyStateSubtext: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: "4px 0 0",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },
  modalCard: {
    width: "100%",
    maxWidth: "420px",
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },
  modalHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  modalTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#1e293b",
    margin: 0,
    fontFamily: "monospace",
  },
  modalSubtitle: {
    fontSize: "12px",
    color: "#64748b",
    margin: "4px 0 0",
  },
  receiptBox: {
    width: "100%",
    backgroundColor: "#f8fafc",
    border: "1.5px dashed #cbd5e1",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "24px",
    fontSize: "13px",
    color: "#1e293b",
    boxSizing: "border-box",
  },
  receiptMeta: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#64748b",
  },
  receiptLine: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  receiptDivider: {
    height: "1px",
    backgroundColor: "#cbd5e1",
    margin: "14px 0",
    borderStyle: "dashed",
  },
  modalCloseBtn: {
    width: "100%",
    height: "46px",
    backgroundColor: "#1e293b",
    color: "#ffffff",
    border: "none",
    borderRadius: "23px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
  },
};