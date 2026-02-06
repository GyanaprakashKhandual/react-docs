# React Context API - Complete Guide

## Table of Contents

- [Basic Level](#basic-level)
- [Intermediate Level](#intermediate-level)
- [Advanced Level](#advanced-level)
- [Super Advanced Level](#super-advanced-level)
- [Real-Time Scenarios](#real-time-scenarios)
- [File and Folder Structure](#file-and-folder-structure)
- [Best Practices](#best-practices)

---

## Basic Level

### Q1: What is Context API?

**Answer:** Context API is a React feature that provides a way to pass data through the component tree without having to pass props down manually at every level. It helps avoid prop drilling and makes state management easier for global data.

**Example:** Instead of passing user data through multiple nested components as props, Context API allows any component to access user data directly from the context.

**Code Snippet:**

```jsx
import React, { createContext, useContext } from "react";

// Create Context
const UserContext = createContext();

// Provider Component
function App() {
  const user = { name: "John Doe", role: "Admin" };

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

// Consumer Component
function Dashboard() {
  const user = useContext(UserContext);
  return <h1>Welcome, {user.name}</h1>;
}
```

---

### Q2: How do you create a Context?

**Answer:** You create a context using `React.createContext()` method which returns a Context object with Provider and Consumer components. The Provider component wraps the part of your app where you want the context to be available.

**Example:** Creating a theme context to manage light/dark mode across the application.

**Code Snippet:**

```jsx
import { createContext } from "react";

// Create context with default value
const ThemeContext = createContext("light");

export default ThemeContext;
```

---

### Q3: What are Provider and Consumer in Context API?

**Answer:** Provider is a component that supplies the context value to its descendants, while Consumer is a component that subscribes to context changes. Modern React typically uses the useContext hook instead of Consumer.

**Example:** A language provider that makes translation functions available throughout the app.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

// Provider
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook to use context
export function useLanguage() {
  return useContext(LanguageContext);
}

// Usage
function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <select value={language} onChange={(e) => setLanguage(e.target.value)}>
      <option value="en">English</option>
      <option value="es">Spanish</option>
    </select>
  );
}
```

---

### Q4: How to use useContext hook?

**Answer:** The useContext hook accepts a context object and returns the current context value. It's the most common way to consume context in functional components, replacing the older Consumer pattern.

**Example:** Accessing authentication state from any component in the app.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

function LoginButton() {
  const { isAuthenticated, setIsAuthenticated } = useContext(AuthContext);

  return (
    <button onClick={() => setIsAuthenticated(!isAuthenticated)}>
      {isAuthenticated ? "Logout" : "Login"}
    </button>
  );
}
```

---

### Q5: What is the default value in createContext?

**Answer:** The default value is used when a component does not have a matching Provider above it in the tree. It's useful for testing components in isolation or as a fallback value.

**Example:** Setting a default theme that's used when no ThemeProvider is present.

**Code Snippet:**

```jsx
import { createContext, useContext } from "react";

// Default value used when no Provider exists
const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => console.warn("No ThemeProvider found"),
});

// Component works even without Provider (uses default)
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      style={{ background: theme === "dark" ? "#333" : "#fff" }}
      onClick={toggleTheme}
    >
      Toggle Theme
    </button>
  );
}
```

---

## Intermediate Level

### Q6: How to prevent unnecessary re-renders with Context?

**Answer:** Split contexts into smaller, focused contexts, use React.memo for child components, and separate state that changes frequently from state that changes rarely. This prevents all consumers from re-rendering when only part of the context changes.

**Example:** Separating user profile data from user preferences to avoid re-rendering profile components when preferences change.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState, memo } from "react";

// Separate contexts for different concerns
const UserProfileContext = createContext();
const UserPreferencesContext = createContext();

function UserProvider({ children }) {
  const [profile, setProfile] = useState({
    name: "John",
    email: "john@example.com",
  });
  const [preferences, setPreferences] = useState({
    theme: "light",
    notifications: true,
  });

  return (
    <UserProfileContext.Provider value={{ profile, setProfile }}>
      <UserPreferencesContext.Provider value={{ preferences, setPreferences }}>
        {children}
      </UserPreferencesContext.Provider>
    </UserProfileContext.Provider>
  );
}

// Only re-renders when profile changes
const UserProfile = memo(() => {
  const { profile } = useContext(UserProfileContext);
  console.log("UserProfile rendered");
  return <div>{profile.name}</div>;
});

// Only re-renders when preferences change
const UserPreferences = memo(() => {
  const { preferences, setPreferences } = useContext(UserPreferencesContext);
  console.log("UserPreferences rendered");
  return (
    <label>
      <input
        type="checkbox"
        checked={preferences.notifications}
        onChange={(e) =>
          setPreferences((prev) => ({
            ...prev,
            notifications: e.target.checked,
          }))
        }
      />
      Enable Notifications
    </label>
  );
});
```

---

### Q7: How to create custom hooks for Context?

**Answer:** Custom hooks encapsulate context consumption logic, provide better error handling, and create a cleaner API for using context. They ensure context is used correctly and can include additional validation logic.

**Example:** A custom hook that throws an error if used outside the provider and provides type-safe access.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext(undefined);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook with error handling
export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}

// Usage
function ShoppingCart() {
  const { items, total, removeItem } = useCart(); // Throws error if no provider

  return (
    <div>
      <h2>Cart Total: ${total}</h2>
      {items.map((item) => (
        <div key={item.id}>
          {item.name} - ${item.price}
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
```

---

### Q8: How to use multiple contexts together?

**Answer:** Multiple contexts can be nested or composed together. You can wrap your app with multiple providers or create a combined provider component that manages multiple contexts for cleaner code organization.

**Example:** Combining authentication, theme, and notification contexts in a single app.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState } from "react";

// Auth Context
const AuthContext = createContext();
export function useAuth() {
  return useContext(AuthContext);
}

// Theme Context
const ThemeContext = createContext();
export function useTheme() {
  return useContext(ThemeContext);
}

// Notification Context
const NotificationContext = createContext();
export function useNotification() {
  return useContext(NotificationContext);
}

// Combined Provider
export function AppProviders({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message) => {
    setNotifications((prev) => [...prev, { id: Date.now(), message }]);
  };

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <NotificationContext.Provider
          value={{ notifications, addNotification }}
        >
          {children}
        </NotificationContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

// Usage in component
function Dashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { addNotification } = useNotification();

  return (
    <div className={theme}>
      <h1>Welcome {user?.name}</h1>
      <button onClick={() => addNotification("Action completed!")}>
        Notify
      </button>
    </div>
  );
}
```

---

### Q9: What is prop drilling and how does Context solve it?

**Answer:** Prop drilling is passing props through multiple levels of components that don't need them, just to get data to deeply nested components. Context API solves this by allowing components to access data directly without intermediate components passing props.

**Example:** Passing user theme preference through five levels of components vs using Context.

**Code Snippet:**

```jsx
// WITHOUT Context (Prop Drilling)
function App() {
  const [theme, setTheme] = useState("light");
  return <Layout theme={theme} setTheme={setTheme} />;
}

function Layout({ theme, setTheme }) {
  return <Sidebar theme={theme} setTheme={setTheme} />;
}

function Sidebar({ theme, setTheme }) {
  return <Menu theme={theme} setTheme={setTheme} />;
}

function Menu({ theme, setTheme }) {
  return <MenuItem theme={theme} setTheme={setTheme} />;
}

function MenuItem({ theme, setTheme }) {
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Toggle Theme
    </button>
  );
}

// WITH Context (No Prop Drilling)
const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Layout />
    </ThemeContext.Provider>
  );
}

function Layout() {
  return <Sidebar />;
}

function Sidebar() {
  return <Menu />;
}

function Menu() {
  return <MenuItem />;
}

function MenuItem() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Toggle Theme
    </button>
  );
}
```

---

### Q10: How to handle async operations in Context?

**Answer:** Manage loading and error states within the context provider, use async functions in context methods, and provide loading/error indicators to consumer components. This centralizes async logic and state management.

**Example:** Fetching user data from an API and managing loading/error states in context.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const UserDataContext = createContext();

export function UserDataProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async (userId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/api/users/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch user");
      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (userData) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      const updated = await response.json();
      setUser(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserDataContext.Provider
      value={{ user, loading, error, fetchUser, updateUser }}
    >
      {children}
    </UserDataContext.Provider>
  );
}

export function useUserData() {
  const context = useContext(UserDataContext);
  if (!context)
    throw new Error("useUserData must be used within UserDataProvider");
  return context;
}

// Usage
function UserProfile({ userId }) {
  const { user, loading, error, fetchUser } = useUserData();

  useEffect(() => {
    fetchUser(userId);
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return null;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

---

## Advanced Level

### Q11: How to optimize Context with useMemo and useCallback?

**Answer:** Use useMemo to memoize context value objects and useCallback to memoize functions passed in context. This prevents unnecessary re-renders of consumer components when the provider re-renders but the actual values haven't changed.

**Example:** Optimizing a complex context with multiple values and functions.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // Memoize expensive computations
  const filteredTodos = useMemo(() => {
    console.log("Filtering todos...");
    switch (filter) {
      case "completed":
        return todos.filter((todo) => todo.completed);
      case "active":
        return todos.filter((todo) => !todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(
    () => ({
      total: todos.length,
      completed: todos.filter((t) => t.completed).length,
      active: todos.filter((t) => !t.completed).length,
    }),
    [todos],
  );

  // Memoize callback functions
  const addTodo = useCallback((text) => {
    setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  // Memoize the entire context value
  const value = useMemo(
    () => ({
      todos,
      filteredTodos,
      stats,
      filter,
      setFilter,
      addTodo,
      toggleTodo,
      deleteTodo,
    }),
    [todos, filteredTodos, stats, filter, addTodo, toggleTodo, deleteTodo],
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodos must be used within TodoProvider");
  return context;
}

// Usage with React.memo to prevent unnecessary renders
const TodoItem = React.memo(({ todo, onToggle, onDelete }) => {
  console.log(`Rendering todo: ${todo.id}`);
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
});

function TodoList() {
  const { filteredTodos, toggleTodo, deleteTodo } = useTodos();

  return (
    <div>
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}
```

---

### Q12: How to implement Context with useReducer for complex state?

**Answer:** Combining useReducer with Context provides a Redux-like pattern for managing complex state with multiple actions. This approach centralizes state logic and makes state updates more predictable and testable.

**Example:** Managing shopping cart state with multiple operations using reducer pattern.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useReducer, useMemo } from "react";

// Action types
const ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  UPDATE_QUANTITY: "UPDATE_QUANTITY",
  CLEAR_CART: "CLEAR_CART",
  APPLY_DISCOUNT: "APPLY_DISCOUNT",
};

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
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
    }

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
      return {
        ...state,
        items: [],
      };

    case ACTIONS.APPLY_DISCOUNT:
      return {
        ...state,
        discount: action.payload,
      };

    default:
      return state;
  }
}

// Initial state
const initialState = {
  items: [],
  discount: 0,
};

const CartContext = createContext();

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Memoized selectors
  const subtotal = useMemo(
    () =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.items],
  );

  const total = useMemo(
    () => subtotal - (subtotal * state.discount) / 100,
    [subtotal, state.discount],
  );

  // Action creators
  const actions = useMemo(
    () => ({
      addItem: (item) => dispatch({ type: ACTIONS.ADD_ITEM, payload: item }),
      removeItem: (id) => dispatch({ type: ACTIONS.REMOVE_ITEM, payload: id }),
      updateQuantity: (id, quantity) =>
        dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id, quantity } }),
      clearCart: () => dispatch({ type: ACTIONS.CLEAR_CART }),
      applyDiscount: (percentage) =>
        dispatch({ type: ACTIONS.APPLY_DISCOUNT, payload: percentage }),
    }),
    [],
  );

  const value = useMemo(
    () => ({
      ...state,
      subtotal,
      total,
      ...actions,
    }),
    [state, subtotal, total, actions],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}

// Usage
function Cart() {
  const { items, total, removeItem, updateQuantity, applyDiscount } = useCart();

  return (
    <div>
      <h2>Shopping Cart</h2>
      {items.map((item) => (
        <div key={item.id}>
          <span>{item.name}</span>
          <input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
          />
          <span>${item.price * item.quantity}</span>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
      <button onClick={() => applyDiscount(10)}>Apply 10% Discount</button>
    </div>
  );
}
```

---

### Q13: How to implement context selectors to prevent re-renders?

**Answer:** Context selectors allow components to subscribe only to specific parts of context state, preventing re-renders when unrelated state changes. This can be implemented using custom hooks with equality checks or third-party libraries.

**Example:** Creating a selector pattern that only triggers re-renders when selected data changes.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [state, setState] = useState({
    user: { id: 1, name: "John", email: "john@example.com" },
    settings: { theme: "light", notifications: true },
    products: [],
    cart: [],
  });

  return (
    <StoreContext.Provider value={[state, setState]}>
      {children}
    </StoreContext.Provider>
  );
}

// Custom selector hook
export function useSelector(selector, equalityFn = Object.is) {
  const [state] = useContext(StoreContext);
  const selectedState = selector(state);
  const selectedStateRef = useRef(selectedState);
  const [, forceRender] = useState({});

  useEffect(() => {
    if (!equalityFn(selectedState, selectedStateRef.current)) {
      selectedStateRef.current = selectedState;
      forceRender({});
    }
  });

  return selectedStateRef.current;
}

// Custom dispatch hook
export function useDispatch() {
  const [, setState] = useContext(StoreContext);
  return setState;
}

// Shallow equality function
function shallowEqual(objA, objB) {
  if (Object.is(objA, objB)) return true;
  if (
    typeof objA !== "object" ||
    objA === null ||
    typeof objB !== "object" ||
    objB === null
  ) {
    return false;
  }
  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);
  if (keysA.length !== keysB.length) return false;
  for (let i = 0; i < keysA.length; i++) {
    if (
      !Object.prototype.hasOwnProperty.call(objB, keysA[i]) ||
      !Object.is(objA[keysA[i]], objB[keysA[i]])
    ) {
      return false;
    }
  }
  return true;
}

// Usage - Only re-renders when user changes
const UserDisplay = React.memo(() => {
  const user = useSelector((state) => state.user, shallowEqual);
  console.log("UserDisplay rendered");
  return <div>{user.name}</div>;
});

// Only re-renders when settings change
const SettingsDisplay = React.memo(() => {
  const settings = useSelector((state) => state.settings, shallowEqual);
  console.log("SettingsDisplay rendered");
  return <div>Theme: {settings.theme}</div>;
});

// Only re-renders when cart count changes
const CartCount = React.memo(() => {
  const cartCount = useSelector((state) => state.cart.length);
  console.log("CartCount rendered");
  return <div>Items: {cartCount}</div>;
});

function App() {
  const dispatch = useDispatch();

  const updateTheme = () => {
    dispatch((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === "light" ? "dark" : "light",
      },
    }));
  };

  return (
    <div>
      <UserDisplay />
      <SettingsDisplay />
      <CartCount />
      <button onClick={updateTheme}>Toggle Theme</button>
    </div>
  );
}
```

---

### Q14: How to implement lazy context initialization?

**Answer:** Lazy initialization delays context creation until it's actually needed, improving initial render performance. This is useful when context setup involves expensive operations or API calls that aren't immediately required.

**Example:** Lazy loading user preferences from localStorage only when needed.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

const PreferencesContext = createContext();

// Expensive initialization function
function loadPreferencesFromStorage() {
  console.log("Loading preferences from storage...");
  const stored = localStorage.getItem("userPreferences");
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse preferences:", e);
    }
  }
  return {
    theme: "light",
    language: "en",
    notifications: true,
    fontSize: "medium",
  };
}

export function PreferencesProvider({ children }) {
  // Lazy initialization - function only runs once
  const [preferences, setPreferences] = useState(() => {
    return loadPreferencesFromStorage();
  });

  const isFirstRender = useRef(true);

  // Save to localStorage on changes (skip first render)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem("userPreferences", JSON.stringify(preferences));
  }, [preferences]);

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <PreferencesContext.Provider value={{ preferences, updatePreference }}>
      {children}
    </PreferencesContext.Provider>
  );
}

// Lazy context consumer - only loads when component mounts
function LazySettings() {
  const { preferences, updatePreference } = useContext(PreferencesContext);

  return (
    <div>
      <h3>Settings</h3>
      <label>
        Theme:
        <select
          value={preferences.theme}
          onChange={(e) => updatePreference("theme", e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
    </div>
  );
}

// Code splitting with React.lazy
const Settings = React.lazy(() => import("./LazySettings"));

function App() {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <PreferencesProvider>
      <div>
        <button onClick={() => setShowSettings(!showSettings)}>
          Toggle Settings
        </button>
        {showSettings && (
          <React.Suspense fallback={<div>Loading settings...</div>}>
            <Settings />
          </React.Suspense>
        )}
      </div>
    </PreferencesProvider>
  );
}
```

---

### Q15: How to test components that use Context?

**Answer:** Wrap components with the necessary providers in tests, create mock context values, and test both provider logic and consumer behavior separately. Use custom render functions to simplify provider setup in tests.

**Example:** Testing authentication context with Jest and React Testing Library.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

// Auth Context
const AuthContext = createContext();

export function AuthProvider({ children, initialUser = null }) {
  const [user, setUser] = useState(initialUser);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 100));
      if (password === "correct") {
        setUser({ id: 1, email, name: "Test User" });
        return { success: true };
      }
      return { success: false, error: "Invalid credentials" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

// Component to test
function LoginForm() {
  const { login, loading, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (!result.success) {
      setError(result.error);
    }
  };

  if (user) {
    return <div>Welcome, {user.name}</div>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        data-testid="email-input"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        data-testid="password-input"
      />
      <button type="submit" disabled={loading}>
        {loading ? "Loading..." : "Login"}
      </button>
      {error && <div data-testid="error-message">{error}</div>}
    </form>
  );
}

// Tests
describe("AuthContext", () => {
  // Custom render with provider
  const renderWithAuth = (ui, { initialUser = null } = {}) => {
    return render(<AuthProvider initialUser={initialUser}>{ui}</AuthProvider>);
  };

  test("displays login form when not authenticated", () => {
    renderWithAuth(<LoginForm />);
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
  });

  test("displays welcome message when authenticated", () => {
    const user = { id: 1, email: "test@example.com", name: "Test User" };
    renderWithAuth(<LoginForm />, { initialUser: user });
    expect(screen.getByText("Welcome, Test User")).toBeInTheDocument();
  });

  test("handles successful login", async () => {
    renderWithAuth(<LoginForm />);

    fireEvent.change(screen.getByTestId("email-input"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByTestId("password-input"), {
      target: { value: "correct" },
    });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(screen.getByText("Welcome, Test User")).toBeInTheDocument();
    });
  });

  test("displays error on failed login", async () => {
    renderWithAuth(<LoginForm />);

    fireEvent.change(screen.getByTestId("email-input"), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByTestId("password-input"), {
      target: { value: "wrong" },
    });
    fireEvent.click(screen.getByText("Login"));

    await waitFor(() => {
      expect(screen.getByTestId("error-message")).toHaveTextContent(
        "Invalid credentials",
      );
    });
  });
});
```

---

## Super Advanced Level

### Q16: How to implement Context with TypeScript for type safety?

**Answer:** TypeScript with Context provides complete type safety for context values, prevents runtime errors, and improves developer experience with autocomplete. Define interfaces for context shape and use generics for flexible, reusable context patterns.

**Example:** Creating a fully typed context with strict type checking and inference.

**Code Snippet:**

```typescript
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

// Define types
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

// Create context with undefined as default (will be provided by provider)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  initialUser?: User | null;
}

export function AuthProvider({ children, initialUser = null }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialUser);
  const [loading, setLoading] = useState<boolean>(false);

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    setLoading(true);
    try {
      // API call simulation
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const userData: User = await response.json();
      setUser(userData);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback((): void => {
    setUser(null);
  }, []);

  const updateUser = useCallback((updates: Partial<User>): void => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  }, []);

  const value: AuthContextType = {
    user,
    isAuthenticated: user !== null,
    loading,
    login,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook with type safety
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}

// Generic context factory for reusable contexts
function createGenericContext<T>() {
  const Context = createContext<T | undefined>(undefined);

  function useGenericContext() {
    const context = useContext(Context);
    if (context === undefined) {
      throw new Error('useContext must be used within a Provider');
    }
    return context;
  }

  return [Context.Provider, useGenericContext] as const;
}

// Usage of generic context
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const [ThemeProvider, useTheme] = createGenericContext<ThemeContextType>();

// Usage in component
function UserProfile() {
  const { user, isAuthenticated, logout } = useAuth(); // Fully typed!

  if (!isAuthenticated || !user) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>Role: {user.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

### Q17: How to implement Context persistence with localStorage/sessionStorage?

**Answer:** Persist context state across sessions by synchronizing with browser storage, handling serialization/deserialization, and managing hydration. This maintains user state even after page refreshes or browser restarts.

**Example:** Creating a persistent cart that survives page refreshes and browser sessions.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const STORAGE_KEY = "shopping_cart_v1";

const CartContext = createContext();

// Storage utilities
const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Error removing from localStorage:", error);
    }
  },
};

export function CartProvider({ children }) {
  // Initialize from storage
  const [cart, setCart] = useState(() => {
    return storage.get(STORAGE_KEY, {
      items: [],
      lastUpdated: null,
    });
  });

  const [hydrated, setHydrated] = useState(false);

  // Hydration effect - runs once on mount
  useEffect(() => {
    setHydrated(true);
  }, []);

  // Sync to storage whenever cart changes (after hydration)
  useEffect(() => {
    if (hydrated) {
      storage.set(STORAGE_KEY, {
        ...cart,
        lastUpdated: new Date().toISOString(),
      });
    }
  }, [cart, hydrated]);

  // Listen for storage changes in other tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newCart = JSON.parse(e.newValue);
          setCart(newCart);
        } catch (error) {
          console.error("Error parsing storage event:", error);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const addItem = useCallback((item) => {
    setCart((prev) => {
      const existingItem = prev.items.find((i) => i.id === item.id);

      if (existingItem) {
        return {
          ...prev,
          items: prev.items.map((i) =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + (item.quantity || 1) }
              : i,
          ),
        };
      }

      return {
        ...prev,
        items: [...prev.items, { ...item, quantity: item.quantity || 1 }],
      };
    });
  }, []);

  const removeItem = useCallback((itemId) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
    }));
  }, []);

  const updateQuantity = useCallback(
    (itemId, quantity) => {
      if (quantity <= 0) {
        removeItem(itemId);
        return;
      }

      setCart((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === itemId ? { ...item, quantity } : item,
        ),
      }));
    },
    [removeItem],
  );

  const clearCart = useCallback(() => {
    setCart({ items: [], lastUpdated: null });
    storage.remove(STORAGE_KEY);
  }, []);

  const total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    items: cart.items,
    total,
    itemCount,
    lastUpdated: cart.lastUpdated,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    hydrated,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}

// Usage
function CartSummary() {
  const { items, total, itemCount, hydrated } = useCart();

  // Show loading state during hydration
  if (!hydrated) {
    return <div>Loading cart...</div>;
  }

  return (
    <div>
      <h3>Cart Summary</h3>
      <p>Items: {itemCount}</p>
      <p>Total: ${total.toFixed(2)}</p>
      {items.map((item) => (
        <div key={item.id}>
          {item.name} x {item.quantity}
        </div>
      ))}
    </div>
  );
}
```

---

### Q18: How to implement middleware pattern with Context?

**Answer:** Middleware allows intercepting and transforming context actions before they reach the reducer, enabling logging, analytics, side effects, and validation. This pattern is similar to Redux middleware but implemented with Context API.

**Example:** Creating middleware for logging, API calls, and validation in a context-based state management.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useRef,
  useCallback,
} from "react";

// Action types
const ACTIONS = {
  SET_USER: "SET_USER",
  UPDATE_SETTINGS: "UPDATE_SETTINGS",
  ADD_NOTIFICATION: "ADD_NOTIFICATION",
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_USER:
      return { ...state, user: action.payload };

    case ACTIONS.UPDATE_SETTINGS:
      return { ...state, settings: { ...state.settings, ...action.payload } };

    case ACTIONS.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      };

    default:
      return state;
  }
}

// Middleware functions
const loggerMiddleware = (store) => (next) => (action) => {
  console.group(action.type);
  console.log("Previous State:", store.getState());
  console.log("Action:", action);
  const result = next(action);
  console.log("Next State:", store.getState());
  console.groupEnd();
  return result;
};

const analyticsMiddleware = (store) => (next) => (action) => {
  // Send analytics
  if (typeof window !== "undefined" && window.analytics) {
    window.analytics.track(action.type, {
      payload: action.payload,
      timestamp: new Date().toISOString(),
    });
  }
  return next(action);
};

const apiMiddleware = (store) => (next) => async (action) => {
  // Handle async actions
  if (action.meta?.async) {
    try {
      const response = await fetch(action.meta.endpoint, {
        method: action.meta.method || "GET",
        headers: { "Content-Type": "application/json" },
        body: action.payload ? JSON.stringify(action.payload) : undefined,
      });

      const data = await response.json();
      return next({ ...action, payload: data });
    } catch (error) {
      console.error("API Error:", error);
      return next({
        type: "ERROR",
        payload: error.message,
        originalAction: action,
      });
    }
  }

  return next(action);
};

const validationMiddleware = (store) => (next) => (action) => {
  // Validate actions before processing
  if (action.type === ACTIONS.SET_USER && !action.payload?.id) {
    console.error("Invalid user: missing id");
    return;
  }

  if (
    action.type === ACTIONS.UPDATE_SETTINGS &&
    typeof action.payload !== "object"
  ) {
    console.error("Invalid settings: must be an object");
    return;
  }

  return next(action);
};

// Compose middleware
function composeMiddleware(...middlewares) {
  return (store) => {
    const chain = middlewares.map((middleware) => middleware(store));
    return chain.reduce((composed, middleware) => {
      return (action) => middleware(composed)(action);
    });
  };
}

const AppContext = createContext();

export function AppProvider({ children, middleware = [] }) {
  const [state, dispatch] = useReducer(appReducer, {
    user: null,
    settings: { theme: "light", notifications: true },
    notifications: [],
  });

  const stateRef = useRef(state);
  stateRef.current = state;

  // Create store interface for middleware
  const store = {
    getState: () => stateRef.current,
    dispatch: (action) => dispatch(action),
  };

  // Default middleware stack
  const defaultMiddleware = [
    loggerMiddleware,
    validationMiddleware,
    analyticsMiddleware,
    apiMiddleware,
  ];

  const middlewareStack = [...defaultMiddleware, ...middleware];

  // Create enhanced dispatch with middleware
  const middlewareDispatch = useCallback(
    composeMiddleware(...middlewareStack)(store),
    [middlewareStack],
  );

  const enhancedDispatch = useCallback(
    (action) => {
      return middlewareDispatch(dispatch)(action);
    },
    [middlewareDispatch],
  );

  const value = {
    state,
    dispatch: enhancedDispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}

// Action creators
export const actions = {
  setUser: (user) => ({
    type: ACTIONS.SET_USER,
    payload: user,
  }),

  updateSettings: (settings) => ({
    type: ACTIONS.UPDATE_SETTINGS,
    payload: settings,
  }),

  fetchUser: (userId) => ({
    type: ACTIONS.SET_USER,
    meta: {
      async: true,
      endpoint: `/api/users/${userId}`,
      method: "GET",
    },
  }),

  addNotification: (message) => ({
    type: ACTIONS.ADD_NOTIFICATION,
    payload: {
      id: Date.now(),
      message,
      timestamp: new Date().toISOString(),
    },
  }),
};

// Usage
function UserProfile() {
  const { state, dispatch } = useApp();

  const handleLogin = () => {
    dispatch(actions.fetchUser(123)); // Will go through all middleware
  };

  const handleSettingsChange = () => {
    dispatch(actions.updateSettings({ theme: "dark" }));
  };

  return (
    <div>
      {state.user && <h2>{state.user.name}</h2>}
      <button onClick={handleLogin}>Load User</button>
      <button onClick={handleSettingsChange}>Change Theme</button>
    </div>
  );
}
```

---

### Q19: How to implement time-travel debugging with Context?

**Answer:** Time-travel debugging allows navigating through state history, enabling undo/redo functionality and debugging state changes. This is achieved by maintaining a history stack of state snapshots and providing controls to traverse the timeline.

**Example:** Implementing full undo/redo functionality with state history tracking.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useRef,
} from "react";

const MAX_HISTORY_LENGTH = 50;

// History reducer
function historyReducer(state, action) {
  switch (action.type) {
    case "PUSH_STATE": {
      const newHistory = [
        ...state.past.slice(-MAX_HISTORY_LENGTH + 1),
        state.present,
      ];

      return {
        past: newHistory,
        present: action.payload,
        future: [],
      };
    }

    case "UNDO": {
      if (state.past.length === 0) return state;

      const previous = state.past[state.past.length - 1];
      const newPast = state.past.slice(0, -1);

      return {
        past: newPast,
        present: previous,
        future: [state.present, ...state.future],
      };
    }

    case "REDO": {
      if (state.future.length === 0) return state;

      const next = state.future[0];
      const newFuture = state.future.slice(1);

      return {
        past: [...state.past, state.present],
        present: next,
        future: newFuture,
      };
    }

    case "JUMP_TO_PAST": {
      const { index } = action.payload;
      if (index < 0 || index >= state.past.length) return state;

      const targetState = state.past[index];
      const newPast = state.past.slice(0, index);
      const newFuture = [
        ...state.past.slice(index + 1),
        state.present,
        ...state.future,
      ];

      return {
        past: newPast,
        present: targetState,
        future: newFuture,
      };
    }

    case "CLEAR_HISTORY": {
      return {
        past: [],
        present: action.payload || state.present,
        future: [],
      };
    }

    default:
      return state;
  }
}

// Main app reducer
function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false,
          },
        ],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "SET_STATE":
      return action.payload;

    default:
      return state;
  }
}

const TodoContext = createContext();

export function TodoProvider({ children }) {
  const initialState = { todos: [] };

  const [history, dispatchHistory] = useReducer(historyReducer, {
    past: [],
    present: initialState,
    future: [],
  });

  const actionCountRef = useRef(0);

  const dispatch = useCallback(
    (action) => {
      // Apply action to current state
      const newState = todoReducer(history.present, action);

      // Push to history
      dispatchHistory({
        type: "PUSH_STATE",
        payload: newState,
      });

      actionCountRef.current += 1;

      // Debug logging
      console.log(`[Action #${actionCountRef.current}]`, action.type, {
        state: newState,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
      });
    },
    [history.present, history.past.length, history.future.length],
  );

  const undo = useCallback(() => {
    if (history.past.length > 0) {
      dispatchHistory({ type: "UNDO" });
      console.log("Undo performed");
    }
  }, [history.past.length]);

  const redo = useCallback(() => {
    if (history.future.length > 0) {
      dispatchHistory({ type: "REDO" });
      console.log("Redo performed");
    }
  }, [history.future.length]);

  const jumpToPast = useCallback((index) => {
    dispatchHistory({ type: "JUMP_TO_PAST", payload: { index } });
  }, []);

  const clearHistory = useCallback(() => {
    dispatchHistory({ type: "CLEAR_HISTORY", payload: history.present });
  }, [history.present]);

  const value = {
    state: history.present,
    dispatch,
    undo,
    redo,
    jumpToPast,
    clearHistory,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    historyLength: history.past.length + 1 + history.future.length,
    currentIndex: history.past.length,
    past: history.past,
    future: history.future,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodos must be used within TodoProvider");
  return context;
}

// Components
function TodoList() {
  const { state, dispatch } = useTodos();
  const [newTodo, setNewTodo] = React.useState("");

  const handleAdd = () => {
    if (newTodo.trim()) {
      dispatch({ type: "ADD_TODO", payload: newTodo });
      setNewTodo("");
    }
  };

  return (
    <div>
      <input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleAdd()}
        placeholder="Add todo..."
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {state.todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                dispatch({ type: "TOGGLE_TODO", payload: todo.id })
              }
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() =>
                dispatch({ type: "DELETE_TODO", payload: todo.id })
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimeTravelControls() {
  const {
    undo,
    redo,
    canUndo,
    canRedo,
    currentIndex,
    historyLength,
    clearHistory,
  } = useTodos();

  return (
    <div style={{ padding: "20px", borderTop: "2px solid #ccc" }}>
      <h3>Time Travel Controls</h3>
      <div>
        <button onClick={undo} disabled={!canUndo}>
          ⟲ Undo
        </button>
        <button onClick={redo} disabled={!canRedo}>
          ⟳ Redo
        </button>
        <button onClick={clearHistory}>Clear History</button>
      </div>
      <p>
        Position: {currentIndex + 1} / {historyLength}
      </p>
      <HistoryTimeline />
    </div>
  );
}

function HistoryTimeline() {
  const { past, currentIndex, jumpToPast } = useTodos();

  return (
    <div style={{ marginTop: "10px" }}>
      <h4>History Timeline:</h4>
      <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
        {past.map((state, index) => (
          <button
            key={index}
            onClick={() => jumpToPast(index)}
            style={{
              padding: "5px 10px",
              background: index === currentIndex ? "#4CAF50" : "#f0f0f0",
              color: index === currentIndex ? "white" : "black",
              border: "1px solid #ccc",
              cursor: "pointer",
            }}
          >
            {index + 1}
          </button>
        ))}
        <button
          style={{
            padding: "5px 10px",
            background: "#2196F3",
            color: "white",
            border: "1px solid #ccc",
          }}
        >
          Current
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <TodoProvider>
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
        <h1>Time Travel Todo App</h1>
        <TodoList />
        <TimeTravelControls />
      </div>
    </TodoProvider>
  );
}
```

---

### Q20: How to implement Context with dynamic providers and module federation?

**Answer:** Dynamic context providers enable runtime composition of contexts for micro-frontends and modular applications. This allows independent modules to register their own contexts that integrate seamlessly with the main application.

**Example:** Creating a plugin system where each module can register its own context provider dynamically.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

// Registry for dynamic contexts
class ContextRegistry {
  constructor() {
    this.contexts = new Map();
    this.providers = new Map();
    this.listeners = new Set();
  }

  register(name, provider, config = {}) {
    if (this.providers.has(name)) {
      console.warn(`Context "${name}" already registered, overwriting...`);
    }

    this.providers.set(name, { provider, config });
    this.notifyListeners();

    return () => this.unregister(name);
  }

  unregister(name) {
    this.providers.delete(name);
    this.contexts.delete(name);
    this.notifyListeners();
  }

  getProvider(name) {
    return this.providers.get(name);
  }

  getAllProviders() {
    return Array.from(this.providers.entries());
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notifyListeners() {
    this.listeners.forEach((listener) => listener());
  }
}

const registry = new ContextRegistry();
const RegistryContext = createContext(registry);

// Dynamic Provider Wrapper
export function DynamicContextProvider({ children }) {
  const [, forceUpdate] = useState({});

  useEffect(() => {
    const unsubscribe = registry.subscribe(() => {
      forceUpdate({});
    });
    return unsubscribe;
  }, []);

  const providers = registry.getAllProviders();

  // Nest all registered providers
  const wrappedChildren = useMemo(() => {
    return providers.reduceRight(
      (acc, [name, { provider: Provider, config }]) => {
        return (
          <Provider key={name} {...config}>
            {acc}
          </Provider>
        );
      },
      children,
    );
  }, [providers, children]);

  return (
    <RegistryContext.Provider value={registry}>
      {wrappedChildren}
    </RegistryContext.Provider>
  );
}

export function useContextRegistry() {
  return useContext(RegistryContext);
}

// Plugin registration hook
export function useRegisterContext(
  name,
  provider,
  config = {},
  dependencies = [],
) {
  const registry = useContextRegistry();

  useEffect(() => {
    const unregister = registry.register(name, provider, config);
    return unregister;
  }, [name, provider, config, ...dependencies]);
}

// Example: Analytics Plugin
const AnalyticsContext = createContext();

function AnalyticsProvider({ children, apiKey }) {
  const [events, setEvents] = useState([]);

  const track = useCallback(
    (eventName, properties = {}) => {
      const event = {
        name: eventName,
        properties,
        timestamp: new Date().toISOString(),
      };

      setEvents((prev) => [...prev, event]);

      // Send to analytics service
      console.log("Analytics Event:", event);

      if (apiKey) {
        fetch(`/api/analytics/${apiKey}`, {
          method: "POST",
          body: JSON.stringify(event),
        }).catch(console.error);
      }
    },
    [apiKey],
  );

  const value = { track, events };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (!context) {
    // Graceful degradation if plugin not loaded
    return {
      track: () => console.warn("Analytics plugin not loaded"),
      events: [],
    };
  }
  return context;
}

// Example: Feature Flags Plugin
const FeatureFlagsContext = createContext();

function FeatureFlagsProvider({ children, flags = {} }) {
  const [featureFlags, setFeatureFlags] = useState(flags);

  const isEnabled = useCallback(
    (flagName) => {
      return featureFlags[flagName] === true;
    },
    [featureFlags],
  );

  const updateFlag = useCallback((flagName, value) => {
    setFeatureFlags((prev) => ({ ...prev, [flagName]: value }));
  }, []);

  const value = { featureFlags, isEnabled, updateFlag };

  return (
    <FeatureFlagsContext.Provider value={value}>
      {children}
    </FeatureFlagsContext.Provider>
  );
}

export function useFeatureFlags() {
  const context = useContext(FeatureFlagsContext);
  if (!context) {
    return {
      featureFlags: {},
      isEnabled: () => false,
      updateFlag: () => console.warn("FeatureFlags plugin not loaded"),
    };
  }
  return context;
}

// Micro-frontend module loader
function AnalyticsModule() {
  useRegisterContext("analytics", AnalyticsProvider, {
    apiKey: process.env.REACT_APP_ANALYTICS_KEY,
  });

  return null;
}

function FeatureFlagsModule() {
  useRegisterContext("featureFlags", FeatureFlagsProvider, {
    flags: {
      newUI: true,
      betaFeatures: false,
      darkMode: true,
    },
  });

  return null;
}

// Main App
function App() {
  const [modulesLoaded, setModulesLoaded] = useState(false);

  useEffect(() => {
    // Simulate dynamic module loading
    const loadModules = async () => {
      // In real app, these could be loaded from remote URLs (Module Federation)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setModulesLoaded(true);
    };

    loadModules();
  }, []);

  return (
    <DynamicContextProvider>
      {modulesLoaded && (
        <>
          <AnalyticsModule />
          <FeatureFlagsModule />
        </>
      )}

      <MainApp />
    </DynamicContextProvider>
  );
}

function MainApp() {
  const analytics = useAnalytics();
  const { isEnabled } = useFeatureFlags();

  const handleClick = () => {
    analytics.track("button_clicked", { location: "home" });
  };

  return (
    <div>
      <h1>Dynamic Context Demo</h1>

      {isEnabled("newUI") && (
        <div style={{ background: "#f0f0f0", padding: "20px" }}>
          <h2>New UI Enabled!</h2>
        </div>
      )}

      <button onClick={handleClick}>Track Event</button>

      <PluginStatus />
    </div>
  );
}

function PluginStatus() {
  const registry = useContextRegistry();
  const providers = registry.getAllProviders();

  return (
    <div style={{ marginTop: "20px", padding: "10px", background: "#e0e0e0" }}>
      <h3>Loaded Plugins:</h3>
      <ul>
        {providers.map(([name]) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

---

## Real-Time Scenarios

### Scenario 1: Multi-tenant SaaS Application

**Problem:** Building a SaaS platform where different organizations have different themes, features, and permissions.

**Solution:** Use nested contexts for tenant configuration, feature flags, and user permissions with isolation between tenants.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const TenantContext = createContext();
const PermissionsContext = createContext();
const ThemeContext = createContext();

function TenantProvider({ children, tenantId }) {
  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/tenants/${tenantId}`)
      .then((res) => res.json())
      .then((data) => {
        setTenant(data);
        setLoading(false);
      });
  }, [tenantId]);

  if (loading) return <div>Loading tenant...</div>;

  return (
    <TenantContext.Provider value={tenant}>
      <ThemeProvider theme={tenant.theme}>
        <PermissionsProvider permissions={tenant.permissions}>
          {children}
        </PermissionsProvider>
      </ThemeProvider>
    </TenantContext.Provider>
  );
}

function ThemeProvider({ children, theme }) {
  return (
    <ThemeContext.Provider value={theme}>
      <div className={`theme-${theme.name}`}>{children}</div>
    </ThemeContext.Provider>
  );
}

function PermissionsProvider({ children, permissions }) {
  const can = (action, resource) => {
    return permissions[resource]?.includes(action) || false;
  };

  return (
    <PermissionsContext.Provider value={{ permissions, can }}>
      {children}
    </PermissionsContext.Provider>
  );
}

function Dashboard() {
  const tenant = useContext(TenantContext);
  const { can } = useContext(PermissionsContext);

  return (
    <div>
      <h1>{tenant.name} Dashboard</h1>
      {can("create", "projects") && <button>New Project</button>}
      {can("view", "analytics") && <AnalyticsWidget />}
    </div>
  );
}
```

---

### Scenario 2: Real-time Collaboration System

**Problem:** Multiple users editing the same document simultaneously with real-time updates and conflict resolution.

**Solution:** WebSocket context managing connection state, presence tracking, and operational transformation for collaborative editing.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

const CollaborationContext = createContext();

function CollaborationProvider({ children, documentId }) {
  const [collaborators, setCollaborators] = useState([]);
  const [document, setDocument] = useState({ content: "", version: 0 });
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(`wss://api.example.com/collab/${documentId}`);
    wsRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
      ws.send(JSON.stringify({ type: "join", documentId }));
    };

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);

      switch (message.type) {
        case "user_joined":
          setCollaborators((prev) => [...prev, message.user]);
          break;

        case "user_left":
          setCollaborators((prev) =>
            prev.filter((user) => user.id !== message.userId),
          );
          break;

        case "document_update":
          setDocument({
            content: message.content,
            version: message.version,
          });
          break;

        case "cursor_update":
          setCollaborators((prev) =>
            prev.map((user) =>
              user.id === message.userId
                ? { ...user, cursor: message.cursor }
                : user,
            ),
          );
          break;
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    return () => {
      ws.close();
    };
  }, [documentId]);

  const updateDocument = useCallback(
    (content) => {
      if (wsRef.current && isConnected) {
        wsRef.current.send(
          JSON.stringify({
            type: "update",
            content,
            version: document.version,
          }),
        );
      }
    },
    [isConnected, document.version],
  );

  const updateCursor = useCallback(
    (position) => {
      if (wsRef.current && isConnected) {
        wsRef.current.send(
          JSON.stringify({
            type: "cursor",
            position,
          }),
        );
      }
    },
    [isConnected],
  );

  const value = {
    document,
    collaborators,
    isConnected,
    updateDocument,
    updateCursor,
  };

  return (
    <CollaborationContext.Provider value={value}>
      {children}
    </CollaborationContext.Provider>
  );
}

function useCollaboration() {
  return useContext(CollaborationContext);
}

function CollaborativeEditor() {
  const { document, collaborators, updateDocument, updateCursor } =
    useCollaboration();
  const [localContent, setLocalContent] = useState(document.content);

  useEffect(() => {
    setLocalContent(document.content);
  }, [document.content]);

  const handleChange = (e) => {
    const newContent = e.target.value;
    setLocalContent(newContent);
    updateDocument(newContent);
  };

  const handleCursorMove = (e) => {
    updateCursor(e.target.selectionStart);
  };

  return (
    <div>
      <div>Active Users: {collaborators.map((u) => u.name).join(", ")}</div>
      <textarea
        value={localContent}
        onChange={handleChange}
        onSelect={handleCursorMove}
        style={{ width: "100%", height: "400px" }}
      />
      {collaborators.map((user) => (
        <div
          key={user.id}
          style={{
            position: "absolute",
            left: user.cursor?.x,
            top: user.cursor?.y,
            color: user.color,
          }}
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}
```

---

### Scenario 3: E-commerce with Complex Cart Logic

**Problem:** Shopping cart with promotions, inventory checking, multi-currency support, and saved carts across devices.

**Solution:** Combined context for cart state, promotions engine, inventory validation, and synchronization with backend.

**Code Snippet:**

```jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";

// Cart actions
const CART_ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  UPDATE_QUANTITY: "UPDATE_QUANTITY",
  APPLY_COUPON: "APPLY_COUPON",
  SET_CURRENCY: "SET_CURRENCY",
  SYNC_CART: "SYNC_CART",
};

function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existing) {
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
    }

    case CART_ACTIONS.UPDATE_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: action.payload.quantity }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case CART_ACTIONS.APPLY_COUPON:
      return {
        ...state,
        coupon: action.payload,
      };

    case CART_ACTIONS.SET_CURRENCY:
      return {
        ...state,
        currency: action.payload,
      };

    case CART_ACTIONS.SYNC_CART:
      return action.payload;

    default:
      return state;
  }
}

const CartContext = createContext();

export function CartProvider({ children, userId }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    coupon: null,
    currency: "USD",
  });

  // Exchange rates
  const [exchangeRates, setExchangeRates] = useState({
    USD: 1,
    EUR: 0.85,
    GBP: 0.73,
  });

  // Sync cart with backend
  useEffect(() => {
    if (!userId) return;

    // Load cart from server
    fetch(`/api/cart/${userId}`)
      .then((res) => res.json())
      .then((serverCart) => {
        dispatch({ type: CART_ACTIONS.SYNC_CART, payload: serverCart });
      });

    // Subscribe to cart updates
    const ws = new WebSocket(`wss://api.example.com/cart/${userId}`);
    ws.onmessage = (event) => {
      const update = JSON.parse(event.data);
      dispatch({ type: CART_ACTIONS.SYNC_CART, payload: update });
    };

    return () => ws.close();
  }, [userId]);

  // Save cart to server on changes
  useEffect(() => {
    if (!userId) return;

    const timer = setTimeout(() => {
      fetch(`/api/cart/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [state, userId]);

  // Calculate prices with promotions
  const calculations = useMemo(() => {
    const subtotal = state.items.reduce((sum, item) => {
      const price = item.price * exchangeRates[state.currency];
      return sum + price * item.quantity;
    }, 0);

    let discount = 0;
    if (state.coupon) {
      if (state.coupon.type === "percentage") {
        discount = subtotal * (state.coupon.value / 100);
      } else {
        discount = state.coupon.value * exchangeRates[state.currency];
      }
    }

    // Buy 2 Get 1 Free promotion
    const promotionDiscount = state.items.reduce((sum, item) => {
      if (item.quantity >= 3) {
        const freeItems = Math.floor(item.quantity / 3);
        const price = item.price * exchangeRates[state.currency];
        return sum + freeItems * price;
      }
      return sum;
    }, 0);

    const total = subtotal - discount - promotionDiscount;

    return {
      subtotal,
      discount,
      promotionDiscount,
      total,
      itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0),
    };
  }, [state.items, state.coupon, state.currency, exchangeRates]);

  // Inventory validation
  const validateInventory = useCallback(async () => {
    const itemIds = state.items.map((item) => item.id);
    const response = await fetch("/api/inventory/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: itemIds }),
    });

    const availability = await response.json();
    return availability;
  }, [state.items]);

  const value = {
    ...state,
    ...calculations,
    dispatch,
    validateInventory,
    exchangeRates,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}

// Usage
function ShoppingCart() {
  const { items, total, currency, itemCount, dispatch, validateInventory } =
    useCart();

  const handleCheckout = async () => {
    const available = await validateInventory();
    if (available.allInStock) {
      // Proceed to checkout
    } else {
      alert("Some items are out of stock");
    }
  };

  return (
    <div>
      <h2>Cart ({itemCount} items)</h2>
      {items.map((item) => (
        <div key={item.id}>
          {item.name} - {currency} {(item.price * item.quantity).toFixed(2)}
        </div>
      ))}
      <h3>
        Total: {currency} {total.toFixed(2)}
      </h3>
      <button onClick={handleCheckout}>Checkout</button>
    </div>
  );
}
```

---

## File and Folder Structure

### Basic Structure

```
src/
├── contexts/
│   ├── AuthContext.js
│   ├── ThemeContext.js
│   └── index.js
├── components/
│   ├── Login.js
│   └── Dashboard.js
├── App.js
└── index.js
```

### Intermediate Structure

```
src/
├── contexts/
│   ├── auth/
│   │   ├── AuthContext.js
│   │   ├── AuthProvider.js
│   │   └── useAuth.js
│   ├── theme/
│   │   ├── ThemeContext.js
│   │   ├── ThemeProvider.js
│   │   └── useTheme.js
│   └── index.js
├── hooks/
│   ├── useLocalStorage.js
│   └── useAsync.js
├── components/
├── App.js
└── index.js
```

### Advanced Structure

```
src/
├── contexts/
│   ├── auth/
│   │   ├── AuthContext.tsx
│   │   ├── AuthProvider.tsx
│   │   ├── authReducer.ts
│   │   ├── authActions.ts
│   │   ├── authTypes.ts
│   │   ├── useAuth.ts
│   │   └── __tests__/
│   │       ├── AuthProvider.test.tsx
│   │       └── useAuth.test.ts
│   ├── cart/
│   │   ├── CartContext.tsx
│   │   ├── CartProvider.tsx
│   │   ├── cartReducer.ts
│   │   ├── cartMiddleware.ts
│   │   ├── cartSelectors.ts
│   │   ├── useCart.ts
│   │   └── __tests__/
│   ├── shared/
│   │   ├── createGenericContext.ts
│   │   ├── withProvider.tsx
│   │   └── contextUtils.ts
│   └── index.ts
├── providers/
│   ├── AppProviders.tsx
│   └── ContextRegistry.tsx
├── hooks/
│   ├── useContextSelector.ts
│   ├── useOptimizedContext.ts
│   └── usePersistedContext.ts
├── middleware/
│   ├── logger.ts
│   ├── analytics.ts
│   └── persistence.ts
├── utils/
│   ├── storage.ts
│   └── deepEqual.ts
├── types/
│   └── contexts.ts
└── components/
```

### Enterprise/Module Federation Structure

```
src/
├── core/
│   ├── contexts/
│   │   ├── registry/
│   │   │   ├── ContextRegistry.ts
│   │   │   ├── DynamicProvider.tsx
│   │   │   └── types.ts
│   │   ├── base/
│   │   │   ├── BaseContext.tsx
│   │   │   ├── createContext.ts
│   │   │   └── contextFactory.ts
│   │   └── plugins/
│   │       ├── PluginSystem.ts
│   │       └── PluginLoader.tsx
├── modules/
│   ├── auth/
│   │   ├── contexts/
│   │   ├── components/
│   │   └── index.ts
│   ├── analytics/
│   │   ├── contexts/
│   │   ├── middleware/
│   │   └── index.ts
│   └── feature-flags/
│       ├── contexts/
│       └── index.ts
├── shared/
│   ├── hooks/
│   │   ├── useContextRegistry.ts
│   │   ├── useRegisterContext.ts
│   │   └── useDynamicContext.ts
│   ├── utils/
│   │   ├── contextComposer.ts
│   │   ├── middleware/
│   │   │   ├── compose.ts
│   │   │   ├── logger.ts
│   │   │   ├── persistence.ts
│   │   │   └── timeTravelDebugger.ts
│   │   └── testing/
│   │       ├── mockContext.ts
│   │       └── renderWithProviders.tsx
│   └── types/
│       ├── context.d.ts
│       └── middleware.d.ts
└── config/
    ├── contexts.config.ts
    └── providers.config.ts
```

---

## Best Practices

### 1. Context Naming Conventions

- Use descriptive names: `AuthContext`, not `Context1`
- Custom hooks: `useAuth`, `useTheme`, `useCart`
- Providers: `AuthProvider`, `ThemeProvider`

### 2. Error Handling

```jsx
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
```

### 3. Performance Optimization

- Split contexts by update frequency
- Use `React.memo` for consumer components
- Memoize context values with `useMemo`
- Memoize callbacks with `useCallback`

### 4. Type Safety (TypeScript)

```typescript
interface AuthContextType {
  user: User | null;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
```

### 5. Testing Best Practices

- Create custom render functions with providers
- Test context logic separately from components
- Mock context values for unit tests
- Test provider composition

### 6. Documentation

- Document context shape and available methods
- Provide usage examples
- Document performance implications
- List all exported hooks and utilities

### 7. Security

- Never store sensitive data in context without encryption
- Validate data before updating context
- Implement proper authorization checks
- Clear sensitive context on logout

---

**Document Version:** 1.0  
**Last Updated:** 2024  
**Author:** Senior React Developer  
**Experience Level:** Covers Basic to Super Advanced
