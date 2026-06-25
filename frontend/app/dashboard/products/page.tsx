"use client";

import React, { useState } from "react";

type Product = {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
};

// Vibe-matched grocery store inventory
const initialProducts: Product[] = [
  { id: "p1", code: "PROD-01", name: "Organic Avocados (Pack of 3)", category: "Produce", price: 850, stock: 42, image: "/products/avocado.png" },
  { id: "p2", code: "PROD-02", name: "Fresh Strawberries (250g)", category: "Produce", price: 620, stock: 8, image: "/products/strawberries.png" },
  { id: "p3", code: "DAI-01", name: "Pasteurized Whole Milk (1L)", category: "Dairy", price: 380, stock: 120, image: "/products/milk.png" },
  { id: "p4", code: "BAK-01", name: "Whole Wheat Sourdough", category: "Bakery", price: 420, stock: 18, image: "/products/bread.png" },
  { id: "p5", code: "PAN-01", name: "Organic Wild Honey (500g)", category: "Pantry", price: 1250, stock: 60, image: "/products/honey.png" },
  { id: "p6", code: "SNA-01", name: "Raw Unsalted Almonds (200g)", category: "Snacks", price: 950, stock: 0, image: "/products/almonds.png" },
];

function stockBadge(stock: number) {
  if (stock === 0) {
    return { label: "Out of Stock", bg: "#ffebee", color: "#ef4444" };
  }
  if (stock <= 10) {
    return { label: "Low Stock", bg: "#fff3e0", color: "#f59e0b" };
  }
  return { label: "In Stock", bg: "#e8f5e9", color: "#5ca367" };
}

export default function ProductsPage() {
  const [products] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.code.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <style>{`
        .btn-add {
          transition: background-color 0.15s ease;
        }
        .btn-add:hover {
          background-color: #4b8954 !important;
        }
        .btn-edit {
          transition: all 0.15s ease;
        }
        .btn-edit:hover {
          background-color: #e2f0e4 !important;
          color: #4b8954 !important;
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
          <h2 style={styles.heading}>Product Catalog</h2>
          <p style={styles.subheading}>{products.length} active grocery items tracked</p>
        </div>
        <button className="btn-add" style={styles.addBtn}>
          + Add Product
        </button>
      </div>

      {/* Search and Filters Toolbar */}
      <div style={styles.toolbar}>
        <input
          type="text"
          placeholder="Search by name, SKU or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* Modern Catalog Table Card */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Product</th>
              <th style={styles.th}>SKU Code</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Unit Price</th>
              <th style={styles.th}>Stock Level</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const badge = stockBadge(p.stock);
              return (
                <tr key={p.id} className="table-row" style={styles.tr}>
                  <td style={styles.tdProduct}>
                    <div style={styles.productImageWrap}>
                      {/* Simple placeholder logic if image doesn't exist */}
                      <div style={styles.placeholderImg}>
                        {p.name.charAt(0)}
                      </div>
                    </div>
                    <span style={styles.productName}>{p.name}</span>
                  </td>
                  <td style={styles.tdCode}>{p.code}</td>
                  <td style={styles.tdCategory}>{p.category}</td>
                  <td style={styles.tdPrice}>LKR {p.price.toLocaleString()}</td>
                  <td style={styles.tdStock}>{p.stock} units</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: badge.bg,
                        color: badge.color,
                      }}
                    >
                      {badge.label}
                    </span>
                  </td>
                  <td style={styles.tdActions}>
                    <button className="btn-edit" style={styles.editBtn}>
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div style={styles.emptyStateContainer}>
            <span style={styles.emptyStateIcon}>🔍</span>
            <p style={styles.emptyStateText}>No products match your search.</p>
            <p style={styles.emptyStateSubtext}>Try adjusting your keywords or category filters.</p>
          </div>
        )}
      </div>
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
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "28px",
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
  addBtn: {
    height: "44px",
    padding: "0 22px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#ffffff",
    backgroundColor: "#5ca367",
    border: "none",
    borderRadius: "22px",
    cursor: "pointer",
    boxShadow: "0 2px 4px rgba(92, 163, 103, 0.15)",
  },
  toolbar: {
    marginBottom: "20px",
  },
  searchInput: {
    width: "320px",
    height: "44px",
    padding: "0 20px",
    fontSize: "13px",
    border: "1.5px solid #e2e8f0",
    borderRadius: "22px",
    outline: "none",
    backgroundColor: "#ffffff",
    color: "#1e293b", // Ensures text is clearly visible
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
  tdProduct: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 24px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#1e293b",
  },
  productImageWrap: {
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    backgroundColor: "#f1f7f2",
    overflow: "hidden",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderImg: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#5ca367",
    textTransform: "uppercase",
  },
  productName: {
    whiteSpace: "nowrap",
  },
  tdCode: {
    fontSize: "13px",
    color: "#64748b",
    padding: "16px 24px",
    fontFamily: "monospace",
  },
  tdCategory: {
    fontSize: "13px",
    color: "#64748b",
    padding: "16px 24px",
  },
  tdPrice: {
    fontSize: "13px",
    color: "#1e293b",
    fontWeight: 500,
    padding: "16px 24px",
  },
  tdStock: {
    fontSize: "13px",
    color: "#1e293b",
    padding: "16px 24px",
  },
  statusBadge: {
    fontSize: "11px",
    fontWeight: 500,
    padding: "6px 12px",
    borderRadius: "20px",
    display: "inline-block",
  },
  tdActions: {
    padding: "14px 24px",
    textAlign: "right",
  },
  editBtn: {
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
};