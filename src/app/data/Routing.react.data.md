# React Routing - Complete Interview Guide

## Senior Frontend Developer Perspective (5 Years Experience)

---

## **BASICS - ROUTING FUNDAMENTALS**

### Q1. What is React Router and why is it needed?

**Answer:**
React Router is a standard library for routing in React applications that enables navigation between different views/components without page reloads. It keeps the UI in sync with the URL, enables browser history management, and provides declarative routing through components.

**Example:**
A multi-page application (dashboard, profile, settings) where clicking navigation links changes the view without refreshing the page. React Router manages URL changes, renders appropriate components, and maintains browser history for back/forward navigation.

**Code Snippet:**

```javascript
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}

export default App;
```

---

### Q2. What is the difference between BrowserRouter, HashRouter, and MemoryRouter?

**Answer:**
BrowserRouter uses HTML5 history API for clean URLs without hash symbols, requiring server configuration for deep linking. HashRouter uses URL hash (#) for routing, working with static servers but creating URLs like `/#/about`. MemoryRouter keeps history in memory without changing URL, useful for testing and non-browser environments.

**Example:**
BrowserRouter creates URLs like `example.com/about`, HashRouter creates `example.com/#/about`, and MemoryRouter maintains navigation state without visible URL changes, ideal for React Native or server-side rendering.

**Code Snippet:**

```javascript
import { BrowserRouter, HashRouter, MemoryRouter } from "react-router-dom";

// BrowserRouter - Clean URLs (requires server config)
function AppWithBrowserRouter() {
  return (
    <BrowserRouter>
      {/* URLs: /about, /products, /contact */}
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

// HashRouter - Works with static servers (no server config needed)
function AppWithHashRouter() {
  return (
    <HashRouter>
      {/* URLs: /#/about, /#/products, /#/contact */}
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </HashRouter>
  );
}

// MemoryRouter - No URL changes (testing, React Native)
function AppWithMemoryRouter() {
  return (
    <MemoryRouter initialEntries={["/dashboard"]} initialIndex={0}>
      {/* Navigation happens in memory only */}
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </MemoryRouter>
  );
}

// Server configuration for BrowserRouter (Express example)
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, 'build', 'index.html'));
// });
```

---

### Q3. How do you create routes with parameters and access them?

**Answer:**
Route parameters are dynamic segments in URLs defined with colon syntax (`:paramName`) that capture values for use in components. They're accessed using the `useParams` hook, enabling dynamic routing patterns for resources like user profiles, product details, or blog posts.

**Example:**
A blog application with routes like `/post/123` or `/user/john` where the ID or username is captured as a parameter. The component uses `useParams()` to extract the value and fetch corresponding data from an API.

**Code Snippet:**

```javascript
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:userId" element={<UserProfile />} />
        <Route path="/post/:postId" element={<PostDetail />} />
        <Route
          path="/category/:categoryName/product/:productId"
          element={<Product />}
        />
        <Route path="/blog/:year/:month/:slug" element={<BlogPost />} />
      </Routes>
    </BrowserRouter>
  );
}

// Single Parameter
function UserProfile() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.example.com/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <div>Loading user {userId}...</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>User ID: {userId}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

// Multiple Parameters
function Product() {
  const { categoryName, productId } = useParams();

  return (
    <div>
      <h1>Product {productId}</h1>
      <p>Category: {categoryName}</p>
    </div>
  );
}

// Complex Parameters
function BlogPost() {
  const { year, month, slug } = useParams();

  return (
    <div>
      <h1>Blog Post: {slug}</h1>
      <p>
        Published: {month}/{year}
      </p>
    </div>
  );
}

// Home with Links
function Home() {
  return (
    <div>
      <h1>Home</h1>
      <nav>
        <Link to="/user/123">User 123</Link>
        <Link to="/user/456">User 456</Link>
        <Link to="/post/abc">Post ABC</Link>
        <Link to="/category/electronics/product/laptop-101">Laptop</Link>
        <Link to="/blog/2024/12/react-routing-guide">Blog Post</Link>
      </nav>
    </div>
  );
}
```

---

### Q4. How do you implement navigation programmatically?

**Answer:**
Programmatic navigation uses the `useNavigate` hook to navigate without user clicking links, enabling redirects after form submissions, authentication, or conditional logic. It accepts a path string or delta number for history navigation, with options for state passing and history replacement.

**Example:**
A login form that redirects to dashboard after successful authentication, or a shopping cart that navigates to checkout after adding items. Navigation is triggered by code logic rather than user clicking a Link component.

**Code Snippet:**

```javascript
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  // Get redirect path from location state (if user was redirected to login)
  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://api.example.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);

        // Navigate to the page user was trying to access, or dashboard
        navigate(from, { replace: true });

        // Or navigate with state
        // navigate('/dashboard', {
        //   state: { userName: data.user.name },
        //   replace: true
        // });
      } else {
        alert("Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={credentials.email}
        onChange={(e) =>
          setCredentials({ ...credentials, email: e.target.value })
        }
        placeholder="Email"
      />
      <input
        type="password"
        value={credentials.password}
        onChange={(e) =>
          setCredentials({ ...credentials, password: e.target.value })
        }
        placeholder="Password"
      />
      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}

// Different Navigation Patterns
function NavigationExamples() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Basic navigation */}
      <button onClick={() => navigate("/about")}>Go to About</button>

      {/* Navigate with state */}
      <button
        onClick={() =>
          navigate("/profile", {
            state: { from: "home", userId: 123 },
          })
        }
      >
        Go to Profile with State
      </button>

      {/* Replace history (no back button) */}
      <button onClick={() => navigate("/dashboard", { replace: true })}>
        Go to Dashboard (Replace)
      </button>

      {/* Navigate back */}
      <button onClick={() => navigate(-1)}>Go Back</button>

      {/* Navigate forward */}
      <button onClick={() => navigate(1)}>Go Forward</button>

      {/* Navigate back 2 pages */}
      <button onClick={() => navigate(-2)}>Go Back 2 Pages</button>

      {/* Conditional navigation */}
      <button
        onClick={() => {
          const hasPermission = checkPermission();
          if (hasPermission) {
            navigate("/admin");
          } else {
            navigate("/access-denied");
          }
        }}
      >
        Go to Admin (Conditional)
      </button>
    </div>
  );
}

function checkPermission() {
  // Your permission logic
  return true;
}

// Shopping Cart Example
function ShoppingCart({ items }) {
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Cart is empty");
      return;
    }

    // Navigate to checkout with cart data
    navigate("/checkout", {
      state: {
        items: items,
        total: items.reduce((sum, item) => sum + item.price, 0),
      },
    });
  };

  return (
    <div>
      <h2>Shopping Cart ({items.length} items)</h2>
      <button onClick={handleCheckout}>Proceed to Checkout</button>
    </div>
  );
}

// Receiving navigation state
function CheckoutPage() {
  const location = useLocation();
  const { items, total } = location.state || { items: [], total: 0 };

  return (
    <div>
      <h1>Checkout</h1>
      <p>Total items: {items.length}</p>
      <p>Total amount: ${total}</p>
    </div>
  );
}
```

---

### Q5. How do you access and use query parameters and location state?

**Answer:**
Query parameters are accessed using `useSearchParams` hook which provides methods to read and update URL query strings, while location state is accessed via `useLocation` hook for passing data between routes without URL exposure. Both enable data passing without props drilling.

**Example:**
A search page with filters in URL query params (`/search?query=laptop&category=electronics&sort=price`) where filters persist across page reloads, and a product page receiving data through location state for faster initial render before API call.

**Code Snippet:**

```javascript
import {
  useSearchParams,
  useLocation,
  useNavigate,
  Link,
} from "react-router-dom";
import { useState, useEffect } from "react";

// Query Parameters Example
function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Read query parameters
  const query = searchParams.get("query") || "";
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "relevance";
  const page = parseInt(searchParams.get("page") || "1");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query) {
      fetchResults();
    }
  }, [query, category, sort, page]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      // Build API URL with query params
      const apiUrl = new URL("https://api.example.com/search");
      apiUrl.searchParams.append("q", query);
      apiUrl.searchParams.append("category", category);
      apiUrl.searchParams.append("sort", sort);
      apiUrl.searchParams.append("page", page);

      const response = await fetch(apiUrl);
      const data = await response.json();
      setResults(data.results);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Update single query parameter
  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);

    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }

    // Reset page when filters change
    if (key !== "page") {
      newParams.set("page", "1");
    }

    setSearchParams(newParams);
  };

  // Update multiple query parameters
  const updateMultipleFilters = (updates) => {
    const newParams = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });

    setSearchParams(newParams);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchParams({ query: query }); // Keep only query
  };

  return (
    <div>
      <h1>Search Results for "{query}"</h1>

      {/* Filter Controls */}
      <div className="filters">
        <select
          value={category}
          onChange={(e) => updateFilter("category", e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="books">Books</option>
          <option value="clothing">Clothing</option>
        </select>

        <select
          value={sort}
          onChange={(e) => updateFilter("sort", e.target.value)}
        >
          <option value="relevance">Relevance</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>

        <button onClick={clearFilters}>Clear Filters</button>
      </div>

      {/* Results */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {results.map((result) => (
            <div key={result.id}>
              <h3>{result.title}</h3>
              <Link
                to={`/product/${result.id}`}
                state={{ product: result }} // Pass data via state
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => updateFilter("page", page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button onClick={() => updateFilter("page", page + 1)}>Next</button>
      </div>

      {/* Current URL display */}
      <p>Current URL: {window.location.pathname + window.location.search}</p>
    </div>
  );
}

// Location State Example
function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { productId } = useParams();

  // Try to get product from location state (instant display)
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!product);

  useEffect(() => {
    // If no state passed, fetch from API
    if (!product) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.example.com/products/${productId}`,
      );
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = () => {
    // Navigate to cart with updated state
    navigate("/cart", {
      state: {
        addedProduct: product,
        from: location.pathname,
        message: `${product.name} added to cart`,
      },
    });
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <button onClick={addToCart}>Add to Cart</button>

      {/* Show where we came from */}
      {location.state?.from && <p>Referred from: {location.state.from}</p>}
    </div>
  );
}

// Cart Component receiving state
function Cart() {
  const location = useLocation();
  const { addedProduct, message } = location.state || {};

  useEffect(() => {
    if (message) {
      alert(message);
    }
  }, [message]);

  return (
    <div>
      <h1>Shopping Cart</h1>
      {addedProduct && (
        <div className="notification">Recently added: {addedProduct.name}</div>
      )}
    </div>
  );
}

// Advanced: Custom Hook for Query Params
function useQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = (key, defaultValue = null) => {
    return searchParams.get(key) || defaultValue;
  };

  const setParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const setParams = (params) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    setSearchParams(newParams);
  };

  const getAllParams = () => {
    const params = {};
    for (let [key, value] of searchParams.entries()) {
      params[key] = value;
    }
    return params;
  };

  return {
    getParam,
    setParam,
    setParams,
    getAllParams,
    searchParams,
  };
}

// Using custom hook
function FilteredList() {
  const { getParam, setParam, getAllParams } = useQueryParams();

  const filters = getAllParams();

  return (
    <div>
      <input
        value={getParam("search", "")}
        onChange={(e) => setParam("search", e.target.value)}
        placeholder="Search..."
      />
      <p>All filters: {JSON.stringify(filters)}</p>
    </div>
  );
}
```

---

## **INTERMEDIATE - NESTED ROUTING & LAYOUTS**

### Q6. How do you implement nested routes and layouts?

**Answer:**
Nested routes allow parent routes to render child routes within them, creating hierarchical URL structures and shared layouts. The parent component uses `<Outlet />` to render child route components, enabling consistent headers, sidebars, or navigation across related pages.

**Example:**
A dashboard with shared sidebar navigation where `/dashboard/profile`, `/dashboard/settings`, and `/dashboard/analytics` all render within the same dashboard layout without duplicating header and sidebar code.

**Code Snippet:**

```javascript
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet,
  useLocation,
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Parent route with nested children */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} /> {/* /dashboard */}
          <Route path="profile" element={<Profile />} />{" "}
          {/* /dashboard/profile */}
          <Route path="settings" element={<Settings />} />{" "}
          {/* /dashboard/settings */}
          <Route path="analytics" element={<Analytics />} />{" "}
          {/* /dashboard/analytics */}
        </Route>

        {/* Multi-level nesting */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UsersLayout />}>
            <Route index element={<UsersList />} />
            <Route path=":userId" element={<UserDetail />} />
            <Route path=":userId/edit" element={<UserEdit />} />
          </Route>
          <Route path="products" element={<ProductsLayout />}>
            <Route index element={<ProductsList />} />
            <Route path="new" element={<ProductCreate />} />
            <Route path=":productId" element={<ProductDetail />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Dashboard Layout (Parent)
function DashboardLayout() {
  const location = useLocation();

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <nav>
          <Link to="/dashboard">Home</Link>
          <Link to="/dashboard/profile">Profile</Link>
          <Link to="/dashboard/settings">Settings</Link>
          <Link to="/dashboard/analytics">Analytics</Link>
        </nav>
      </header>

      <div className="dashboard-content">
        <aside className="dashboard-sidebar">
          <h3>Navigation</h3>
          <ul>
            <li>
              <Link
                to="/dashboard"
                className={location.pathname === "/dashboard" ? "active" : ""}
              >
                Overview
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/profile"
                className={
                  location.pathname.includes("profile") ? "active" : ""
                }
              >
                Profile
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/settings"
                className={
                  location.pathname.includes("settings") ? "active" : ""
                }
              >
                Settings
              </Link>
            </li>
          </ul>
        </aside>

        <main className="dashboard-main">
          {/* Child routes render here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// Child Components
function DashboardHome() {
  return (
    <div>
      <h2>Dashboard Home</h2>
      <p>Welcome to your dashboard</p>
    </div>
  );
}

function Profile() {
  return (
    <div>
      <h2>Profile</h2>
      <p>User profile information</p>
    </div>
  );
}

function Settings() {
  return (
    <div>
      <h2>Settings</h2>
      <p>Application settings</p>
    </div>
  );
}

// Multi-level nesting
function AdminLayout() {
  return (
    <div className="admin-layout">
      <header>
        <h1>Admin Panel</h1>
        <nav>
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/products">Products</Link>
        </nav>
      </header>
      <Outlet /> {/* Renders UsersLayout or ProductsLayout */}
    </div>
  );
}

function UsersLayout() {
  return (
    <div className="users-section">
      <h2>User Management</h2>
      <nav>
        <Link to="/admin/users">All Users</Link>
      </nav>
      <Outlet /> {/* Renders UsersList, UserDetail, or UserEdit */}
    </div>
  );
}

function UsersList() {
  const users = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Smith" },
  ];

  return (
    <div>
      <h3>Users List</h3>
      {users.map((user) => (
        <div key={user.id}>
          <Link to={`/admin/users/${user.id}`}>{user.name}</Link>
          {" - "}
          <Link to={`/admin/users/${user.id}/edit`}>Edit</Link>
        </div>
      ))}
    </div>
  );
}

// Shared Layout with Context
import { createContext, useContext, useState } from "react";

const LayoutContext = createContext();

function SharedLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState("light");

  return (
    <LayoutContext.Provider
      value={{
        sidebarCollapsed,
        setSidebarCollapsed,
        theme,
        setTheme,
      }}
    >
      <div className={`layout theme-${theme}`}>
        <Header />
        <div className="layout-body">
          <Sidebar collapsed={sidebarCollapsed} />
          <main className="main-content">
            <Outlet context={{ theme, setTheme }} />
          </main>
        </div>
      </div>
    </LayoutContext.Provider>
  );
}

// Access layout context in child
function ChildComponent() {
  const { theme, setTheme } = useContext(LayoutContext);
  // Or use outlet context
  // const { theme, setTheme } = useOutletContext();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  );
}
```

---

### Q7. How do you implement protected/private routes with authentication?

**Answer:**
Protected routes restrict access based on authentication status by wrapping routes with components that check auth state and redirect unauthorized users to login. They verify tokens, user permissions, and handle authentication flows while preserving intended destination for post-login redirect.

**Example:**
An admin dashboard accessible only to authenticated users where unauthenticated visitors are redirected to login page, and after successful login, they're redirected back to the page they originally tried to access.

**Code Snippet:**

```javascript
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  Outlet,
} from "react-router-dom";
import { createContext, useContext, useState, useEffect } from "react";

// Auth Context
const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (check token, validate, etc.)
    const token = localStorage.getItem("authToken");
    if (token) {
      // Validate token and get user data
      validateToken(token)
        .then((userData) => {
          setUser(userData);
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem("authToken");
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch("https://api.example.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("authToken", data.token);
        setUser(data.user);
        return { success: true };
      }

      return { success: false, error: data.message };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

async function validateToken(token) {
  const response = await fetch("https://api.example.com/validate", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error("Invalid token");
  return response.json();
}

// Protected Route Component
function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login, save intended destination
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role if required
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

// Alternative: Protected Layout with Outlet
function ProtectedLayout() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

// Role-Based Route Protection
function RoleBasedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

// App with Protected Routes
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Protected routes - Method 1: Wrap individual routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Protected routes - Method 2: Protected Layout */}
          <Route element={<ProtectedLayout />}>
            <Route path="/settings" element={<Settings />} />
            <Route path="/account" element={<Account />} />
          </Route>

          {/* Role-based protected routes */}
          <Route
            path="/admin"
            element={
              <RoleBasedRoute allowedRoles={["admin", "superadmin"]}>
                <AdminDashboard />
              </RoleBasedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute requiredRole="admin">
                <UserManagement />
              </ProtectedRoute>
            }
          />

          {/* Nested protected routes */}
          <Route path="/app" element={<ProtectedLayout />}>
            <Route index element={<AppHome />} />
            <Route path="projects" element={<Projects />} />
            <Route path="team" element={<Team />} />

            {/* Admin only nested routes */}
            <Route
              path="admin"
              element={
                <RoleBasedRoute allowedRoles={["admin"]}>
                  <Outlet />
                </RoleBasedRoute>
              }
            >
              <Route path="settings" element={<AdminSettings />} />
              <Route path="reports" element={<AdminReports />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

// Login Component
function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Get the page user was trying to access
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await login(credentials.email, credentials.password);

    if (result.success) {
      // Redirect to intended page or dashboard
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div>
      <h1>Login</h1>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={credentials.email}
          onChange={(e) =>
            setCredentials({ ...credentials, email: e.target.value })
          }
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={credentials.password}
          onChange={(e) =>
            setCredentials({ ...credentials, password: e.target.value })
          }
          placeholder="Password"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

// Protected Component Example
function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user.name}!</p>
      <p>Role: {user.role}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

// Unauthorized Page
function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Unauthorized Access</h1>
      <p>You don't have permission to access this page.</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}
```

---

### Q8. How do you implement dynamic route generation and routing configuration?

**Answer:**
Dynamic route generation creates routes programmatically from data arrays or API responses, useful for CMS, multi-tenant applications, or dynamic content. Route configurations can be centralized in objects/arrays and mapped to Route components, enabling easier maintenance and permission-based routing.

**Example:**
A CMS where page routes are defined in a database and fetched at runtime, or a multi-tenant SaaS where each tenant has custom routes. Routes are generated dynamically based on user permissions, content availability, or tenant configuration.

**Code Snippet:**

```javascript
import { BrowserRouter, Routes, Route, useRoutes } from "react-router-dom";
import { useState, useEffect } from "react";

// Route Configuration Object
const routeConfig = [
  {
    path: "/",
    element: <Home />,
    auth: false,
    title: "Home",
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    auth: true,
    children: [
      {
        index: true,
        element: <DashboardHome />,
        title: "Dashboard",
      },
      {
        path: "profile",
        element: <Profile />,
        title: "Profile",
        roles: ["user", "admin"],
      },
      {
        path: "settings",
        element: <Settings />,
        title: "Settings",
        roles: ["user", "admin"],
      },
      {
        path: "admin",
        element: <AdminPanel />,
        title: "Admin",
        roles: ["admin"],
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
    auth: false,
    title: "Login",
  },
];

// Generate Routes from Config
function AppRoutes({ user }) {
  const filterRoutesByRole = (routes) => {
    return routes
      .filter((route) => {
        // Filter by authentication
        if (route.auth && !user) return false;

        // Filter by roles
        if (route.roles && (!user || !route.roles.includes(user.role))) {
          return false;
        }

        return true;
      })
      .map((route) => ({
        ...route,
        children: route.children
          ? filterRoutesByRole(route.children)
          : undefined,
      }));
  };

  const filteredRoutes = filterRoutesByRole(routeConfig);

  return useRoutes(filteredRoutes);
}

// Dynamic Routes from API
function DynamicRoutesApp() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoutesFromAPI();
  }, []);

  const fetchRoutesFromAPI = async () => {
    try {
      const response = await fetch("https://api.example.com/routes");
      const data = await response.json();

      // Transform API data to route config
      const dynamicRoutes = data.pages.map((page) => ({
        path: page.slug,
        element: <DynamicPage pageData={page} />,
        title: page.title,
      }));

      setRoutes(dynamicRoutes);
    } catch (error) {
      console.error("Failed to load routes:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        {/* Static routes */}
        <Route path="/" element={<Home />} />

        {/* Dynamic routes from API */}
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Dynamic Page Component
function DynamicPage({ pageData }) {
  return (
    <div>
      <h1>{pageData.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: pageData.content }} />
    </div>
  );
}

// Advanced: Route Generator with HOC
function createProtectedRoute(Component, options = {}) {
  return function ProtectedComponent(props) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
      return <Navigate to="/login" state={{ from: location }} />;
    }

    if (options.roles && !options.roles.includes(user.role)) {
      return <Navigate to="/unauthorized" />;
    }

    return <Component {...props} />;
  };
}

// Generate routes with HOC
const protectedRoutes = [
  {
    path: "/dashboard",
    component: Dashboard,
    roles: ["user", "admin"],
  },
  {
    path: "/admin",
    component: AdminPanel,
    roles: ["admin"],
  },
].map((route) => ({
  path: route.path,
  element: createProtectedRoute(route.component, { roles: route.roles })({}),
}));

// Multi-Tenant Dynamic Routing
function MultiTenantApp() {
  const [tenantConfig, setTenantConfig] = useState(null);
  const subdomain = window.location.hostname.split(".")[0];

  useEffect(() => {
    loadTenantConfig(subdomain);
  }, [subdomain]);

  const loadTenantConfig = async (tenant) => {
    try {
      const response = await fetch(
        `https://api.example.com/tenants/${tenant}/config`,
      );
      const config = await response.json();
      setTenantConfig(config);
    } catch (error) {
      console.error("Failed to load tenant config:", error);
    }
  };

  if (!tenantConfig) return <div>Loading tenant...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home tenant={tenantConfig} />} />

        {/* Generate routes based on tenant features */}
        {tenantConfig.features.billing && (
          <Route path="/billing" element={<Billing />} />
        )}

        {tenantConfig.features.analytics && (
          <Route path="/analytics" element={<Analytics />} />
        )}

        {tenantConfig.features.reports && (
          <Route path="/reports" element={<Reports />} />
        )}

        {/* Custom pages for tenant */}
        {tenantConfig.customPages?.map((page) => (
          <Route
            key={page.id}
            path={page.path}
            element={<CustomPage page={page} />}
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
}

// Route Configuration with Lazy Loading
const lazyRouteConfig = [
  {
    path: "/dashboard",
    component: React.lazy(() => import("./pages/Dashboard")),
    auth: true,
  },
  {
    path: "/profile",
    component: React.lazy(() => import("./pages/Profile")),
    auth: true,
  },
  {
    path: "/admin",
    component: React.lazy(() => import("./pages/Admin")),
    auth: true,
    roles: ["admin"],
  },
];

function LazyRoutesApp() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          {lazyRouteConfig.map((route, index) => {
            const Component = route.component;
            const element = route.auth ? (
              <ProtectedRoute roles={route.roles}>
                <Component />
              </ProtectedRoute>
            ) : (
              <Component />
            );

            return <Route key={index} path={route.path} element={element} />;
          })}
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// Breadcrumb Generator from Routes
function useBreadcrumbs() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  const breadcrumbs = pathSegments.map((segment, index) => {
    const path = "/" + pathSegments.slice(0, index + 1).join("/");
    const route = routeConfig.find((r) => r.path === path);

    return {
      label: route?.title || segment.charAt(0).toUpperCase() + segment.slice(1),
      path: path,
    };
  });

  return [{ label: "Home", path: "/" }, ...breadcrumbs];
}

function Breadcrumbs() {
  const breadcrumbs = useBreadcrumbs();

  return (
    <nav className="breadcrumbs">
      {breadcrumbs.map((crumb, index) => (
        <span key={crumb.path}>
          {index > 0 && " / "}
          <Link to={crumb.path}>{crumb.label}</Link>
        </span>
      ))}
    </nav>
  );
}
```

---

## **ADVANCED - OPTIMIZATION & LAZY LOADING**

### Q9. How do you implement lazy loading and code splitting for routes?

**Answer:**
Lazy loading delays route component loading until needed, reducing initial bundle size and improving load times. React.lazy() dynamically imports components, Suspense provides fallback UI during loading, and webpack automatically creates separate chunks for each lazy-loaded component.

**Example:**
An application where admin pages are only loaded when admin users access them, reducing the initial JavaScript bundle size for regular users. Each route loads its JavaScript chunk on-demand, with a loading spinner displayed during the download.

**Code Snippet:**

```javascript
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";

// Lazy load components
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));

// With named exports
const Analytics = lazy(() =>
  import("./pages/Analytics").then((module) => ({ default: module.Analytics })),
);

// With delay for testing
const DelayedComponent = lazy(() => {
  return Promise.all([
    import("./pages/SomeComponent"),
    new Promise((resolve) => setTimeout(resolve, 1000)), // Artificial delay
  ]).then(([module]) => module);
});

// Loading Component
function LoadingFallback() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading page...</p>
    </div>
  );
}

// Error Boundary for Lazy Loading
import { Component } from "react";

class LazyLoadErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Lazy loading error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h2>Failed to load page</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      );
    }

    return this.props.children;
  }
}

// App with Lazy Loading
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <LazyLoadErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Suspense>
      </LazyLoadErrorBoundary>
    </BrowserRouter>
  );
}

// Nested Lazy Loading
const DashboardLayout = lazy(() => import("./layouts/DashboardLayout"));
const DashboardHome = lazy(() => import("./pages/dashboard/Home"));
const DashboardAnalytics = lazy(() => import("./pages/dashboard/Analytics"));
const DashboardReports = lazy(() => import("./pages/dashboard/Reports"));

function AppWithNestedLazy() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route
              index
              element={
                <Suspense fallback={<div>Loading...</div>}>
                  <DashboardHome />
                </Suspense>
              }
            />
            <Route
              path="analytics"
              element={
                <Suspense fallback={<div>Loading analytics...</div>}>
                  <DashboardAnalytics />
                </Suspense>
              }
            />
            <Route
              path="reports"
              element={
                <Suspense fallback={<div>Loading reports...</div>}>
                  <DashboardReports />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// Preloading Routes
const routeComponents = {
  home: () => import("./pages/Home"),
  dashboard: () => import("./pages/Dashboard"),
  profile: () => import("./pages/Profile"),
};

function preloadRoute(routeName) {
  if (routeComponents[routeName]) {
    routeComponents[routeName]();
  }
}

// Preload on hover
function NavigationWithPreload() {
  return (
    <nav>
      <Link to="/dashboard" onMouseEnter={() => preloadRoute("dashboard")}>
        Dashboard
      </Link>
      <Link to="/profile" onMouseEnter={() => preloadRoute("profile")}>
        Profile
      </Link>
    </nav>
  );
}

// Retry Loading on Failure
function lazyWithRetry(componentImport, retries = 3, interval = 1000) {
  return lazy(() => {
    return new Promise((resolve, reject) => {
      const attemptLoad = (retriesLeft) => {
        componentImport()
          .then(resolve)
          .catch((error) => {
            if (retriesLeft === 0) {
              reject(error);
              return;
            }

            console.log(`Retrying lazy load... (${retriesLeft} attempts left)`);
            setTimeout(() => {
              attemptLoad(retriesLeft - 1);
            }, interval);
          });
      };

      attemptLoad(retries);
    });
  });
}

const RobustComponent = lazyWithRetry(() => import("./pages/RobustPage"));

// Conditional Lazy Loading
function ConditionalLazyLoad() {
  const { user } = useAuth();

  // Only load admin components if user is admin
  const AdminRoutes =
    user?.role === "admin" ? lazy(() => import("./routes/AdminRoutes")) : null;

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {AdminRoutes && (
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <AdminRoutes />
            </Suspense>
          }
        />
      )}
    </Routes>
  );
}

// Advanced: Route-based Code Splitting with webpack magic comments
const Dashboard = lazy(
  () =>
    import(
      /* webpackChunkName: "dashboard" */
      /* webpackPreload: true */
      "./pages/Dashboard"
    ),
);

const AdminPanel = lazy(
  () =>
    import(
      /* webpackChunkName: "admin" */
      /* webpackPrefetch: true */
      "./pages/AdminPanel"
    ),
);

// Progress indicator for lazy loading
function LazyLoadProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + 10;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${progress}%` }} />
      <p>Loading... {progress}%</p>
    </div>
  );
}

// Custom Suspense Wrapper
function SuspenseRoute({ element, fallback }) {
  return (
    <Suspense fallback={fallback || <LoadingFallback />}>{element}</Suspense>
  );
}

function AppWithSuspenseRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={
            <SuspenseRoute
              element={<Dashboard />}
              fallback={<div>Loading Dashboard...</div>}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
```

---

### Q10. How do you handle 404 (Not Found) and error pages in routing?

**Answer:**
404 pages are implemented using catch-all routes with path="\*" placed at the end of route definitions, matching any unmatched URLs. Error boundaries catch rendering errors, while error pages can show customized messages, navigation options, and log errors for debugging.

**Example:**
An application where visiting non-existent URLs like `/invalid-page` displays a custom 404 page with suggestions, search, or navigation back to home, instead of showing a blank screen or default browser error.

**Code Snippet:**

```javascript
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Component } from "react";

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products/:id" element={<ProductDetail />} />

          {/* 404 Catch-all route - must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

// Basic 404 Page
function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="not-found-container">
      <h1>404 - Page Not Found</h1>
      <p>
        The page <code>{location.pathname}</code> does not exist.
      </p>

      <div className="actions">
        <button onClick={() => navigate("/")}>Go Home</button>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
}

// Advanced 404 with Suggestions
function AdvancedNotFound() {
  const navigate = useNavigate();
  const location = useLocation();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Find similar routes
    const availableRoutes = [
      { path: "/dashboard", name: "Dashboard" },
      { path: "/products", name: "Products" },
      { path: "/about", name: "About" },
      { path: "/contact", name: "Contact" },
    ];

    const similar = availableRoutes.filter(
      (route) => calculateSimilarity(location.pathname, route.path) > 0.5,
    );

    setSuggestions(similar);

    // Log 404 error for analytics
    logError404(location.pathname);
  }, [location]);

  const calculateSimilarity = (str1, str2) => {
    // Simple similarity calculation
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;

    if (longer.length === 0) return 1.0;

    const editDistance = calculateEditDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  };

  const calculateEditDistance = (str1, str2) => {
    const matrix = [];

    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1,
          );
        }
      }
    }

    return matrix[str2.length][str1.length];
  };

  const logError404 = (path) => {
    // Send to analytics service
    console.log("404 Error:", {
      path,
      referrer: document.referrer,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <div className="not-found-container">
      <h1>404</h1>
      <h2>Oops! Page not found</h2>
      <p>
        The page <code>{location.pathname}</code> does not exist.
      </p>

      {suggestions.length > 0 && (
        <div className="suggestions">
          <h3>Did you mean:</h3>
          <ul>
            {suggestions.map((route) => (
              <li key={route.path}>
                <Link to={route.path}>{route.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="search-container">
        <input
          type="text"
          placeholder="Search..."
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              navigate(`/search?q=${e.target.value}`);
            }
          }}
        />
      </div>

      <div className="popular-links">
        <h3>Popular Pages:</h3>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
}

// Error Boundary for Route Errors
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);

    // Log to error reporting service
    this.logErrorToService(error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });
  }

  logErrorToService(error, errorInfo) {
    // Send to Sentry, LogRocket, etc.
    console.log("Logging error to service:", {
      message: error.toString(),
      stack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-page">
          <h1>Something went wrong</h1>
          <p>We're sorry, but something unexpected happened.</p>

          {process.env.NODE_ENV === "development" && (
            <details style={{ whiteSpace: "pre-wrap", marginTop: "20px" }}>
              <summary>Error Details (Development Only)</summary>
              <p>
                <strong>Error:</strong> {this.state.error?.toString()}
              </p>
              <p>
                <strong>Stack:</strong>
              </p>
              <code>{this.state.errorInfo?.componentStack}</code>
            </details>
          )}

          <div className="error-actions">
            <button onClick={this.handleReset}>Go to Home</button>
            <button onClick={() => window.location.reload()}>
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Different Error Types
function ErrorPages() {
  return (
    <Routes>
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/403" element={<ForbiddenPage />} />
      <Route path="/500" element={<ServerErrorPage />} />
      <Route path="/503" element={<MaintenancePage />} />
    </Routes>
  );
}

function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <div className="error-page">
      <h1>403 - Forbidden</h1>
      <p>You don't have permission to access this resource.</p>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}

function ServerErrorPage() {
  const navigate = useNavigate();

  return (
    <div className="error-page">
      <h1>500 - Server Error</h1>
      <p>Something went wrong on our end. Please try again later.</p>
      <button onClick={() => window.location.reload()}>Retry</button>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}

function MaintenancePage() {
  return (
    <div className="error-page">
      <h1>503 - Maintenance Mode</h1>
      <p>We're currently performing maintenance. Please check back soon.</p>
      <p>Expected completion: 2 hours</p>
    </div>
  );
}

// Resource Not Found (different from 404 route)
function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`https://api.example.com/products/${id}`);

      if (response.status === 404) {
        setNotFound(true);
        return;
      }

      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  if (notFound) {
    return (
      <div className="resource-not-found">
        <h2>Product Not Found</h2>
        <p>The product with ID {id} does not exist.</p>
        <Link to="/products">View All Products</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
}

// Redirect old URLs
function AppWithRedirects() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect old paths */}
        <Route path="/old-about" element={<Navigate to="/about" replace />} />
        <Route path="/old-products/:id" element={<RedirectToNewProduct />} />

        {/* Current routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function RedirectToNewProduct() {
  const { id } = useParams();
  return <Navigate to={`/products/${id}`} replace />;
}
```

---

## **SUPER ADVANCED - PERFORMANCE & COMPLEX PATTERNS**

### Q11. How do you implement scroll restoration and scroll to top on route change?

**Answer:**
Scroll restoration maintains scroll position across navigation or resets scroll to top on route changes, providing better UX. React Router v6 has built-in scroll restoration, but custom implementations handle edge cases like preserving scroll in modals, tabs, or infinite scroll components.

**Example:**
A blog site where clicking back button returns to the exact scroll position in the article list, but navigating to a new article scrolls to top. Shopping cart maintains scroll position when adding items, while checkout process always starts at top.

**Code Snippet:**

```javascript
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  ScrollRestoration,
} from "react-router-dom";
import { useEffect, useRef, useLayoutEffect } from "react";

// Method 1: Simple Scroll to Top on Route Change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppWithScrollToTop() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

// Method 2: Smooth Scroll to Top
function SmoothScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

// Method 3: Conditional Scroll (skip for certain routes)
function ConditionalScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Don't scroll for these paths
    const noScrollPaths = ["/modal", "/drawer", "/tabs"];
    const shouldSkipScroll = noScrollPaths.some((path) =>
      pathname.startsWith(path),
    );

    if (!shouldSkipScroll) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

// Method 4: Scroll Restoration (preserve scroll position)
function useScrollRestoration() {
  const location = useLocation();
  const scrollPositions = useRef(new Map());

  useLayoutEffect(() => {
    // Save current scroll position
    const currentKey = location.key || "default";
    scrollPositions.current.set(currentKey, window.scrollY);

    // Restore scroll position
    return () => {
      const savedPosition = scrollPositions.current.get(location.key);
      if (savedPosition !== undefined) {
        window.scrollTo(0, savedPosition);
      }
    };
  }, [location]);
}

function AppWithScrollRestoration() {
  useScrollRestoration();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  );
}

// Method 5: Advanced Scroll Management
class ScrollManager {
  constructor() {
    this.positions = new Map();
    this.shouldPreserve = new Set();
  }

  savePosition(key, position) {
    this.positions.set(key, position);
  }

  getPosition(key) {
    return this.positions.get(key);
  }

  setShouldPreserve(path, shouldPreserve) {
    if (shouldPreserve) {
      this.shouldPreserve.add(path);
    } else {
      this.shouldPreserve.delete(path);
    }
  }

  shouldPreserveScroll(path) {
    return this.shouldPreserve.has(path);
  }

  clear() {
    this.positions.clear();
  }
}

const scrollManager = new ScrollManager();

// Preserve scroll for specific routes
scrollManager.setShouldPreserve("/products", true);
scrollManager.setShouldPreserve("/search", true);

function AdvancedScrollManagement() {
  const location = useLocation();
  const prevLocationRef = useRef(location);

  useLayoutEffect(() => {
    const prevLocation = prevLocationRef.current;
    const currentPath = location.pathname;
    const prevPath = prevLocation.pathname;

    // Save previous scroll position if needed
    if (scrollManager.shouldPreserveScroll(prevPath)) {
      scrollManager.savePosition(prevLocation.key, window.scrollY);
    }

    // Restore or reset scroll
    if (scrollManager.shouldPreserveScroll(currentPath)) {
      const savedPosition = scrollManager.getPosition(location.key);
      if (savedPosition !== undefined) {
        // Delay to ensure content is rendered
        setTimeout(() => {
          window.scrollTo(0, savedPosition);
        }, 0);
      }
    } else {
      window.scrollTo(0, 0);
    }

    prevLocationRef.current = location;
  }, [location]);

  return null;
}

// Scroll to Element on Route Change
function ScrollToElement() {
  const location = useLocation();

  useEffect(() => {
    // Check if there's a hash in URL
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
}

// Usage: navigate to "/about#team" scrolls to element with id="team"

// Custom Hook for Scroll Management
function useScrollManagement(options = {}) {
  const location = useLocation();
  const {
    scrollToTop = true,
    smooth = false,
    preserveScroll = false,
    scrollDelay = 0,
    elementId = null,
  } = options;

  useLayoutEffect(() => {
    const scrollToPosition = () => {
      if (elementId) {
        // Scroll to specific element
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({
            behavior: smooth ? "smooth" : "auto",
            block: "start",
          });
        }
      } else if (location.hash) {
        // Scroll to hash
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({
            behavior: smooth ? "smooth" : "auto",
          });
        }
      } else if (scrollToTop && !preserveScroll) {
        // Scroll to top
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: smooth ? "smooth" : "auto",
        });
      }
    };

    if (scrollDelay > 0) {
      const timeoutId = setTimeout(scrollToPosition, scrollDelay);
      return () => clearTimeout(timeoutId);
    } else {
      scrollToPosition();
    }
  }, [location, scrollToTop, smooth, preserveScroll, scrollDelay, elementId]);
}

// Using the custom hook
function ProductsPage() {
  useScrollManagement({
    scrollToTop: true,
    smooth: true,
    scrollDelay: 100, // Wait for content to render
  });

  return (
    <div>
      <h1>Products</h1>
      {/* Product list */}
    </div>
  );
}

// Preserve scroll for infinite scroll
function InfiniteScrollPage() {
  const location = useLocation();
  const scrollPositionRef = useRef(0);

  useEffect(() => {
    // Save scroll position when leaving
    return () => {
      scrollPositionRef.current = window.scrollY;
    };
  }, []);

  useEffect(() => {
    // Restore scroll position when returning
    if (scrollPositionRef.current > 0) {
      window.scrollTo(0, scrollPositionRef.current);
    }
  }, [location.key]);

  return <div>{/* Infinite scroll content */}</div>;
}

// Tab Navigation without scroll
function TabbedPage() {
  const [activeTab, setActiveTab] = useState("tab1");
  const scrollPositionRef = useRef(0);

  const handleTabChange = (tab) => {
    // Don't scroll when changing tabs
    scrollPositionRef.current = window.scrollY;
    setActiveTab(tab);

    // Maintain scroll position
    requestAnimationFrame(() => {
      window.scrollTo(0, scrollPositionRef.current);
    });
  };

  return (
    <div>
      <div className="tabs">
        <button onClick={() => handleTabChange("tab1")}>Tab 1</button>
        <button onClick={() => handleTabChange("tab2")}>Tab 2</button>
        <button onClick={() => handleTabChange("tab3")}>Tab 3</button>
      </div>

      <div className="tab-content">
        {activeTab === "tab1" && <Tab1Content />}
        {activeTab === "tab2" && <Tab2Content />}
        {activeTab === "tab3" && <Tab3Content />}
      </div>
    </div>
  );
}

// Modal navigation without scroll
function ModalRoute() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  const scrollY = useRef(0);

  useEffect(() => {
    if (backgroundLocation) {
      // Modal is open - prevent body scroll
      scrollY.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY.current}px`;
      document.body.style.width = "100%";
    } else {
      // Modal is closed - restore scroll
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY.current);
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
    };
  }, [backgroundLocation]);

  return (
    <Routes location={backgroundLocation || location}>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}

// Complete App Example
function CompleteScrollApp() {
  return (
    <BrowserRouter>
      <AdvancedScrollManagement />
      <ScrollToElement />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/infinite" element={<InfiniteScrollPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

### Q12. How do you implement route transitions and animations?

**Answer:**
Route transitions add smooth animations between page changes, enhancing UX with fade, slide, or custom effects. Implementation uses CSS transitions, animation libraries like Framer Motion, or React Transition Group, with careful management of component mounting/unmounting timing.

**Example:**
A portfolio website where pages slide in from the right when navigating forward and from the left when going back. Modal routes fade in over the current page, and tab changes within a page have smooth crossfade transitions.

**Code Snippet:**

```javascript
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { TransitionGroup, CSSTransition } from "react-transition-group";
import { motion, AnimatePresence } from "framer-motion";
import { useRef } from "react";

// Method 1: CSS Transitions with React Transition Group
function AppWithCSSTransitions() {
  const location = useLocation();

  return (
    <BrowserRouter>
      <TransitionGroup component={null}>
        <CSSTransition key={location.key} classNames="fade" timeout={300}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </CSSTransition>
      </TransitionGroup>
    </BrowserRouter>
  );
}

// CSS for fade transition
/*
.fade-enter {
  opacity: 0;
}

.fade-enter-active {
  opacity: 1;
  transition: opacity 300ms ease-in;
}

.fade-exit {
  opacity: 1;
}

.fade-exit-active {
  opacity: 0;
  transition: opacity 300ms ease-out;
}
*/

// Method 2: Slide Transitions
function AppWithSlideTransitions() {
  const location = useLocation();

  return (
    <BrowserRouter>
      <TransitionGroup component={null}>
        <CSSTransition key={location.key} classNames="slide" timeout={400}>
          <div className="page-container">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
            </Routes>
          </div>
        </CSSTransition>
      </TransitionGroup>
    </BrowserRouter>
  );
}

// CSS for slide transition
/*
.page-container {
  position: absolute;
  width: 100%;
}

.slide-enter {
  transform: translateX(100%);
}

.slide-enter-active {
  transform: translateX(0);
  transition: transform 400ms ease-in-out;
}

.slide-exit {
  transform: translateX(0);
}

.slide-exit-active {
  transform: translateX(-100%);
  transition: transform 400ms ease-in-out;
}
*/

// Method 3: Framer Motion Animations
function AppWithFramerMotion() {
  const location = useLocation();

  const pageVariants = {
    initial: {
      opacity: 0,
      x: "-100vw",
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      x: "100vw",
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <Home />
              </motion.div>
            }
          />
          <Route
            path="/about"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <About />
              </motion.div>
            }
          />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

// Method 4: Custom Page Transition Component
function PageTransition({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function AppWithPageTransition() {
  const location = useLocation();

  return (
    <BrowserRouter>
      <PageTransition>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </PageTransition>
    </BrowserRouter>
  );
}

// Method 5: Direction-Based Transitions (forward/backward)
function useRouteDirection() {
  const location = useLocation();
  const prevLocationRef = useRef(null);
  const [direction, setDirection] = useState("forward");

  useEffect(() => {
    const routeOrder = ["/", "/about", "/products", "/contact"];
    const prevIndex = routeOrder.indexOf(prevLocationRef.current?.pathname);
    const currentIndex = routeOrder.indexOf(location.pathname);

    if (prevIndex !== -1 && currentIndex !== -1) {
      setDirection(currentIndex > prevIndex ? "forward" : "backward");
    }

    prevLocationRef.current = location;
  }, [location]);

  return direction;
}

function AppWithDirectionalTransitions() {
  const location = useLocation();
  const direction = useRouteDirection();

  const variants = {
    enter: (direction) => ({
      x: direction === "forward" ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction === "forward" ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={location.pathname}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </BrowserRouter>
  );
}

// Method 6: Complex Transitions with Multiple Elements
function PageWithComplexTransition() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 },
      }}
    >
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Page Title
      </motion.h1>

      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <p>Content slides in from left</p>
      </motion.div>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
      >
        Animated Button
      </motion.button>
    </motion.div>
  );
}

// Method 7: Modal Route Transitions
function AppWithModalTransitions() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <BrowserRouter>
      <AnimatePresence>
        <Routes location={backgroundLocation || location}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>

        {backgroundLocation && (
          <Routes>
            <Route
              path="/product/:id"
              element={
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="modal-overlay"
                >
                  <ProductModal />
                </motion.div>
              }
            />
          </Routes>
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
}

// Method 8: Staggered Animations
function StaggeredPage() {
  const items = ["Item 1", "Item 2", "Item 3", "Item 4"];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      {items.map((text, index) => (
        <motion.div key={index} variants={item}>
          {text}
        </motion.div>
      ))}
    </motion.div>
  );
}

// Method 9: Shared Element Transitions
function SharedElementTransition() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/products"
          element={
            <motion.div layoutId="products-page">
              <Products />
            </motion.div>
          }
        />
        <Route
          path="/product/:id"
          element={
            <motion.div layoutId="product-detail">
              <ProductDetail />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

// Method 10: Performance-Optimized Transitions
function OptimizedTransitions() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.2,
          ease: "easeInOut",
        }}
        style={{
          willChange: "opacity", // Performance hint
          position: "absolute",
          width: "100%",
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

// Custom Hook for Route Transitions
function useRouteTransition(options = {}) {
  const location = useLocation();
  const { duration = 0.3, type = "fade", direction = "forward" } = options;

  const transitions = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    slide: {
      initial: { x: direction === "forward" ? "100%" : "-100%" },
      animate: { x: 0 },
      exit: { x: direction === "forward" ? "-100%" : "100%" },
    },
    scale: {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0.8, opacity: 0 },
    },
  };

  return {
    location,
    transition: transitions[type],
    duration,
  };
}

// Usage
function TransitionedPage() {
  const { location, transition, duration } = useRouteTransition({
    type: "slide",
    duration: 0.4,
    direction: "forward",
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        {...transition}
        transition={{ duration }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
```

This comprehensive guide covers React Routing from basic concepts to super advanced patterns, with practical examples and production-ready code snippets for interview preparation.
