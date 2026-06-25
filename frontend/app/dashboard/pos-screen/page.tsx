"use client";

import React, { useState, useMemo } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  sku: string;
  color: string; // Used to stylize simple visual card banners if images are not set
}

interface CartItem extends Product {
  quantity: number;
}

export default function PosScreenPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutModal, setCheckoutModal] = useState(false);

  // Grocery store POS product list mock
  const products: Product[] = [
    { id: 1, name: "Organic Red Apples (1kg)", price: 850, category: "Produce", sku: "PROD-01", color: "#ffebee" },
    { id: 2, name: "Fresh Bananas (1kg)", price: 450, category: "Produce", sku: "PROD-02", color: "#fffde7" },
    { id: 3, name: "Fresh Milk (1L)", price: 380, category: "Dairy", sku: "DAI-01", color: "#e3f2fd" },
    { id: 4, name: "Whole Wheat Bread", price: 220, category: "Bakery", sku: "BAK-01", color: "#fff3e0" },
    { id: 5, name: "White Basmati Rice (1kg)", price: 650, category: "Pantry", sku: "PAN-01", color: "#efebe9" },
    { id: 6, name: "Large Eggs (Pack of 10)", price: 550, category: "Dairy", sku: "DAI-02", color: "#f5f5f5" },
    { id: 7, name: "Natural Set Yogurt", price: 180, category: "Dairy", sku: "DAI-03", color: "#e0f7fa" },
    { id: 8, name: "Chocolate Chip Cookies", price: 320, category: "Snacks", sku: "SNA-01", color: "#f3e5f5" },
  ];

  const categories = ["All", "Produce", "Dairy", "Bakery", "Pantry", "Snacks"];

  // Search & category filtration
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const addToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, delta: number) => {
    const updatedCart = cart
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  const clearCart = () => setCart([]);

  // Price calculations
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={styles.posContainer}>
      <style>{`
        .product-card {
          transition: transform 0.15s ease, border-color 0.15s ease;
        }
        .product-card:hover {
          transform: translateY(-3px);
          border-color: #5ca367 !important;
        }
        .category-pill {
          transition: all 0.2s ease;
        }
        .category-pill:hover {
          background-color: #f1f7f2 !important;
          color: #5ca367 !important;
        }
        .btn-pay {
          transition: background-color 0.15s ease;
        }
        .btn-pay:hover {
          background-color: #4b8954 !important;
        }
      `}</style>

      {/* LEFT: Product Catalog Panel (Independently Scrollable) */}
      <div style={styles.catalogPanel}>
        {/* Search and Filters Bar */}
        <div style={styles.searchBarContainer}>
          <input
            type="text"
            placeholder="Search groceries by name or SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Categories Carousel */}
        <div style={styles.categoriesRow}>
          {categories.map((cat) => (
            <button
              key={cat}
              className="category-pill"
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.categoryPill,
                backgroundColor: selectedCategory === cat ? "#f1f7f2" : "#ffffff",
                color: selectedCategory === cat ? "#5ca367" : "#64748b",
                borderColor: selectedCategory === cat ? "#5ca367" : "#e2e8f0",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid (Independent Inner Scroll) */}
        <div style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => addToCart(product)}
              style={styles.productCard}
            >
              <div style={{ ...styles.cardImageArea, backgroundColor: product.color }}>
                <span style={styles.skuTag}>{product.sku}</span>
                <span style={styles.categoryTag}>{product.category}</span>
              </div>
              <div style={styles.cardDetails}>
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.productPrice}>LKR {product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Live Checkout Cart Panel (Independently Fixed/Scrollable) */}
      <div style={styles.cartPanel}>
        <div style={styles.cartHeader}>
          <h3 style={styles.cartTitle}>Current Cart</h3>
          {cart.length > 0 && (
            <button onClick={clearCart} style={styles.clearButton}>
              Clear All
            </button>
          )}
        </div>

        {/* Scrollable Cart Items List */}
        <div style={styles.cartItemsList}>
          {cart.length === 0 ? (
            <div style={styles.emptyCart}>
              <span style={styles.emptyCartIcon}>🛒</span>
              <p style={styles.emptyCartText}>Cart is empty</p>
              <p style={styles.emptyCartSubText}>Select grocery items to start</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={styles.cartItemRow}>
                <div style={{ flex: 1 }}>
                  <h4 style={styles.cartItemName}>{item.name}</h4>
                  <p style={styles.cartItemPrice}>LKR {item.price.toLocaleString()} each</p>
                </div>
                {/* Quantity Controls */}
                <div style={styles.quantityControls}>
                  <button onClick={() => updateQuantity(item.id, -1)} style={styles.quantityBtn}>
                    -
                  </button>
                  <span style={styles.quantityNumber}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} style={styles.quantityBtn}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Checkout Calculations Panel */}
        <div style={styles.calculationSection}>
          <div style={styles.totalRow}>
            <span style={styles.totalLabel}>Total Due</span>
            <span style={styles.totalValue}>LKR {total.toLocaleString()}</span>
          </div>

          <button
            onClick={() => setCheckoutModal(true)}
            disabled={cart.length === 0}
            className="btn-pay"
            style={{
              ...styles.payButton,
              backgroundColor: cart.length === 0 ? "#cbd5e1" : "#5ca367",
              cursor: cart.length === 0 ? "not-allowed" : "pointer",
            }}
          >
            Pay LKR {total.toLocaleString()}
          </button>
        </div>
      </div>

      {/* Dynamic Digital Receipt Modal */}
      {checkoutModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <h3 style={styles.modalTitle}>Receipt Processed</h3>
            <p style={styles.modalSubtitle}>Order successfully verified via Register Terminal #01</p>
            <div style={styles.receiptBox}>
              <p style={{ textAlign: "center", marginBottom: "12px", fontSize: "12px", color: "#94a3b8" }}>
                *** FRESHMART DIGITAL RECEIPT ***
              </p>
              {cart.map((item) => (
                <div key={item.id} style={styles.receiptLine}>
                  <span>{item.name} (x{item.quantity})</span>
                  <span>LKR {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div style={styles.receiptDivider} />
              <div style={styles.receiptLine}>
                <span style={{ fontWeight: 500 }}>Grand Total</span>
                <span style={{ fontWeight: 500 }}>LKR {total.toLocaleString()}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", width: "100%" }}>
              <button
                onClick={() => {
                  clearCart();
                  setCheckoutModal(false);
                }}
                style={styles.modalCloseBtn}
              >
                New Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Fixed Viewport CSS Styles
const styles: { [key: string]: React.CSSProperties } = {
  posContainer: {
    display: "flex",
    height: "100%",
    width: "100%",
    boxSizing: "border-box",
  },
  catalogPanel: {
    flex: 2.3,
    height: "100%",
    overflowY: "auto",
    padding: "24px 32px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    borderRight: "1px solid #e2e8f0",
  },
  searchBarContainer: {
    marginBottom: "16px",
  },
  searchInput: {
    width: "100%",
    height: "48px",
    borderRadius: "24px",
    border: "1.5px solid #e2e8f0",
    padding: "0 20px",
    fontSize: "14px",
    outline: "none",
    backgroundColor: "#ffffff", // Ensures search background is explicitly white
    color: "#1e293b",           // Solves search text visibility by using a dark text color
  },
  categoriesRow: {
    display: "flex",
    gap: "10px",
    overflowX: "auto",
    marginBottom: "24px",
    paddingBottom: "8px",
  },
  categoryPill: {
    padding: "8px 20px",
    borderRadius: "20px",
    border: "1.5px solid #e2e8f0",
    cursor: "pointer",
    fontSize: "13px",
    whiteSpace: "nowrap",
    backgroundColor: "#ffffff",
  },
  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "16px",
    overflowY: "auto",
    paddingBottom: "20px",
  },
  productCard: {
    backgroundColor: "#ffffff",
    border: "1.5px solid #e2e8f0",
    borderRadius: "16px",
    overflow: "hidden",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },
  cardImageArea: {
    height: "110px",
    width: "100%",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  skuTag: {
    position: "absolute",
    top: "10px",
    left: "10px",
    fontSize: "9px",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    padding: "2px 6px",
    borderRadius: "4px",
    color: "#64748b",
  },
  categoryTag: {
    position: "absolute",
    bottom: "10px",
    right: "10px",
    fontSize: "9px",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    padding: "2px 6px",
    borderRadius: "4px",
    color: "#5ca367",
  },
  cardDetails: {
    padding: "14px",
  },
  productName: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#1e293b",
    marginBottom: "4px",
  },
  productPrice: {
    fontSize: "13px",
    color: "#5ca367",
  },
  cartPanel: {
    flex: 1,
    height: "100%",
    backgroundColor: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxSizing: "border-box",
  },
  cartHeader: {
    padding: "24px",
    borderBottom: "1px solid #f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cartTitle: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#1e293b",
  },
  clearButton: {
    background: "none",
    border: "none",
    color: "#ef4444",
    fontSize: "12px",
    cursor: "pointer",
  },
  cartItemsList: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
  },
  emptyCart: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    color: "#94a3b8",
    textAlign: "center",
  },
  emptyCartIcon: {
    fontSize: "36px",
    marginBottom: "12px",
  },
  emptyCartText: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#64748b",
  },
  emptyCartSubText: {
    fontSize: "12px",
    color: "#94a3b8",
    marginTop: "4px",
  },
  cartItemRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: "16px",
    marginBottom: "16px",
    borderBottom: "1px solid #f8fafc",
  },
  cartItemName: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#1e293b",
  },
  cartItemPrice: {
    fontSize: "11px",
    color: "#64748b",
    marginTop: "2px",
  },
  quantityControls: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#f8fafc",
    borderRadius: "14px",
    padding: "4px",
  },
  quantityBtn: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#ffffff",
    color: "#1e293b",
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0px 1px 3px rgba(0,0,0,0.05)",
  },
  quantityNumber: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#1e293b",
    minWidth: "16px",
    textAlign: "center",
  },
  calculationSection: {
    padding: "24px",
    borderTop: "1px solid #f1f5f9",
    backgroundColor: "#fcfdfe",
  },
  totalRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  totalLabel: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#1e293b",
  },
  totalValue: {
    fontSize: "18px",
    fontWeight: 500,
    color: "#5ca367",
  },
  payButton: {
    width: "100%",
    height: "48px",
    border: "none",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 500,
    borderRadius: "24px",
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
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },
  modalTitle: {
    fontSize: "20px",
    fontWeight: 500,
    color: "#111111",
    marginBottom: "8px",
  },
  modalSubtitle: {
    fontSize: "12px",
    color: "#64748b",
    textAlign: "center",
    marginBottom: "24px",
  },
  receiptBox: {
    width: "100%",
    backgroundColor: "#f8fafc",
    border: "1.5px dashed #cbd5e1",
    borderRadius: "16px",
    padding: "16px",
    marginBottom: "24px",
    fontSize: "13px",
    color: "#1e293b",
  },
  receiptLine: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  receiptDivider: {
    height: "1px",
    backgroundColor: "#cbd5e1",
    margin: "12px 0",
    borderStyle: "dashed",
  },
  modalCloseBtn: {
    flex: 1,
    height: "46px",
    backgroundColor: "#000000",
    color: "#ffffff",
    border: "none",
    borderRadius: "23px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
  },
};