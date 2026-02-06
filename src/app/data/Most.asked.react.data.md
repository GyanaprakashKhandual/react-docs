# React Interview Questions - 2 Years Experience

A comprehensive guide covering the most asked React interview questions for developers with 2 years of experience.

---

## Core React Concepts

### 1. What is the difference between functional and class components?

**Answer:** Functional components are JavaScript functions that return JSX, while class components are ES6 classes that extend React.Component. With the introduction of Hooks, functional components can now handle state and lifecycle methods, making them the preferred choice.

```jsx
// Functional Component
function Welcome({ name }) {
  const [count, setCount] = useState(0);

  return (
    <h1>
      Hello, {name}. Count: {count}
    </h1>
  );
}

// Class Component
class Welcome extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <h1>
        Hello, {this.props.name}. Count: {this.state.count}
      </h1>
    );
  }
}
```

**Real-world example:** In modern applications, functional components are used for their simplicity and better performance. Class components are mainly seen in legacy codebases.

---

### 2. Explain the Virtual DOM and how React uses it.

**Answer:** The Virtual DOM is a lightweight copy of the actual DOM. React uses it to optimize updates by comparing the new Virtual DOM with the previous one (diffing), then updating only the changed parts in the real DOM (reconciliation).

**Real-world example:** When you update a user's profile picture in a social media app, React only re-renders the image component instead of the entire profile page, making the update fast and efficient.

---

### 3. What are Props and how do they differ from State?

**Answer:** Props are read-only data passed from parent to child components. State is mutable data managed within a component that can change over time.

```jsx
// Props - passed from parent
function UserCard({ name, email }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

// State - managed internally
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

**Real-world example:** In an e-commerce app, product details are passed as props to a ProductCard component, while the shopping cart quantity is managed in state.

---

### 4. What is the purpose of keys in React lists?

**Answer:** Keys help React identify which items have changed, been added, or removed. They should be stable, unique identifiers to optimize re-rendering.

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

**Real-world example:** In a messaging app, each message needs a unique key (like message ID) so React can efficiently update the list when new messages arrive without re-rendering all messages.

---

## React Hooks

### 5. Explain useState Hook with an example.

**Answer:** useState is a Hook that allows you to add state to functional components. It returns an array with the current state value and a function to update it.

```jsx
function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // API call
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button disabled={isLoading}>{isLoading ? "Loading..." : "Login"}</button>
    </form>
  );
}
```

**Real-world example:** Managing form inputs, loading states, modal visibility, or any data that changes based on user interaction.

---

### 6. What is useEffect and when do you use it?

**Answer:** useEffect performs side effects in functional components. It runs after render and can be configured to run on mount, update, or unmount using dependencies.

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Runs when userId changes
    async function fetchUser() {
      setLoading(true);
      const response = await fetch(`/api/users/${userId}`);
      const data = await response.json();
      setUser(data);
      setLoading(false);
    }

    fetchUser();
  }, [userId]); // Dependency array

  useEffect(() => {
    // Runs once on mount
    console.log("Component mounted");

    // Cleanup function - runs on unmount
    return () => {
      console.log("Component will unmount");
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  return <div>{user?.name}</div>;
}
```

**Real-world example:** Fetching data from APIs, subscribing to WebSocket connections, setting up event listeners, or updating the document title.

---

### 7. What is the difference between useMemo and useCallback?

**Answer:** useMemo memoizes a computed value, while useCallback memoizes a function. Both prevent unnecessary recalculations/recreations on re-renders.

```jsx
function ProductList({ products, category }) {
  // useMemo - memoizes the filtered result
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return products.filter((p) => p.category === category);
  }, [products, category]);

  // useCallback - memoizes the function itself
  const handleAddToCart = useCallback((productId) => {
    console.log("Adding to cart:", productId);
    // API call to add to cart
  }, []); // No dependencies, function never changes

  return (
    <div>
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
        />
      ))}
    </div>
  );
}
```

**Real-world example:** Use useMemo for expensive calculations like filtering large datasets. Use useCallback when passing callbacks to optimized child components to prevent unnecessary re-renders.

---

### 8. Explain useRef and its common use cases.

**Answer:** useRef creates a mutable reference that persists across re-renders without causing re-renders when changed. It's commonly used to access DOM elements directly.

```jsx
function SearchInput() {
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  useEffect(() => {
    // Focus input on mount
    inputRef.current.focus();

    // Count renders without causing re-render
    renderCount.current += 1;
  });

  return (
    <div>
      <input ref={inputRef} type="text" />
      <p>Render count: {renderCount.current}</p>
    </div>
  );
}
```

**Real-world example:** Accessing input fields for focus management, storing previous values, managing timers/intervals, or integrating with third-party DOM libraries.

---

### 9. What is useContext and how does it solve prop drilling?

**Answer:** useContext allows you to access context values without passing props through multiple levels. It solves prop drilling by providing a way to share data globally.

```jsx
// Create context
const ThemeContext = createContext();

// Provider component
function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Header />
      <MainContent />
    </ThemeContext.Provider>
  );
}

// Consuming context deep in the tree
function ThemeToggleButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Current theme: {theme}
    </button>
  );
}
```

**Real-world example:** Managing global state like authentication, theme preferences, language settings, or user preferences across the entire application.

---

## Component Lifecycle

### 10. Explain the component lifecycle in functional components using Hooks.

**Answer:** Functional components use useEffect to handle lifecycle events:

- **Mount:** useEffect with empty dependency array
- **Update:** useEffect with dependencies
- **Unmount:** Return cleanup function from useEffect

```jsx
function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // On Mount
    console.log("Component mounted");

    // Subscribe to chat room
    const unsubscribe = subscribeToRoom(roomId, (message) => {
      setMessages((prev) => [...prev, message]);
    });

    // On Unmount (cleanup)
    return () => {
      console.log("Component will unmount");
      unsubscribe();
    };
  }, []); // Empty array = runs once on mount

  useEffect(() => {
    // On Update (when roomId changes)
    console.log("Room changed to:", roomId);
  }, [roomId]);

  return (
    <div>
      {messages.map((msg) => (
        <p key={msg.id}>{msg.text}</p>
      ))}
    </div>
  );
}
```

**Real-world example:** Setting up WebSocket connections when component mounts, updating subscriptions when props change, and cleaning up listeners when component unmounts.

---

## State Management

### 11. What is lifting state up and when should you use it?

**Answer:** Lifting state up means moving state to the closest common ancestor component when multiple components need to share the same state.

```jsx
function ParentComponent() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div>
      <UserList onSelectUser={setSelectedUser} />
      <UserDetails user={selectedUser} />
    </div>
  );
}

function UserList({ onSelectUser }) {
  const users = ["Alice", "Bob", "Charlie"];

  return (
    <ul>
      {users.map((user) => (
        <li key={user} onClick={() => onSelectUser(user)}>
          {user}
        </li>
      ))}
    </ul>
  );
}

function UserDetails({ user }) {
  if (!user) return <p>Select a user</p>;
  return <div>Selected: {user}</div>;
}
```

**Real-world example:** In a dashboard, when a sidebar filter and main content need to share the same filter state, lift it to their common parent component.

---

### 12. Explain the Context API and when to use it over prop drilling.

**Answer:** Context API provides a way to pass data through the component tree without manually passing props at every level. Use it for global data that many components need.

```jsx
// Auth Context
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication on mount
    checkAuthStatus().then((user) => {
      setUser(user);
      setLoading(false);
    });
  }, []);

  const login = async (credentials) => {
    const user = await loginAPI(credentials);
    setUser(user);
  };

  const logout = () => {
    logoutAPI();
    setUser(null);
  };

  const value = { user, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook for easy access
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

// Usage in any component
function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

**Real-world example:** Authentication state, theme settings, language preferences, or any global configuration that needs to be accessed throughout the app.

---

### 13. What is Redux and when would you use it?

**Answer:** Redux is a predictable state management library that centralizes application state in a single store. Use it for complex applications with shared state across many components.

```jsx
// actions.js
export const addToCart = (product) => ({
  type: "ADD_TO_CART",
  payload: product,
});

// reducer.js
const initialState = {
  items: [],
  total: 0,
};

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        items: [...state.items, action.payload],
        total: state.total + action.payload.price,
      };
    default:
      return state;
  }
}

// Component usage
function ProductPage({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div>
      <h1>{product.name}</h1>
      <button onClick={handleAddToCart}>Add to Cart</button>
      <p>Cart has {cartItems.length} items</p>
    </div>
  );
}
```

**Real-world example:** E-commerce applications managing cart state, user sessions, product catalogs, and order history across multiple pages and components.

---

## Performance Optimization

### 14. How do you prevent unnecessary re-renders in React?

**Answer:** Use React.memo for components, useMemo for expensive calculations, useCallback for functions, and proper key usage in lists.

```jsx
// React.memo - prevents re-render if props haven't changed
const ExpensiveComponent = React.memo(({ data, onUpdate }) => {
  console.log("Rendering ExpensiveComponent");
  return <div>{data.name}</div>;
});

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [userData, setUserData] = useState({ name: "John" });

  // useCallback - memoizes the function
  const handleUpdate = useCallback((newName) => {
    setUserData({ name: newName });
  }, []);

  // useMemo - memoizes computed value
  const processedData = useMemo(() => {
    console.log("Processing data...");
    return { ...userData, displayName: userData.name.toUpperCase() };
  }, [userData]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* Won't re-render when count changes */}
      <ExpensiveComponent data={processedData} onUpdate={handleUpdate} />
    </div>
  );
}
```

**Real-world example:** In a data-heavy dashboard with charts and tables, memoizing expensive components prevents them from re-rendering when unrelated state changes.

---

### 15. What is code splitting and lazy loading in React?

**Answer:** Code splitting breaks your bundle into smaller chunks that are loaded on demand. React.lazy enables lazy loading of components.

```jsx
import React, { lazy, Suspense } from "react";

// Lazy load components
const Dashboard = lazy(() => import("./Dashboard"));
const Settings = lazy(() => import("./Settings"));
const Profile = lazy(() => import("./Profile"));

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div>
      <nav>
        <button onClick={() => setCurrentPage("dashboard")}>Dashboard</button>
        <button onClick={() => setCurrentPage("settings")}>Settings</button>
        <button onClick={() => setCurrentPage("profile")}>Profile</button>
      </nav>

      <Suspense fallback={<div>Loading...</div>}>
        {currentPage === "dashboard" && <Dashboard />}
        {currentPage === "settings" && <Settings />}
        {currentPage === "profile" && <Profile />}
      </Suspense>
    </div>
  );
}
```

**Real-world example:** In a large admin panel, lazy load different sections (users, reports, analytics) so the initial bundle is smaller and pages load faster.

---

### 16. Explain the reconciliation process in React.

**Answer:** Reconciliation is the process React uses to update the DOM. It compares the new Virtual DOM with the previous one using a diffing algorithm and updates only what changed.

**Key concepts:**

- Elements of different types produce different trees
- Keys help identify which items changed
- React optimizes by comparing siblings using keys

**Real-world example:** In a live chat application, when new messages arrive, React only adds new message elements to the DOM instead of re-rendering the entire message list.

---

## Advanced Patterns

### 17. What are Higher-Order Components (HOCs)?

**Answer:** HOCs are functions that take a component and return a new enhanced component. They're used for cross-cutting concerns like authentication, logging, or data fetching.

```jsx
// HOC for authentication
function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    return <Component {...props} user={user} />;
  };
}

// Usage
function Dashboard({ user }) {
  return <h1>Welcome, {user.name}</h1>;
}

export default withAuth(Dashboard);

// HOC for data fetching
function withData(Component, fetchFunction) {
  return function DataComponent(props) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      fetchFunction().then((result) => {
        setData(result);
        setLoading(false);
      });
    }, []);

    if (loading) return <div>Loading...</div>;
    return <Component {...props} data={data} />;
  };
}
```

**Real-world example:** Wrapping protected routes with authentication HOC to automatically redirect unauthenticated users to the login page.

---

### 18. What are Custom Hooks and why use them?

**Answer:** Custom Hooks are reusable functions that encapsulate stateful logic. They let you extract component logic into reusable functions.

```jsx
// Custom hook for form handling
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    callback(values);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, handleChange, handleSubmit, reset };
}

// Usage
function LoginForm() {
  const { values, handleChange, handleSubmit } = useForm({
    email: "",
    password: "",
  });

  const onSubmit = async (formData) => {
    await loginAPI(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input name="email" value={values.email} onChange={handleChange} />
      <input
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
      />
      <button type="submit">Login</button>
    </form>
  );
}

// Custom hook for API calls
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading, error };
}
```

**Real-world example:** Creating a useLocalStorage hook to sync state with localStorage, or useDebounce hook for search inputs.

---

### 19. What are Render Props?

**Answer:** Render props is a pattern where a component takes a function as a prop and calls it to render content, enabling component logic reuse.

```jsx
// Mouse tracker with render props
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return render(position);
}

// Usage
function App() {
  return (
    <div>
      <MouseTracker
        render={({ x, y }) => (
          <div>
            Mouse position: {x}, {y}
          </div>
        )}
      />

      <MouseTracker
        render={({ x, y }) => (
          <div style={{ position: "absolute", left: x, top: y }}>📍</div>
        )}
      />
    </div>
  );
}
```

**Real-world example:** Building a data provider that fetches data and lets consumers decide how to render it, useful for tables, lists, or cards.

---

### 20. What are Error Boundaries?

**Answer:** Error Boundaries are React components that catch JavaScript errors in their child component tree and display fallback UI instead of crashing.

```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to error reporting service
    console.error("Error caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong</h1>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <UserProfile />
      <Dashboard />
    </ErrorBoundary>
  );
}
```

**Real-world example:** Wrapping individual sections of a page so if one widget crashes, the rest of the page continues to work.

---

## Forms and Controlled Components

### 21. What is the difference between controlled and uncontrolled components?

**Answer:** Controlled components have their form data managed by React state. Uncontrolled components store their data in the DOM.

```jsx
// Controlled Component
function ControlledForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Uncontrolled Component
function UncontrolledForm() {
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      email: emailRef.current.value,
      password: passwordRef.current.value,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={emailRef} />
      <input type="password" ref={passwordRef} />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Real-world example:** Use controlled components for forms with validation, formatting, or conditional logic. Use uncontrolled for simple forms or when integrating with non-React libraries.

---

### 22. How do you handle form validation in React?

**Answer:** Form validation can be done manually with state, using validation libraries, or with schema validation.

```jsx
function RegistrationForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.email.includes("@")) {
      newErrors.email = "Invalid email address";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      // Submit form
      await registerUser(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>

      <div>
        <input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <span className="error">{errors.confirmPassword}</span>
        )}
      </div>

      <button type="submit">Register</button>
    </form>
  );
}
```

**Real-world example:** E-commerce checkout forms validating credit card numbers, addresses, and ensuring all required fields are filled before submission.

---

## Routing

### 23. Explain React Router and its key components.

**Answer:** React Router enables navigation and routing in React applications. Key components include BrowserRouter, Routes, Route, Link, and Navigate.

```jsx
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useParams,
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserProfile />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Nested routes
function Users() {
  return (
    <div>
      <h1>Users</h1>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path=":id" element={<UserDetail />} />
        <Route path=":id/edit" element={<EditUser />} />
      </Routes>
    </div>
  );
}

// Dynamic route with params
function UserProfile() {
  const { id } = useParams();
  const { data, loading } = useFetch(`/api/users/${id}`);

  if (loading) return <div>Loading...</div>;
  return <div>User: {data.name}</div>;
}

// Protected route
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}
```

**Real-world example:** Building a multi-page application with public pages (home, about), protected pages (dashboard, profile), and dynamic routes (blog posts, product details).

---

### 24. How do you implement programmatic navigation?

**Answer:** Use the useNavigate hook to navigate programmatically based on user actions or conditions.

```jsx
import { useNavigate, useLocation } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(credentials);

      // Redirect to the page user was trying to access
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Login failed");
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}

// Navigate after successful action
function CreatePost() {
  const navigate = useNavigate();

  const handleCreate = async (postData) => {
    const newPost = await createPost(postData);

    // Navigate to the new post
    navigate(`/posts/${newPost.id}`);
  };

  return <PostForm onSubmit={handleCreate} />;
}

// Navigate with state
function ProductList() {
  const navigate = useNavigate();

  const handleProductClick = (product) => {
    navigate(`/products/${product.id}`, {
      state: { fromList: true, category: product.category },
    });
  };

  return <div>...</div>;
}
```

**Real-world example:** Redirecting users after login, navigating to a newly created resource, or going back to a previous page after canceling an action.

---

## API Integration

### 25. How do you fetch data in React?

**Answer:** Use useEffect with async functions, fetch API, or libraries like Axios. Handle loading, error, and success states.

```jsx
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// With axios
import axios from "axios";

function ProductDetails({ productId }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const source = axios.CancelToken.source();

    async function fetchProduct() {
      try {
        const { data } = await axios.get(`/api/products/${productId}`, {
          cancelToken: source.token,
        });
        setProduct(data);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error(error);
        }
      }
    }

    fetchProduct();

    // Cleanup: cancel request on unmount
    return () => source.cancel();
  }, [productId]);

  return product ? <div>{product.name}</div> : <div>Loading...</div>;
}
```

**Real-world example:** Loading user profiles, fetching product catalogs, retrieving order history, or getting real-time stock prices.

---

### 26. How do you handle loading and error states in API calls?

**Answer:** Maintain separate state variables for data, loading status, and errors. Display appropriate UI for each state.

```jsx
function DataFetchingComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/data");
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner />
        <p>Loading data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <button onClick={fetchData}>Retry</button>
      </div>
    );
  }

  if (!data) {
    return <div>No data available</div>;
  }

  return (
    <div>
      <h1>Data loaded successfully</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
```

**Real-world example:** Displaying skeleton loaders while fetching product listings, showing error messages with retry buttons when API calls fail.

---

### 27. What is debouncing and how do you implement it in React?

**Answer:** Debouncing delays function execution until after a specified time has passed since the last call. Useful for search inputs and API calls.

```jsx
function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounce function
  useEffect(() => {
    if (!searchTerm) {
      setResults([]);
      return;
    }

    setLoading(true);

    // Set timeout to delay API call
    const timeoutId = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${searchTerm}`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setLoading(false);
      }
    }, 500); // Wait 500ms after user stops typing

    // Cleanup: clear timeout if searchTerm changes
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      {loading && <div>Searching...</div>}
      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Custom debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Usage
function SearchWithCustomHook() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // Perform search
      searchAPI(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  return <input onChange={(e) => setSearchTerm(e.target.value)} />;
}
```

**Real-world example:** Search boxes that wait for users to finish typing before making API calls, reducing unnecessary network requests and improving performance.

---

## TypeScript with React

### 28. How do you type Props and State in TypeScript?

**Answer:** Define interfaces or types for props and state to ensure type safety.

```tsx
// Props typing
interface UserCardProps {
  name: string;
  email: string;
  age: number;
  isActive?: boolean; // Optional prop
  onUpdate: (id: string) => void; // Function prop
}

function UserCard({
  name,
  email,
  age,
  isActive = true,
  onUpdate,
}: UserCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
      <p>Age: {age}</p>
      <button onClick={() => onUpdate("123")}>Update</button>
    </div>
  );
}

// State typing with useState
interface FormState {
  username: string;
  password: string;
  rememberMe: boolean;
}

function LoginForm() {
  const [formData, setFormData] = useState<FormState>({
    username: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return <form>...</form>;
}

// Event handlers typing
interface ButtonProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}

function Button({ onClick, children }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}

// Ref typing
function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleFocus}>Focus Input</button>
    </>
  );
}
```

**Real-world example:** Building a component library with strict type checking to prevent bugs and provide better IDE autocomplete for developers.

---

## Testing

### 29. How do you test React components?

**Answer:** Use Jest and React Testing Library to test component rendering, user interactions, and state changes.

```jsx
// Component to test
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Test file: Counter.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter Component", () => {
  test("renders initial count of 0", () => {
    render(<Counter />);
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  test("increments count when increment button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByText("Increment");

    fireEvent.click(incrementButton);
    expect(screen.getByText("Count: 1")).toBeInTheDocument();

    fireEvent.click(incrementButton);
    expect(screen.getByText("Count: 2")).toBeInTheDocument();
  });

  test("decrements count when decrement button is clicked", () => {
    render(<Counter />);
    const decrementButton = screen.getByText("Decrement");

    fireEvent.click(decrementButton);
    expect(screen.getByText("Count: -1")).toBeInTheDocument();
  });

  test("resets count to 0 when reset button is clicked", () => {
    render(<Counter />);

    fireEvent.click(screen.getByText("Increment"));
    fireEvent.click(screen.getByText("Increment"));
    expect(screen.getByText("Count: 2")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Reset"));
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });
});

// Testing async operations
test("fetches and displays user data", async () => {
  // Mock fetch
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () =>
        Promise.resolve({ name: "John Doe", email: "john@example.com" }),
    }),
  );

  render(<UserProfile userId="123" />);

  // Initially shows loading
  expect(screen.getByText("Loading...")).toBeInTheDocument();

  // Wait for data to load
  const userName = await screen.findByText("John Doe");
  expect(userName).toBeInTheDocument();
  expect(screen.getByText("john@example.com")).toBeInTheDocument();

  // Verify fetch was called correctly
  expect(fetch).toHaveBeenCalledWith("/api/users/123");
});
```

**Real-world example:** Testing a shopping cart to ensure items can be added, removed, quantities updated, and total price calculated correctly.

---

### 30. How do you test custom hooks?

**Answer:** Use @testing-library/react-hooks to test custom hooks in isolation.

```jsx
// Custom hook
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

// Test file
import { renderHook, act } from "@testing-library/react";
import useCounter from "./useCounter";

describe("useCounter", () => {
  test("initializes with default value of 0", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  test("initializes with provided value", () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  test("increments count", () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  test("decrements count", () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.decrement();
    });

    expect(result.current.count).toBe(4);
  });

  test("resets to initial value", () => {
    const { result } = renderHook(() => useCounter(10));

    act(() => {
      result.current.increment();
      result.current.increment();
    });

    expect(result.current.count).toBe(12);

    act(() => {
      result.current.reset();
    });

    expect(result.current.count).toBe(10);
  });
});
```

**Real-world example:** Testing a useAuth hook to ensure login, logout, and session management work correctly without rendering actual components.

---

## Additional Important Concepts

### 31. What is prop drilling and how do you avoid it?

**Answer:** Prop drilling is passing props through multiple levels of components that don't need them. Avoid it using Context API, state management libraries, or component composition.

```jsx
// Problem: Prop drilling
function App() {
  const [user, setUser] = useState({ name: "John" });
  return <Dashboard user={user} setUser={setUser} />;
}

function Dashboard({ user, setUser }) {
  return <Sidebar user={user} setUser={setUser} />;
}

function Sidebar({ user, setUser }) {
  return <UserProfile user={user} setUser={setUser} />;
}

function UserProfile({ user, setUser }) {
  return <div>{user.name}</div>;
}

// Solution 1: Context API
const UserContext = createContext();

function App() {
  const [user, setUser] = useState({ name: "John" });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Dashboard />
    </UserContext.Provider>
  );
}

function UserProfile() {
  const { user } = useContext(UserContext);
  return <div>{user.name}</div>;
}

// Solution 2: Component composition
function App() {
  const [user, setUser] = useState({ name: "John" });

  return (
    <Dashboard>
      <Sidebar>
        <UserProfile user={user} setUser={setUser} />
      </Sidebar>
    </Dashboard>
  );
}
```

**Real-world example:** In a large application, passing theme settings from the root App through 5+ component levels to a Button component deep in the tree.

---

### 32. What are Fragments and why use them?

**Answer:** Fragments let you group multiple children without adding extra nodes to the DOM.

```jsx
// Without Fragment - adds unnecessary div
function Table() {
  return (
    <table>
      <tbody>
        <div>
          <tr>
            <td>Row 1</td>
          </tr>
          <tr>
            <td>Row 2</td>
          </tr>
        </div>
      </tbody>
    </table>
  );
}

// With Fragment - no extra node
function Table() {
  return (
    <table>
      <tbody>
        <React.Fragment>
          <tr>
            <td>Row 1</td>
          </tr>
          <tr>
            <td>Row 2</td>
          </tr>
        </React.Fragment>
      </tbody>
    </table>
  );
}

// Short syntax
function Table() {
  return (
    <table>
      <tbody>
        <>
          <tr>
            <td>Row 1</td>
          </tr>
          <tr>
            <td>Row 2</td>
          </tr>
        </>
      </tbody>
    </table>
  );
}

// Fragment with key (for lists)
function TodoList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <React.Fragment key={item.id}>
          <li>{item.title}</li>
          <li>{item.description}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}
```

**Real-world example:** Returning multiple table rows from a component without breaking table structure or adding unnecessary wrapper divs.

---

### 33. What is StrictMode and why use it?

**Answer:** StrictMode is a development tool that highlights potential problems in an application. It doesn't render any UI and activates additional checks.

```jsx
import { StrictMode } from "react";

function App() {
  return (
    <StrictMode>
      <Header />
      <MainContent />
      <Footer />
    </StrictMode>
  );
}
```

**What it does:**

- Identifies components with unsafe lifecycles
- Warns about legacy string ref API usage
- Warns about deprecated findDOMNode usage
- Detects unexpected side effects
- Warns about legacy context API

**Real-world example:** During development, StrictMode helps catch bugs like side effects in render methods or using deprecated APIs before deploying to production.

---

### 34. How do you optimize performance with React.memo?

**Answer:** React.memo is a higher-order component that memoizes the result, preventing re-renders when props haven't changed.

```jsx
// Without memo - re-renders even when props don't change
function ExpensiveList({ items }) {
  console.log("ExpensiveList rendered");
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// With memo - only re-renders when items change
const ExpensiveList = React.memo(function ExpensiveList({ items }) {
  console.log("ExpensiveList rendered");
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
});

// Parent component
function ParentComponent() {
  const [count, setCount] = useState(0);
  const [items] = useState([
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
  ]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* Won't re-render when count changes */}
      <ExpensiveList items={items} />
    </div>
  );
}

// Custom comparison function
const UserCard = React.memo(
  function UserCard({ user }) {
    return <div>{user.name}</div>;
  },
  (prevProps, nextProps) => {
    // Return true if props are equal (skip re-render)
    return prevProps.user.id === nextProps.user.id;
  },
);
```

**Real-world example:** In a dashboard with multiple widgets, memoizing individual widgets prevents them from re-rendering when unrelated data updates.

---

### 35. What are portals in React?

**Answer:** Portals provide a way to render children into a DOM node that exists outside the parent component's DOM hierarchy.

```jsx
import { createPortal } from "react-dom";

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </div>,
    document.getElementById("modal-root"), // Renders here instead of parent
  );
}

// Usage
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app">
      <h1>My App</h1>
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h2>Modal Content</h2>
        <p>This is rendered in a portal</p>
      </Modal>
    </div>
  );
}

// In index.html
// <div id="root"></div>
// <div id="modal-root"></div>
```

**Real-world example:** Modals, tooltips, and dropdown menus that need to appear above all other content without being constrained by parent container overflow or z-index issues.

---

## Best Practices

### 36. What are some React best practices you follow?

**Answer:**

1. **Component Structure**
   - Keep components small and focused
   - Use functional components with hooks
   - Extract reusable logic into custom hooks

2. **State Management**
   - Lift state up when needed
   - Use local state for UI-specific data
   - Use Context or Redux for global state

3. **Performance**
   - Memoize expensive calculations with useMemo
   - Memoize callbacks with useCallback
   - Use React.memo for pure components
   - Implement code splitting with React.lazy

4. **Code Organization**
   - Follow consistent folder structure
   - Co-locate related files
   - Use meaningful component and variable names

5. **Error Handling**
   - Implement Error Boundaries
   - Handle async errors properly
   - Provide meaningful error messages

6. **Accessibility**
   - Use semantic HTML
   - Add ARIA labels where needed
   - Ensure keyboard navigation works

**Example structure:**

```
src/
├── components/
│   ├── common/          # Reusable components
│   ├── features/        # Feature-specific components
│   └── layout/          # Layout components
├── hooks/               # Custom hooks
├── context/             # Context providers
├── services/            # API services
├── utils/               # Utility functions
└── types/               # TypeScript types
```

---

### 37. How do you handle side effects in React?

**Answer:** Use the useEffect hook for side effects like data fetching, subscriptions, or manual DOM manipulation.

```jsx
function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Side effect: Subscribe to chat
    const subscription = subscribeToChat(roomId, (message) => {
      setMessages((prev) => [...prev, message]);
    });

    // Cleanup function
    return () => {
      subscription.unsubscribe();
    };
  }, [roomId]);

  return <MessageList messages={messages} />;
}

// Multiple effects for separation of concerns
function ProfilePage({ userId }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  // Effect 1: Fetch user data
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);

  // Effect 2: Fetch user posts
  useEffect(() => {
    fetchUserPosts(userId).then(setPosts);
  }, [userId]);

  // Effect 3: Update document title
  useEffect(() => {
    if (user) {
      document.title = `${user.name}'s Profile`;
    }
  }, [user]);

  return <div>...</div>;
}
```

**Real-world example:** Setting up WebSocket connections for real-time notifications, tracking page views with analytics, or syncing with localStorage.

---

---

## Conclusion

This guide covers the essential React interview questions for developers with 2 years of experience. Practice implementing these concepts in real projects to solidify your understanding. Good luck with your interviews!
