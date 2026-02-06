# React Intermediate - Questions and Answers

## Q1. What is useCallback hook and why do we use it?

**Answer:**
useCallback is a React hook that returns a memoized version of a callback function that only changes if one of its dependencies has changed. It helps optimize performance by preventing unnecessary re-creation of functions on every render. This is particularly useful when passing callbacks to child components that rely on reference equality to prevent unnecessary renders. useCallback caches the function definition between re-renders based on the dependency array.

**Example:**
When you pass a function as a prop to a child component wrapped in React.memo, without useCallback, the function is recreated on every render causing the child to re-render unnecessarily. With useCallback, the function reference remains the same if dependencies haven't changed, preventing unnecessary child re-renders. This is especially important in large lists where each item receives callback functions.

**Code Snippet:**

```javascript
import { useState, useCallback, memo } from "react";

// Child component wrapped in memo
const Button = memo(({ onClick, children }) => {
  console.log("Button rendered:", children);
  return <button onClick={onClick}>{children}</button>;
});

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Without useCallback - function recreated on every render
  const handleClickBad = () => {
    setCount(count + 1);
  };

  // With useCallback - function only recreated when count changes
  const handleClickGood = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // Empty deps because we use functional update

  const handleReset = useCallback(() => {
    setCount(0);
    setText("");
  }, []); // Dependencies included

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something"
      />
      <p>Count: {count}</p>
      <Button onClick={handleClickGood}>Increment</Button>
      <Button onClick={handleReset}>Reset</Button>
    </div>
  );
}
```

---

## Q2. What is useMemo hook and when should we use it?

**Answer:**
useMemo is a React hook that memoizes the result of a computation and only recalculates it when one of its dependencies changes. It helps optimize performance by avoiding expensive calculations on every render. useMemo returns a memoized value, while useCallback returns a memoized function. Use useMemo for expensive calculations, complex data transformations, or when creating objects/arrays that are passed as props.

**Example:**
When filtering or sorting large arrays, performing complex calculations, or creating derived data from state, these operations can be expensive if run on every render. useMemo ensures these calculations only happen when the relevant data changes. For instance, filtering a list of 10,000 products based on search criteria should only recalculate when the products list or search term changes, not on every render.

**Code Snippet:**

```javascript
import { useState, useMemo } from "react";

function ProductList() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 1200, category: "Electronics" },
    { id: 2, name: "Phone", price: 800, category: "Electronics" },
    { id: 3, name: "Shirt", price: 30, category: "Clothing" },
    // ... imagine 10,000 products
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  // Expensive calculation - only runs when dependencies change
  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, category]);

  // Expensive calculation for statistics
  const statistics = useMemo(() => {
    console.log("Calculating statistics...");
    return {
      total: filteredProducts.length,
      avgPrice:
        filteredProducts.reduce((sum, p) => sum + p.price, 0) /
          filteredProducts.length || 0,
      maxPrice: Math.max(...filteredProducts.map((p) => p.price), 0),
    };
  }, [filteredProducts]);

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search products"
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
      </select>

      <div>
        <p>Total: {statistics.total}</p>
        <p>Average Price: ${statistics.avgPrice.toFixed(2)}</p>
        <p>Max Price: ${statistics.maxPrice}</p>
      </div>

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Q3. What is the useReducer hook and when should we use it?

**Answer:**
useReducer is a React hook for managing complex state logic that involves multiple sub-values or when the next state depends on the previous one. It follows the Redux pattern with a reducer function that takes the current state and an action, then returns the new state. useReducer is preferable to useState when you have complex state logic, multiple state updates that happen together, or when the next state depends on the previous state in non-trivial ways.

**Example:**
Managing a shopping cart with actions like adding items, removing items, updating quantities, and applying discounts is complex with useState. useReducer provides a cleaner approach by centralizing all state update logic in one reducer function. Each action type has clear, predictable state transitions, making the code more maintainable and easier to test.

**Code Snippet:**

```javascript
import { useReducer } from "react";

// Define action types
const ACTIONS = {
  ADD_ITEM: "add_item",
  REMOVE_ITEM: "remove_item",
  UPDATE_QUANTITY: "update_quantity",
  CLEAR_CART: "clear_cart",
  APPLY_DISCOUNT: "apply_discount",
};

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_ITEM:
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };

    case ACTIONS.REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case ACTIONS.UPDATE_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item,
        ),
      };

    case ACTIONS.CLEAR_CART:
      return { ...state, items: [] };

    case ACTIONS.APPLY_DISCOUNT:
      return { ...state, discount: action.payload };

    default:
      return state;
  }
}

function ShoppingCart() {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    discount: 0,
  });

  const addItem = (item) => {
    dispatch({ type: ACTIONS.ADD_ITEM, payload: item });
  };

  const removeItem = (id) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: id });
  };

  const updateQuantity = (id, quantity) => {
    dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  };

  const applyDiscount = (discount) => {
    dispatch({ type: ACTIONS.APPLY_DISCOUNT, payload: discount });
  };

  const total = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const finalTotal = total - total * state.discount;

  return (
    <div>
      <h2>Shopping Cart</h2>
      {state.items.map((item) => (
        <div key={item.id}>
          <span>{item.name}</span>
          <span>${item.price}</span>
          <input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
          />
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <p>Subtotal: ${total.toFixed(2)}</p>
      <p>Discount: {state.discount * 100}%</p>
      <p>Total: ${finalTotal.toFixed(2)}</p>
      <button onClick={clearCart}>Clear Cart</button>
      <button onClick={() => applyDiscount(0.1)}>Apply 10% Discount</button>
    </div>
  );
}
```

---

## Q4. What is Custom Hooks and how to create them?

**Answer:**
Custom Hooks are JavaScript functions that start with "use" and can call other hooks. They allow you to extract and reuse stateful logic across multiple components without changing component hierarchy. Custom hooks help keep components clean and focused while sharing common functionality. They follow the same rules as built-in hooks and can use useState, useEffect, and other hooks internally.

**Example:**
When multiple components need to fetch data from an API, track loading states, and handle errors, you can create a custom useApi hook. Instead of duplicating this logic in every component, the custom hook encapsulates all the fetching logic, loading state management, and error handling. Components can then simply call useApi with different endpoints.

**Code Snippet:**

```javascript
import { useState, useEffect } from "react";

// Custom hook for API calls
function useApi(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch");
        const result = await response.json();
        if (!cancelled) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, loading, error };
}

// Custom hook for local storage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setStoredValue = (newValue) => {
    try {
      setValue(newValue);
      window.localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.error(error);
    }
  };

  return [value, setStoredValue];
}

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

// Using custom hooks in components
function UserProfile() {
  const { data: user, loading, error } = useApi("https://api.example.com/user");
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const { values, handleChange, handleSubmit, reset } = useForm({
    username: "",
    email: "",
  });

  const onSubmit = (formData) => {
    console.log("Form submitted:", formData);
    reset();
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>{user?.name}</h1>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme: {theme}
      </button>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          name="username"
          value={values.username}
          onChange={handleChange}
        />
        <input name="email" value={values.email} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
```

---

## Q5. What is React.lazy and Suspense for code splitting?

**Answer:**
React.lazy is a function that enables code splitting by dynamically importing components only when they're needed. It returns a Promise that resolves to a module with a default export containing a React component. Suspense is a component that lets you specify a loading fallback while waiting for lazy-loaded components to load. Together, they reduce initial bundle size and improve application load time by splitting code into smaller chunks.

**Example:**
In a large application with multiple routes, loading all components upfront increases initial load time significantly. Using React.lazy, you can load route components only when users navigate to them. For instance, the admin dashboard, user settings, and reports pages can be separate bundles loaded on demand, while the home page loads immediately.

**Code Snippet:**

```javascript
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Lazy load components
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Settings = lazy(() => import("./pages/Settings"));
const Reports = lazy(() => import("./pages/Reports"));

// Loading component
function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

// Error boundary for lazy loading failures
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Lazy loading error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div>Failed to load component. Please refresh.</div>;
    }
    return this.props.children;
  }
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/reports">Reports</Link>
      </nav>

      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

// Conditional lazy loading
function ConditionalLazy() {
  const [showHeavyComponent, setShowHeavyComponent] = useState(false);

  const HeavyComponent = lazy(() => import("./components/HeavyComponent"));

  return (
    <div>
      <button onClick={() => setShowHeavyComponent(true)}>
        Load Heavy Component
      </button>

      {showHeavyComponent && (
        <Suspense fallback={<LoadingSpinner />}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}
```

---

## Q6. What is Error Boundaries in React?

**Answer:**
Error Boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI instead of crashing the entire application. They work like JavaScript catch blocks but for components. Error boundaries catch errors during rendering, in lifecycle methods, and in constructors of the whole tree below them. They must be class components as there's no hook equivalent yet.

**Example:**
When a component deep in your application throws an error due to invalid data or a bug, without error boundaries, the entire app crashes and shows a blank screen. With error boundaries, you can isolate the error to a specific section, show a friendly error message, and keep the rest of the application functioning normally.

**Code Snippet:**

```javascript
import React from "react";

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to error reporting service
    console.error("Error caught by boundary:", error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });

    // You can also log to an error reporting service
    // logErrorToService(error, errorInfo);
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h2>Something went wrong</h2>
          <details>
            <summary>Error details</summary>
            <pre>{this.state.error?.toString()}</pre>
            <pre>{this.state.errorInfo?.componentStack}</pre>
          </details>
          <button onClick={this.resetError}>Try Again</button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Component that might throw errors
function BuggyComponent({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error("I crashed!");
  }
  return <h1>Everything is fine</h1>;
}

// Usage in application
function App() {
  const [throwError, setThrowError] = useState(false);

  return (
    <div>
      <h1>My Application</h1>

      {/* Wrap specific sections with error boundaries */}
      <ErrorBoundary>
        <BuggyComponent shouldThrow={throwError} />
      </ErrorBoundary>

      <ErrorBoundary>
        <UserProfile />
      </ErrorBoundary>

      <ErrorBoundary>
        <DataTable />
      </ErrorBoundary>

      <button onClick={() => setThrowError(true)}>Trigger Error</button>
    </div>
  );
}

// Multiple error boundaries for different sections
function Dashboard() {
  return (
    <div>
      <ErrorBoundary fallback={<div>Charts failed to load</div>}>
        <Charts />
      </ErrorBoundary>

      <ErrorBoundary fallback={<div>Analytics failed to load</div>}>
        <Analytics />
      </ErrorBoundary>

      <ErrorBoundary fallback={<div>Reports failed to load</div>}>
        <Reports />
      </ErrorBoundary>
    </div>
  );
}
```

---

## Q7. What is Portals in React?

**Answer:**
Portals provide a way to render children into a DOM node that exists outside the parent component's DOM hierarchy. They allow you to break out of the normal DOM tree structure while maintaining React's component hierarchy for context, event bubbling, and state management. Portals are created using ReactDOM.createPortal and are commonly used for modals, tooltips, and overlays that need to render at the document root level.

**Example:**
When creating a modal dialog, rendering it inside a deeply nested component can cause CSS z-index and overflow issues. Using a portal, you can render the modal at the document body level while keeping the modal's logic and state within the parent component. The modal appears correctly above all content but still receives props and callbacks from its parent.

**Code Snippet:**

```javascript
import { useState } from "react";
import { createPortal } from "react-dom";

// Modal component using portal
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body, // Renders at body level, not within parent DOM
  );
}

// Tooltip component using portal
function Tooltip({ children, text, position }) {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e) => {
    const rect = e.target.getBoundingClientRect();
    setCoords({
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
    setIsVisible(true);
  };

  return (
    <>
      <span
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </span>

      {isVisible &&
        createPortal(
          <div
            className="tooltip"
            style={{
              position: "fixed",
              left: coords.x,
              top: coords.y - 30,
              transform: "translateX(-50%)",
            }}
          >
            {text}
          </div>,
          document.body,
        )}
    </>
  );
}

// Notification system using portal
function NotificationManager() {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message }]);

    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  return createPortal(
    <div className="notification-container">
      {notifications.map((notif) => (
        <div key={notif.id} className="notification">
          {notif.message}
        </div>
      ))}
    </div>,
    document.body,
  );
}

// Usage in application
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app">
      <header>
        <h1>My Application</h1>
      </header>

      <main>
        <button onClick={() => setIsModalOpen(true)}>Open Modal</button>

        <Tooltip text="This is a helpful tooltip">Hover over me</Tooltip>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h2>Modal Title</h2>
          <p>This modal is rendered using a portal!</p>
          <button onClick={() => setIsModalOpen(false)}>Close</button>
        </Modal>
      </main>

      <NotificationManager />
    </div>
  );
}
```

---

## Q8. What is Refs forwarding in React?

**Answer:**
Ref forwarding is a technique for automatically passing a ref through a component to one of its children. It allows parent components to get a reference to a DOM element or component instance that's rendered by a child component. Ref forwarding uses React.forwardRef, which accepts a render function that receives props and ref as arguments. This is useful for reusable component libraries and when you need to imperatively access child DOM nodes.

**Example:**
When creating a reusable Input component library, parent components might need direct access to the underlying input element to focus it, measure it, or integrate with third-party libraries. Without ref forwarding, the ref would attach to the wrapper component instead of the actual input element. Ref forwarding passes the ref through to the correct DOM element.

**Code Snippet:**

```javascript
import { forwardRef, useRef, useImperativeHandle } from "react";

// Basic ref forwarding
const CustomInput = forwardRef((props, ref) => {
  return (
    <div className="input-wrapper">
      <label>{props.label}</label>
      <input ref={ref} {...props} />
    </div>
  );
});

// Ref forwarding with useImperativeHandle
const AdvancedInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  // Customize the ref value that's exposed to parent
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      inputRef.current.value = "";
    },
    getValue: () => {
      return inputRef.current.value;
    },
    select: () => {
      inputRef.current.select();
    },
  }));

  return (
    <div className="input-wrapper">
      <label>{props.label}</label>
      <input ref={inputRef} {...props} />
    </div>
  );
});

// Video player with forwarded ref
const VideoPlayer = forwardRef(({ src, ...props }, ref) => {
  const videoRef = useRef();

  useImperativeHandle(ref, () => ({
    play: () => videoRef.current.play(),
    pause: () => videoRef.current.pause(),
    getCurrentTime: () => videoRef.current.currentTime,
    setCurrentTime: (time) => {
      videoRef.current.currentTime = time;
    },
  }));

  return <video ref={videoRef} src={src} {...props} />;
});

// Parent component using forwarded refs
function ParentComponent() {
  const inputRef = useRef();
  const advancedInputRef = useRef();
  const videoRef = useRef();

  const handleFocusInput = () => {
    inputRef.current.focus();
  };

  const handleClearInput = () => {
    advancedInputRef.current.clear();
  };

  const handleGetValue = () => {
    const value = advancedInputRef.current.getValue();
    console.log("Input value:", value);
  };

  const handlePlayVideo = () => {
    videoRef.current.play();
  };

  const handlePauseVideo = () => {
    videoRef.current.pause();
  };

  return (
    <div>
      <CustomInput ref={inputRef} label="Name" placeholder="Enter name" />
      <button onClick={handleFocusInput}>Focus Input</button>

      <AdvancedInput
        ref={advancedInputRef}
        label="Email"
        placeholder="Enter email"
      />
      <button onClick={handleClearInput}>Clear</button>
      <button onClick={handleGetValue}>Get Value</button>

      <VideoPlayer ref={videoRef} src="video.mp4" />
      <button onClick={handlePlayVideo}>Play</button>
      <button onClick={handlePauseVideo}>Pause</button>
    </div>
  );
}
```

---

## Q9. What is the useLayoutEffect hook?

**Answer:**
useLayoutEffect is a React hook that fires synchronously after all DOM mutations but before the browser paints. It has the same signature as useEffect but runs before the browser updates the screen, allowing you to read layout from the DOM and synchronously re-render. Use useLayoutEffect when you need to measure DOM elements, apply styles based on measurements, or prevent visual flickering by making changes before the browser paints.

**Example:**
When creating a tooltip that needs to position itself based on a button's location, using useEffect causes the tooltip to briefly appear in the wrong position before correcting itself. useLayoutEffect reads the button's position and sets the tooltip position before the browser paints, eliminating the visual flicker. Similarly, when animating an element's height based on its content, useLayoutEffect ensures smooth animations.

**Code Snippet:**

```javascript
import { useLayoutEffect, useEffect, useRef, useState } from "react";

// Measuring element dimensions
function MeasuredComponent() {
  const elementRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    // Runs before paint - prevents flicker
    const element = elementRef.current;
    const { width, height } = element.getBoundingClientRect();
    setDimensions({ width, height });
  }, []);

  return (
    <div>
      <div
        ref={elementRef}
        style={{ padding: "20px", background: "lightblue" }}
      >
        This element is being measured
      </div>
      <p>
        Width: {dimensions.width}px, Height: {dimensions.height}px
      </p>
    </div>
  );
}

// Tooltip positioning
function TooltipButton() {
  const buttonRef = useRef();
  const tooltipRef = useRef();
  const [showTooltip, setShowTooltip] = useState(false);

  useLayoutEffect(() => {
    if (showTooltip && buttonRef.current && tooltipRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const tooltip = tooltipRef.current;

      // Position tooltip above button
      tooltip.style.position = "fixed";
      tooltip.style.left = `${buttonRect.left + buttonRect.width / 2}px`;
      tooltip.style.top = `${buttonRect.top - 40}px`;
      tooltip.style.transform = "translateX(-50%)";
    }
  }, [showTooltip]);

  return (
    <div>
      <button
        ref={buttonRef}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        Hover me
      </button>
      {showTooltip && (
        <div ref={tooltipRef} className="tooltip">
          Tooltip content
        </div>
      )}
    </div>
  );
}

// Preventing scroll jump when loading content
function ScrollPreservation() {
  const contentRef = useRef();
  const [items, setItems] = useState([]);

  useLayoutEffect(() => {
    // Preserve scroll position when adding items
    const scrollTop = window.scrollY;
    const prevHeight = contentRef.current.scrollHeight;

    // After new content is added, adjust scroll
    return () => {
      const newHeight = contentRef.current.scrollHeight;
      const heightDiff = newHeight - prevHeight;
      window.scrollTo(0, scrollTop + heightDiff);
    };
  }, [items]);

  const loadMoreItems = () => {
    setItems((prev) => [...Array(10).keys(), ...prev]);
  };

  return (
    <div ref={contentRef}>
      <button onClick={loadMoreItems}>Load More (at top)</button>
      {items.map((item, index) => (
        <div key={index} style={{ height: "100px", border: "1px solid" }}>
          Item {item}
        </div>
      ))}
    </div>
  );
}

// Comparison: useEffect vs useLayoutEffect
function FlickerComparison() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Toggle</button>

      {show && (
        <>
          <div>
            <h3>With useEffect (may flicker)</h3>
            <WithUseEffect />
          </div>

          <div>
            <h3>With useLayoutEffect (no flicker)</h3>
            <WithUseLayoutEffect />
          </div>
        </>
      )}
    </div>
  );
}

function WithUseEffect() {
  const ref = useRef();

  useEffect(() => {
    ref.current.style.backgroundColor = "blue";
  }, []);

  return (
    <div ref={ref} style={{ height: "100px", backgroundColor: "red" }}>
      Might see red briefly
    </div>
  );
}

function WithUseLayoutEffect() {
  const ref = useRef();

  useLayoutEffect(() => {
    ref.current.style.backgroundColor = "blue";
  }, []);

  return (
    <div ref={ref} style={{ height: "100px", backgroundColor: "red" }}>
      Only see blue
    </div>
  );
}
```

---

## Q10. What is the useImperativeHandle hook?

**Answer:**
useImperativeHandle is a React hook that customizes the instance value exposed to parent components when using ref forwarding. It works with forwardRef and allows child components to control which properties and methods are accessible via ref. This hook enables you to define a custom API for component interaction instead of exposing the entire DOM element or component instance.

**Example:**
When building a custom modal component, you might want to expose only specific methods like open, close, and reset to parent components, rather than giving access to all internal state and DOM elements. useImperativeHandle lets you create a clean, controlled interface for parent-child communication while maintaining encapsulation and preventing misuse of internal implementation details.

**Code Snippet:**

```javascript
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

// Modal with controlled API
const Modal = forwardRef((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState("");

  // Expose only specific methods to parent
  useImperativeHandle(ref, () => ({
    open: (newContent) => {
      setContent(newContent || props.children);
      setIsOpen(true);
    },
    close: () => {
      setIsOpen(false);
    },
    toggle: () => {
      setIsOpen((prev) => !prev);
    },
    isOpen: () => isOpen,
  }));

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {content}
        <button onClick={() => setIsOpen(false)}>Close</button>
      </div>
    </div>
  );
});

// Form with validation API
const CustomForm = forwardRef((props, ref) => {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  useImperativeHandle(ref, () => ({
    submit: () => {
      if (validate()) {
        props.onSubmit?.(values);
        return true;
      }
      return false;
    },
    reset: () => {
      setValues({});
      setErrors({});
    },
    setFieldValue: (name, value) => {
      setValues((prev) => ({ ...prev, [name]: value }));
    },
    getValues: () => values,
    getErrors: () => errors,
    validate: () => validate(),
  }));

  const validate = () => {
    const newErrors = {};
    if (!values.email) newErrors.email = "Email required";
    if (!values.password) newErrors.password = "Password required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form>
      <input
        name="email"
        value={values.email || ""}
        onChange={handleChange}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email}</span>}

      <input
        name="password"
        type="password"
        value={values.password || ""}
        onChange={handleChange}
        placeholder="Password"
      />
      {errors.password && <span>{errors.password}</span>}
    </form>
  );
});

// Audio player with playback controls
const AudioPlayer = forwardRef(({ src }, ref) => {
  const audioRef = useRef();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useImperativeHandle(ref, () => ({
    play: async () => {
      await audioRef.current.play();
      setIsPlaying(true);
    },
    pause: () => {
      audioRef.current.pause();
      setIsPlaying(false);
    },
    stop: () => {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    },
    seek: (time) => {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    },
    setVolume: (volume) => {
      audioRef.current.volume = Math.max(0, Math.min(1, volume));
    },
    getCurrentTime: () => currentTime,
    getDuration: () => duration,
    isPlaying: () => isPlaying,
  }));

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  return (
    <audio
      ref={audioRef}
      src={src}
      onTimeUpdate={handleTimeUpdate}
      onLoadedMetadata={handleLoadedMetadata}
      onEnded={() => setIsPlaying(false)}
    />
  );
});

// Using components with imperative handles
function App() {
  const modalRef = useRef();
  const formRef = useRef();
  const audioRef = useRef();

  const handleOpenModal = () => {
    modalRef.current.open("Custom modal content!");
  };

  const handleSubmitForm = () => {
    if (formRef.current.submit()) {
      console.log("Form valid and submitted");
    } else {
      console.log("Form has errors");
    }
  };

  const handlePlayAudio = async () => {
    await audioRef.current.play();
  };

  const handleSeek = () => {
    audioRef.current.seek(30); // Seek to 30 seconds
  };

  return (
    <div>
      <button onClick={handleOpenModal}>Open Modal</button>
      <Modal ref={modalRef}>Default content</Modal>

      <CustomForm
        ref={formRef}
        onSubmit={(values) => console.log("Submitted:", values)}
      />
      <button onClick={handleSubmitForm}>Submit Form</button>
      <button onClick={() => formRef.current.reset()}>Reset Form</button>

      <AudioPlayer ref={audioRef} src="audio.mp3" />
      <button onClick={handlePlayAudio}>Play</button>
      <button onClick={() => audioRef.current.pause()}>Pause</button>
      <button onClick={handleSeek}>Seek to 30s</button>
    </div>
  );
}
```

---

## Q11. What is React Context API for global state management?

**Answer:**
The Context API provides a way to share values between components without explicitly passing props through every level of the tree. It creates a global state accessible to any component within the Provider's scope. Context consists of React.createContext to create context, Provider to supply values, and useContext hook to consume values. It's ideal for truly global data like themes, authentication, language preferences, or user settings that many components need.

**Example:**
In an e-commerce application, user authentication status, shopping cart, and theme preferences need to be accessed by multiple components at different nesting levels. Instead of prop drilling through Header, Sidebar, ProductList, and each Product component, Context API makes this data available to any component that needs it, simplifying the component structure and reducing boilerplate.

**Code Snippet:**

```javascript
import { createContext, useContext, useState, useEffect } from "react";

// Auth Context
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call
    const userData = { id: 1, email, name: "John Doe" };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook for using auth context
function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

// Theme Context
const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = {
    theme,
    toggleTheme,
    colors: {
      background: theme === "light" ? "#ffffff" : "#1a1a1a",
      text: theme === "light" ? "#000000" : "#ffffff",
      primary: theme === "light" ? "#007bff" : "#0056b3",
    },
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

// Shopping Cart Context
const CartContext = createContext();

function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    total,
    itemCount: items.length,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}

// Components using contexts
function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { itemCount } = useCart();

  return (
    <header>
      <h1>My Store</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
      {isAuthenticated ? (
        <>
          <span>Welcome, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button>Login</button>
      )}
      <span>Cart ({itemCount})</span>
    </header>
  );
}

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { colors } = useTheme();

  return (
    <div style={{ backgroundColor: colors.background, color: colors.text }}>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => addItem(product)}>Add to Cart</button>
    </div>
  );
}

// App with multiple providers
function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <Header />
          <ProductCard product={{ id: 1, name: "Laptop", price: 999 }} />
          <ProductCard product={{ id: 2, name: "Phone", price: 699 }} />
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
```

---

## Q12. What is Performance Optimization with useMemo, useCallback, and React.memo?

**Answer:**
Performance optimization in React involves preventing unnecessary re-renders and expensive calculations. React.memo memoizes components to prevent re-renders when props haven't changed. useMemo memoizes computed values to avoid recalculating on every render. useCallback memoizes functions to maintain reference equality. Together, these tools help optimize large applications, complex calculations, and components that render frequently with the same data.

**Example:**
In a data-heavy dashboard with charts, tables, and filters, every state update triggers re-renders of all components. Without optimization, filtering 10,000 rows recalculates on every keystroke, chart components re-render unnecessarily, and callback functions are recreated causing child re-renders. Proper use of memo, useMemo, and useCallback ensures only affected components update and expensive operations run only when necessary.

**Code Snippet:**

```javascript
import { useState, useMemo, useCallback, memo } from "react";

// Expensive calculation example
function DataDashboard() {
  const [data, setData] = useState([
    /* large dataset */
  ]);
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [count, setCount] = useState(0); // Unrelated state

  // Without useMemo - recalculates on every render (even when count changes)
  const filteredDataBad = data.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase()),
  );

  // With useMemo - only recalculates when dependencies change
  const filteredData = useMemo(() => {
    console.log("Filtering data...");
    return data.filter((item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()),
    );
  }, [data, filter]);

  // Expensive sort operation
  const sortedData = useMemo(() => {
    console.log("Sorting data...");
    return [...filteredData].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return a.price - b.price;
      return 0;
    });
  }, [filteredData, sortBy]);

  // Calculate statistics
  const statistics = useMemo(() => {
    console.log("Calculating statistics...");
    return {
      total: sortedData.length,
      avgPrice:
        sortedData.reduce((sum, item) => sum + item.price, 0) /
          sortedData.length || 0,
      maxPrice: Math.max(...sortedData.map((item) => item.price), 0),
      minPrice: Math.min(...sortedData.map((item) => item.price), 0),
    };
  }, [sortedData]);

  // Without useCallback - function recreated on every render
  const handleItemClickBad = (id) => {
    console.log("Item clicked:", id);
  };

  // With useCallback - function reference stays the same
  const handleItemClick = useCallback((id) => {
    console.log("Item clicked:", id);
    // Can safely use in dependencies of other hooks
  }, []); // No dependencies needed for this simple case

  const handleSort = useCallback((newSortBy) => {
    setSortBy(newSortBy);
  }, []); // No dependencies needed

  return (
    <div>
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter by name"
      />

      <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
        <option value="name">Sort by Name</option>
        <option value="price">Sort by Price</option>
      </select>

      <button onClick={() => setCount(count + 1)}>
        Unrelated Counter: {count}
      </button>

      <Statistics stats={statistics} />

      <DataList items={sortedData} onItemClick={handleItemClick} />
    </div>
  );
}

// Memoized child component - only re-renders when props change
const Statistics = memo(function Statistics({ stats }) {
  console.log("Statistics rendered");
  return (
    <div>
      <p>Total Items: {stats.total}</p>
      <p>Average Price: ${stats.avgPrice.toFixed(2)}</p>
      <p>
        Price Range: ${stats.minPrice} - ${stats.maxPrice}
      </p>
    </div>
  );
});

// Memoized list component
const DataList = memo(function DataList({ items, onItemClick }) {
  console.log("DataList rendered");
  return (
    <ul>
      {items.map((item) => (
        <DataItem key={item.id} item={item} onClick={onItemClick} />
      ))}
    </ul>
  );
});

// Memoized list item with custom comparison
const DataItem = memo(
  function DataItem({ item, onClick }) {
    console.log("DataItem rendered:", item.name);
    return (
      <li onClick={() => onClick(item.id)}>
        {item.name} - ${item.price}
      </li>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison - only re-render if item or onClick changed
    return (
      prevProps.item.id === nextProps.item.id &&
      prevProps.item.name === nextProps.item.name &&
      prevProps.item.price === nextProps.item.price &&
      prevProps.onClick === nextProps.onClick
    );
  },
);

// Complex example with all three optimization techniques
function OptimizedApp() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Memoized filtered users
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [users, searchTerm]);

  // Memoized selected user
  const selectedUser = useMemo(() => {
    return users.find((user) => user.id === selectedUserId);
  }, [users, selectedUserId]);

  // Memoized callback
  const handleSelectUser = useCallback((userId) => {
    setSelectedUserId(userId);
  }, []);

  // Memoized callback with dependencies
  const handleDeleteUser = useCallback(
    (userId) => {
      setUsers((prevUsers) => prevUsers.filter((u) => u.id !== userId));
      if (selectedUserId === userId) {
        setSelectedUserId(null);
      }
    },
    [selectedUserId],
  );

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search users"
      />

      <UserList
        users={filteredUsers}
        onSelectUser={handleSelectUser}
        onDeleteUser={handleDeleteUser}
      />

      {selectedUser && <UserDetails user={selectedUser} />}
    </div>
  );
}

const UserList = memo(function UserList({ users, onSelectUser, onDeleteUser }) {
  return (
    <ul>
      {users.map((user) => (
        <UserListItem
          key={user.id}
          user={user}
          onSelect={onSelectUser}
          onDelete={onDeleteUser}
        />
      ))}
    </ul>
  );
});

const UserListItem = memo(function UserListItem({ user, onSelect, onDelete }) {
  return (
    <li>
      <span onClick={() => onSelect(user.id)}>{user.name}</span>
      <button onClick={() => onDelete(user.id)}>Delete</button>
    </li>
  );
});

const UserDetails = memo(function UserDetails({ user }) {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
});
```

---

## Q13. What is Dynamic Imports and Code Splitting strategies?

**Answer:**
Dynamic imports allow you to load JavaScript modules on demand rather than at initial page load, reducing bundle size and improving load times. Code splitting divides your application into smaller chunks that can be loaded when needed. This is achieved through React.lazy for component-level splitting, dynamic import() syntax for module splitting, and route-based splitting for loading pages on navigation. It's essential for large applications with many routes or heavy features.

**Example:**
An admin dashboard application has multiple heavy sections like Reports, Analytics, User Management, and Settings. Without code splitting, all code loads upfront even if users only access the Dashboard. With dynamic imports, the Reports module loads only when users click Reports, Analytics loads on demand, and so on. This reduces initial bundle from 2MB to 300KB, significantly improving first load time.

**Code Snippet:**

```javascript
import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Route-based code splitting
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Reports = lazy(() => import("./pages/Reports"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Settings = lazy(() => import("./pages/Settings"));

// Component-level code splitting with loading delay
const HeavyChart = lazy(() => {
  return Promise.all([
    import("./components/HeavyChart"),
    new Promise((resolve) => setTimeout(resolve, 1000)), // Minimum loading time
  ]).then(([moduleExports]) => moduleExports);
});

// Loading component with different states
function LoadingFallback({ message = "Loading..." }) {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
}

// Error boundary for lazy loading
class LazyLoadErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Lazy loading failed:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Failed to load content</h2>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// App with route-based splitting
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/settings">Settings</Link>
      </nav>

      <LazyLoadErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>
      </LazyLoadErrorBoundary>
    </BrowserRouter>
  );
}

// Conditional component loading
function DashboardPage() {
  const [showChart, setShowChart] = useState(false);
  const [showTable, setShowTable] = useState(false);

  // Dynamically import components only when needed
  const HeavyTable = lazy(() => import("./components/HeavyTable"));

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={() => setShowChart(true)}>Load Chart</button>
      <button onClick={() => setShowTable(true)}>Load Table</button>

      {showChart && (
        <Suspense fallback={<LoadingFallback message="Loading chart..." />}>
          <HeavyChart />
        </Suspense>
      )}

      {showTable && (
        <Suspense fallback={<LoadingFallback message="Loading table..." />}>
          <HeavyTable />
        </Suspense>
      )}
    </div>
  );
}

// Dynamic library imports
function AdvancedFeature() {
  const [editor, setEditor] = useState(null);

  const loadEditor = async () => {
    // Import heavy library only when needed
    const { default: CodeMirror } = await import("codemirror");
    await import("codemirror/mode/javascript/javascript");
    await import("codemirror/lib/codemirror.css");

    const editorInstance = CodeMirror(document.getElementById("editor"), {
      mode: "javascript",
      lineNumbers: true,
    });

    setEditor(editorInstance);
  };

  return (
    <div>
      {!editor && <button onClick={loadEditor}>Load Code Editor</button>}
      <div id="editor"></div>
    </div>
  );
}

// Preloading for better UX
function NavigationWithPreload() {
  const [Dashboard, setDashboard] = useState(null);

  const handleMouseEnter = () => {
    // Preload on hover for faster subsequent navigation
    import("./pages/Dashboard").then((module) => {
      setDashboard(() => module.default);
    });
  };

  return (
    <nav>
      <Link to="/dashboard" onMouseEnter={handleMouseEnter}>
        Dashboard
      </Link>
    </nav>
  );
}

// Retry mechanism for failed chunk loads
function RetryableLazy(componentImport, retries = 3, interval = 1000) {
  return lazy(() => {
    return new Promise((resolve, reject) => {
      const attemptLoad = (remainingRetries) => {
        componentImport()
          .then(resolve)
          .catch((error) => {
            if (remainingRetries === 0) {
              reject(error);
            } else {
              setTimeout(() => {
                console.log(`Retrying... ${remainingRetries} attempts left`);
                attemptLoad(remainingRetries - 1);
              }, interval);
            }
          });
      };

      attemptLoad(retries);
    });
  });
}

const ReportsWithRetry = RetryableLazy(() => import("./pages/Reports"));

// Named exports with dynamic imports
async function loadUtils() {
  const { formatDate, formatCurrency, validateEmail } =
    await import("./utils/helpers");

  return {
    formatDate,
    formatCurrency,
    validateEmail,
  };
}

function UtilsExample() {
  const [utils, setUtils] = useState(null);

  useEffect(() => {
    loadUtils().then(setUtils);
  }, []);

  if (!utils) return <div>Loading utilities...</div>;

  return (
    <div>
      <p>{utils.formatDate(new Date())}</p>
      <p>{utils.formatCurrency(1234.56)}</p>
    </div>
  );
}
```

---

## Q14. What is Debouncing and Throttling in React?

**Answer:**
Debouncing delays function execution until after a specified time has passed since the last invocation, useful for expensive operations triggered frequently like search inputs. Throttling ensures a function executes at most once in a specified time period, useful for scroll or resize events. Both techniques optimize performance by reducing the number of times expensive operations run, preventing excessive API calls, rendering, or calculations.

**Example:**
In a search bar with autocomplete, without debouncing, every keystroke triggers an API call. For "smartphone", that's 10 API calls. Debouncing waits until the user stops typing for 500ms before making one call. For infinite scroll, without throttling, the scroll event fires hundreds of times per second. Throttling ensures the check for loading more items runs at most once every 200ms, reducing unnecessary computations.

**Code Snippet:**

```javascript
import { useState, useEffect, useRef, useCallback } from "react";

// Custom debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Custom throttle hook
function useThrottle(value, limit) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(
      () => {
        if (Date.now() - lastRan.current >= limit) {
          setThrottledValue(value);
          lastRan.current = Date.now();
        }
      },
      limit - (Date.now() - lastRan.current),
    );

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}

// Debounced search example
function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounce search term
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setLoading(true);
      // API call only happens after user stops typing for 500ms
      fetch(`/api/search?q=${debouncedSearchTerm}`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data);
          setLoading(false);
        });
    } else {
      setResults([]);
    }
  }, [debouncedSearchTerm]);

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      {loading && <p>Searching...</p>}
      <ul>
        {results.map((result) => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Throttled scroll example
function InfiniteScrollList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const scrollPosition = useRef(0);

  // Throttle scroll position updates
  const throttledScrollY = useThrottle(scrollPosition.current, 200);

  useEffect(() => {
    const handleScroll = () => {
      scrollPosition.current = window.scrollY;

      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;

      if (bottom && !loading) {
        loadMoreItems();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, throttledScrollY]);

  const loadMoreItems = async () => {
    setLoading(true);
    const newItems = await fetch(`/api/items?page=${page}`).then((r) =>
      r.json(),
    );
    setItems((prev) => [...prev, ...newItems]);
    setPage((prev) => prev + 1);
    setLoading(false);
  };

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
      {loading && <p>Loading more...</p>}
    </div>
  );
}

// Debounce function utility
function debounce(func, wait) {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function utility
function throttle(func, limit) {
  let inThrottle;

  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Debounced callback hook
function useDebouncedCallback(callback, delay) {
  const callbackRef = useRef(callback);
  const timeoutRef = useRef(null);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback(
    (...args) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay],
  );
}

// Throttled callback hook
function useThrottledCallback(callback, limit) {
  const callbackRef = useRef(callback);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback(
    (...args) => {
      if (Date.now() - lastRan.current >= limit) {
        callbackRef.current(...args);
        lastRan.current = Date.now();
      }
    },
    [limit],
  );
}

// Practical example with both
function WindowResizeExample() {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Debounced resize - updates after user stops resizing
  const handleDebounce = useDebouncedCallback(() => {
    console.log("Debounced: User stopped resizing");
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, 500);

  // Throttled resize - updates at most once per 200ms during resize
  const handleThrottle = useThrottledCallback(() => {
    console.log("Throttled: Updating during resize");
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, 200);

  useEffect(() => {
    window.addEventListener("resize", handleThrottle);
    return () => window.removeEventListener("resize", handleThrottle);
  }, [handleThrottle]);

  return (
    <div>
      <p>
        Window size: {dimensions.width} x {dimensions.height}
      </p>
    </div>
  );
}

// Form input with debounced validation
function FormWithValidation() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = useDebouncedCallback((value) => {
    if (!value) {
      setEmailError("");
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
      // Check if email exists in database
      fetch(`/api/check-email?email=${value}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.exists) {
            setEmailError("Email already registered");
          }
        });
    }
  }, 800);

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="Enter email"
      />
      {emailError && <span style={{ color: "red" }}>{emailError}</span>}
    </div>
  );
}
```

---

## Q15. What is React DevTools and how to use it for debugging?

**Answer:**
React DevTools is a browser extension that provides debugging tools specifically for React applications. It adds two tabs to browser developer tools: Components (inspect component hierarchy, props, state, hooks) and Profiler (analyze performance, render times, component updates). DevTools helps identify performance bottlenecks, debug state issues, trace prop changes, and understand component re-rendering patterns. It's essential for developing and optimizing React applications.

**Example:**
When investigating why a component re-renders unnecessarily, DevTools' Profiler shows which components rendered, how long they took, and why they updated. The Components tab lets you inspect the component tree, view current state and props, modify values in real-time for testing, and trace the source of prop values through the component hierarchy, making debugging significantly faster.

**Code Snippet:**

```javascript
import { useState, useEffect, memo, Profiler } from "react";

// Component with debugging considerations
function DebugExample() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "John", age: 25 });

  // useDebugValue helps in React DevTools
  useDebugValue(`Count: ${count}`);

  // Log render info for debugging
  useEffect(() => {
    console.log("DebugExample rendered");
  });

  // Log specific state changes
  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <p>
        User: {user.name}, {user.age}
      </p>
      <button
        onClick={() => setUser((prev) => ({ ...prev, age: prev.age + 1 }))}
      >
        Age++
      </button>
    </div>
  );
}

// Custom hook with debug value
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  // This appears in React DevTools
  useDebugValue(value, (v) => `LocalStorage[${key}]: ${JSON.stringify(v)}`);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Component with display name for better DevTools debugging
const MemoizedComponent = memo(function MemoizedComponent({ data }) {
  console.log("MemoizedComponent rendered");
  return <div>{data}</div>;
});

// Set display name explicitly
MemoizedComponent.displayName = "MemoizedComponent";

// Profiler callback for performance monitoring
function onRenderCallback(
  id, // the "id" prop of the Profiler tree
  phase, // "mount" or "update"
  actualDuration, // time spent rendering
  baseDuration, // estimated time to render entire subtree
  startTime, // when React began rendering
  commitTime, // when React committed this update
  interactions, // Set of interactions belonging to this update
) {
  console.log({
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime,
  });

  // Send to analytics
  if (actualDuration > 16) {
    // Log slow renders (> 16ms)
    console.warn(`Slow render detected in ${id}: ${actualDuration}ms`);
  }
}

// App wrapped with Profiler
function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      <Header />
      <Profiler id="MainContent" onRender={onRenderCallback}>
        <MainContent />
      </Profiler>
      <Footer />
    </Profiler>
  );
}

// Production debugging utilities
function ComponentWithLogging({ prop1, prop2 }) {
  // Log props in development
  if (process.env.NODE_ENV === "development") {
    console.log("Props:", { prop1, prop2 });
  }

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("Component mounted");
      return () => console.log("Component unmounted");
    }
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.log("prop1 changed:", prop1);
    }
  }, [prop1]);

  return <div>{prop1}</div>;
}

// Hook for tracking why component re-rendered
function useWhyDidYouUpdate(name, props) {
  const previousProps = useRef();

  useEffect(() => {
    if (previousProps.current) {
      const allKeys = Object.keys({ ...previousProps.current, ...props });
      const changedProps = {};

      allKeys.forEach((key) => {
        if (previousProps.current[key] !== props[key]) {
          changedProps[key] = {
            from: previousProps.current[key],
            to: props[key],
          };
        }
      });

      if (Object.keys(changedProps).length > 0) {
        console.log("[why-did-you-update]", name, changedProps);
      }
    }

    previousProps.current = props;
  });
}

// Usage of useWhyDidYouUpdate
function TrackedComponent(props) {
  useWhyDidYouUpdate("TrackedComponent", props);

  return <div>{props.data}</div>;
}

// Development-only wrapper for additional debugging
function DevWrapper({ children }) {
  if (process.env.NODE_ENV !== "development") {
    return children;
  }

  return (
    <div data-dev-mode="true">
      <div
        style={{
          background: "yellow",
          padding: "2px",
          fontSize: "10px",
        }}
      >
        DEV MODE
      </div>
      {children}
    </div>
  );
}

// Error tracking component
function ErrorTracking({ children }) {
  useEffect(() => {
    const handleError = (error) => {
      console.error("Error caught:", error);
      // Send to error tracking service
    };

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  return children;
}

// Component with rich DevTools integration
function RichDevToolsExample() {
  const [items, setItems] = useLocalStorage("items", []);
  const [filter, setFilter] = useState("");

  // This helps in DevTools
  useWhyDidYouUpdate("RichDevToolsExample", { items, filter });

  const filteredItems = useMemo(() => {
    return items.filter((item) => item.includes(filter));
  }, [items, filter]);

  // Custom DevTools value
  useDebugValue(
    { itemCount: items.length, filterActive: !!filter },
    ({ itemCount, filterActive }) =>
      `${itemCount} items${filterActive ? " (filtered)" : ""}`,
  );

  return (
    <Profiler id="RichExample" onRender={onRenderCallback}>
      <div>
        <input value={filter} onChange={(e) => setFilter(e.target.value)} />
        <ul>
          {filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </Profiler>
  );
}
```

---
