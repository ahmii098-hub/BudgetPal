import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./HomePage.css";

/* UI Components */
const Card = ({ children }) => <div className="card">{children}</div>;
const Button = ({ children, onClick, variant, type }) => {
  const map = {
    outline: "btn btn-outline",
    destructive: "btn btn-danger",
    default: "btn btn-primary",
  };
  return (
    <button onClick={onClick} className={map[variant] || map.default} type={type}>
      {children}
    </button>
  );
};

export default function HomePage() {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem("currentUser");
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users")) || {});
  
  const [transactions, setTransactions] = useState(
    users[currentUser]?.transactions || []
  );
  const [dark, setDark] = useState(users[currentUser]?.theme === "dark");
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ category: "", amount: "" });

  // Save transactions & theme per user
  useEffect(() => {
    if (!currentUser) return;
    const updatedUsers = {
      ...users,
      [currentUser]: { 
        ...users[currentUser], 
        transactions, 
        theme: dark ? "dark" : "light" 
      }
    };
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
  }, [transactions, dark]);

  const income = 8000;
  const expense = transactions.reduce((acc, t) => acc + t.amount, 0);
  const savings = income - expense;

  // Aggregate categories dynamically for charts
  const categories = Object.values(
    transactions.reduce((acc, t) => {
      acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
      acc[t.category].value += t.amount;
      return acc;
    }, {})
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const { category, amount } = formData;
    if (!category || !amount) return;
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    setTransactions([...transactions, { type: "expense", category, amount: numAmount }]);
    setFormData({ category: "", amount: "" });
    setShowModal(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28CFD", "#FF6699"];

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <header className="header">
        <div className="header-left">
          <h2>BudgetPal Dashboard</h2>
          {currentUser && users[currentUser] && (
            <p className="welcome-text">Welcome, {users[currentUser].fullName}!</p>
          )}
        </div>
        <div className="header-right">
          <Button variant="outline" onClick={() => setDark(!dark)}>
            {dark ? "Light" : "Dark"}
          </Button>
          <Button variant="destructive" onClick={handleLogout}>Logout</Button>
        </div>
      </header>

      <main className="main">
        <Card>
          <h3>Total Income</h3>
          <h2 className="green">Rs {income}</h2>
        </Card>
        <Card>
          <h3>Total Expense</h3>
          <h2 className="red">Rs {expense}</h2>
        </Card>
        <Card>
          <h3>Savings</h3>
          <h2 className="blue">Rs {savings}</h2>
        </Card>
      </main>

      <section className="section">
        <Card>
          <h3>Expense Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={categories} dataKey="value" nameKey="name" label>
                {categories.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3>Spending Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={categories}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line dataKey="value" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </section>

      <section className="section">
        <Card>
          <div className="row">
            <h3>Recent Transactions</h3>
            <Button onClick={() => setShowModal(true)}>Add</Button>
          </div>
          <ul className="transaction-list">
            {transactions.map((t, idx) => (
              <li key={idx}>
                <span className="category">{t.category}</span>: Rs {t.amount}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add Transaction</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  placeholder="Food, Travel, Shopping..."
                />
              </div>
              <div className="form-group">
                <label>Amount</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                  placeholder="0"
                />
              </div>
              <div className="modal-buttons">
                <Button type="submit">Add</Button>
                <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
