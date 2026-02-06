# React Hooks - Complete Guide

## Table of Contents

- [Basic Hooks](#basic-hooks)
- [Additional Hooks](#additional-hooks)
- [Custom Hooks](#custom-hooks)
- [Advanced Hook Patterns](#advanced-hook-patterns)
- [Performance Optimization Hooks](#performance-optimization-hooks)
- [Super Advanced Hooks](#super-advanced-hooks)
- [Real-Time Scenarios](#real-time-scenarios)
- [File and Folder Structure](#file-and-folder-structure)
- [Best Practices](#best-practices)

---

## Basic Hooks

### Q1: What is useState and how does it work?

**Answer:** useState is a Hook that lets you add state to functional components. It returns an array with two elements: the current state value and a function to update it. The state persists between re-renders.

**Example:** Managing a counter that increments when a button is clicked.

**Code Snippet:**

```jsx
import React, { useState } from "react";

function Counter() {
  // Declare state variable 'count' with initial value 0
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default Counter;
```

---

### Q2: What is useEffect and when should you use it?

**Answer:** useEffect is a Hook for performing side effects in functional components. It runs after every render by default, but you can control when it runs using dependencies. Common uses include data fetching, subscriptions, and manual DOM manipulation.

**Example:** Fetching user data when component mounts and cleaning up on unmount.

**Code Snippet:**

```jsx
import React, { useState, useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This runs after component mounts and when userId changes
    setLoading(true);

    fetch(`/api/users/${userId}`)
      .then((response) => response.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });

    // Cleanup function (optional)
    return () => {
      console.log("Cleanup on unmount or before re-running effect");
    };
  }, [userId]); // Dependency array - effect runs when userId changes

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>No user found</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}

export default UserProfile;
```

---

### Q3: What is useContext and how does it simplify prop drilling?

**Answer:** useContext is a Hook that lets you subscribe to React context without introducing nesting. It accepts a context object and returns the current context value, eliminating the need to pass props through multiple component levels.

**Example:** Accessing theme data from any component without prop drilling.

**Code Snippet:**

```jsx
import React, { createContext, useContext, useState } from "react";

// Create context
const ThemeContext = createContext();

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Component using context
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#333" : "#fff",
      }}
    >
      Toggle Theme (Current: {theme})
    </button>
  );
}

// App
function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>My App</h1>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}

export default App;
```

---

### Q4: What is useRef and what are its use cases?

**Answer:** useRef returns a mutable ref object whose .current property is initialized to the passed argument. The ref object persists for the full lifetime of the component and doesn't cause re-renders when updated. Used for accessing DOM elements and storing mutable values.

**Example:** Focusing an input field and tracking previous state values.

**Code Snippet:**

```jsx
import React, { useRef, useState, useEffect } from "react";

function SearchInput() {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  const previousQuery = useRef("");

  useEffect(() => {
    // Focus input on mount
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    // Track render count (doesn't cause re-render)
    renderCount.current += 1;
    console.log(`Component rendered ${renderCount.current} times`);

    // Store previous value
    previousQuery.current = query;
  });

  const handleClear = () => {
    setQuery("");
    inputRef.current.focus();
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <button onClick={handleClear}>Clear</button>
      <p>Current: {query}</p>
      <p>Previous: {previousQuery.current}</p>
      <p>Renders: {renderCount.current}</p>
    </div>
  );
}

export default SearchInput;
```

---

### Q5: What is useReducer and when should you use it over useState?

**Answer:** useReducer is an alternative to useState for managing complex state logic. It accepts a reducer function and initial state, returning current state and a dispatch function. Best used when state updates involve complex logic or multiple sub-values.

**Example:** Managing a todo list with multiple actions (add, toggle, delete).

**Code Snippet:**

```jsx
import React, { useReducer, useState } from "react";

// Reducer function
function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];

    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo,
      );

    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    case "CLEAR_COMPLETED":
      return state.filter((todo) => !todo.completed);

    default:
      return state;
  }
}

function TodoList() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      dispatch({ type: "ADD_TODO", payload: input });
      setInput("");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add todo..."
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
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

      <button onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}>
        Clear Completed
      </button>
    </div>
  );
}

export default TodoList;
```

---

## Additional Hooks

### Q6: What is useCallback and how does it optimize performance?

**Answer:** useCallback returns a memoized version of the callback function that only changes if dependencies change. It prevents unnecessary re-creation of functions, which is useful when passing callbacks to optimized child components that rely on reference equality.

**Example:** Optimizing a list component by preventing unnecessary re-renders of child items.

**Code Snippet:**

```jsx
import React, { useState, useCallback, memo } from "react";

// Child component wrapped with memo
const ListItem = memo(({ item, onDelete }) => {
  console.log(`Rendering item: ${item.id}`);

  return (
    <li>
      {item.name}
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
});

function OptimizedList() {
  const [items, setItems] = useState([
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" },
  ]);
  const [count, setCount] = useState(0);

  // Without useCallback, this function is recreated on every render
  // causing ListItem to re-render even when items haven't changed
  const handleDelete = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []); // Dependencies array is empty, so function never changes

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Re-render Parent (Count: {count})
      </button>

      <ul>
        {items.map((item) => (
          <ListItem key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}

export default OptimizedList;
```

---

### Q7: What is useMemo and when should you use it?

**Answer:** useMemo returns a memoized value that only recomputes when dependencies change. It's used to optimize expensive calculations by caching results. Use it for computationally expensive operations or when creating objects/arrays that should maintain referential equality.

**Example:** Caching an expensive filtering operation on a large dataset.

**Code Snippet:**

```jsx
import React, { useState, useMemo } from "react";

function ExpensiveList({ items }) {
  const [filter, setFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [renderCount, setRenderCount] = useState(0);

  // Expensive computation - only runs when items, filter, or sortOrder change
  const processedItems = useMemo(() => {
    console.log("Processing items...");

    // Filter items
    let filtered = items.filter((item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()),
    );

    // Sort items
    filtered.sort((a, b) => {
      if (sortOrder === "asc") {
        return a.name.localeCompare(b.name);
      }
      return b.name.localeCompare(a.name);
    });

    // Simulate expensive operation
    for (let i = 0; i < 1000000; i++) {
      Math.sqrt(i);
    }

    return filtered;
  }, [items, filter, sortOrder]);

  // This doesn't trigger processedItems recalculation
  const handleRerender = () => {
    setRenderCount((prev) => prev + 1);
  };

  return (
    <div>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter items..."
      />

      <button
        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
      >
        Sort: {sortOrder}
      </button>

      <button onClick={handleRerender}>Re-render (Count: {renderCount})</button>

      <ul>
        {processedItems.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>

      <p>
        Showing {processedItems.length} of {items.length} items
      </p>
    </div>
  );
}

export default ExpensiveList;
```

---

### Q8: What is useLayoutEffect and how is it different from useEffect?

**Answer:** useLayoutEffect fires synchronously after all DOM mutations but before the browser paints, while useEffect fires after paint. Use useLayoutEffect when you need to read layout from the DOM and synchronously re-render, preventing visual flicker.

**Example:** Measuring DOM elements and adjusting layout before paint to prevent flicker.

**Code Snippet:**

```jsx
import React, { useState, useLayoutEffect, useRef } from "react";

function TooltipWithMeasurement() {
  const [tooltip, setTooltip] = useState({ show: false, position: "bottom" });
  const buttonRef = useRef(null);
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    if (tooltip.show && buttonRef.current && tooltipRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();

      // Calculate if tooltip fits below button
      const spaceBelow = window.innerHeight - buttonRect.bottom;
      const spaceAbove = buttonRect.top;

      // Adjust position BEFORE browser paints (no flicker)
      if (spaceBelow < tooltipRect.height && spaceAbove > tooltipRect.height) {
        setTooltip((prev) => ({ ...prev, position: "top" }));
      } else {
        setTooltip((prev) => ({ ...prev, position: "bottom" }));
      }
    }
  }, [tooltip.show]);

  return (
    <div style={{ padding: "100px" }}>
      <button
        ref={buttonRef}
        onClick={() => setTooltip((prev) => ({ ...prev, show: !prev.show }))}
      >
        Show Tooltip
      </button>

      {tooltip.show && (
        <div
          ref={tooltipRef}
          style={{
            position: "absolute",
            background: "#333",
            color: "#fff",
            padding: "8px",
            borderRadius: "4px",
            [tooltip.position === "top" ? "bottom" : "top"]: "100%",
            marginTop: tooltip.position === "bottom" ? "8px" : "0",
            marginBottom: tooltip.position === "top" ? "8px" : "0",
          }}
        >
          This is a tooltip positioned {tooltip.position}
        </div>
      )}
    </div>
  );
}

export default TooltipWithMeasurement;
```

---

### Q9: What is useImperativeHandle and when do you use it?

**Answer:** useImperativeHandle customizes the instance value exposed to parent components when using ref. It's used with forwardRef to expose specific methods or properties to parent components while keeping internal implementation hidden.

**Example:** Creating a custom input component with exposed focus and clear methods.

**Code Snippet:**

```jsx
import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
} from "react";

// Child component with exposed methods
const CustomInput = forwardRef((props, ref) => {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  // Expose only specific methods to parent
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      setValue("");
      inputRef.current.focus();
    },
    getValue: () => {
      return value;
    },
    setValue: (newValue) => {
      setValue(newValue);
    },
  }));

  return (
    <input
      ref={inputRef}
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={props.placeholder}
    />
  );
});

// Parent component
function Form() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.getValue();
    const email = emailRef.current.getValue();

    console.log("Form data:", { name, email });

    // Clear both inputs
    nameRef.current.clear();
    emailRef.current.clear();
  };

  const handleFocusName = () => {
    nameRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <CustomInput ref={nameRef} placeholder="Enter name" />
      </div>

      <div>
        <label>Email:</label>
        <CustomInput ref={emailRef} placeholder="Enter email" />
      </div>

      <button type="submit">Submit</button>
      <button type="button" onClick={handleFocusName}>
        Focus Name Input
      </button>
    </form>
  );
}

export default Form;
```

---

### Q10: What is useDebugValue and how does it help with debugging?

**Answer:** useDebugValue is used to display a label for custom hooks in React DevTools. It helps developers understand what's happening inside custom hooks during debugging, showing formatted values in the DevTools inspector.

**Example:** Adding debug labels to a custom hook for better DevTools visibility.

**Code Snippet:**

```jsx
import React, { useState, useEffect, useDebugValue } from "react";

// Custom hook with debug value
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Show status in DevTools
  useDebugValue(isOnline ? "Online" : "Offline");

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

// Custom hook with formatted debug value
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Format debug value for better readability
  useDebugValue(
    loading
      ? "Loading..."
      : data
        ? `Data: ${JSON.stringify(data).slice(0, 50)}...`
        : "No data",
    // Second parameter is formatter function (only called when DevTools is open)
    (value) => `Fetch Status: ${value}`,
  );

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
}

// Usage component
function StatusDisplay() {
  const isOnline = useOnlineStatus();
  const { data, loading } = useFetch("/api/user");

  return (
    <div>
      <p>Connection: {isOnline ? "🟢 Online" : "🔴 Offline"}</p>
      <p>Data: {loading ? "Loading..." : JSON.stringify(data)}</p>
      {/* Open React DevTools to see debug values */}
    </div>
  );
}

export default StatusDisplay;
```

---

## Custom Hooks

### Q11: How do you create a custom hook for form handling?

**Answer:** Custom hooks encapsulate reusable logic. A form handling hook manages input state, validation, submission, and error handling, making forms easier to implement and maintain across components.

**Example:** Creating a reusable form hook with validation and submission handling.

**Code Snippet:**

```jsx
import { useState, useCallback } from "react";

function useForm(initialValues, onSubmit, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }, []);

  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));

      if (validate) {
        const validationErrors = validate(values);
        setErrors(validationErrors);
      }
    },
    [values, validate],
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // Mark all fields as touched
      const allTouched = Object.keys(values).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {});
      setTouched(allTouched);

      // Validate
      if (validate) {
        const validationErrors = validate(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
          return;
        }
      }

      // Submit
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } catch (error) {
        console.error("Submit error:", error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validate, onSubmit],
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  };
}

// Usage
function LoginForm() {
  const initialValues = {
    email: "",
    password: "",
    rememberMe: false,
  };

  const validate = (values) => {
    const errors = {};

    if (!values.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = "Email is invalid";
    }

    if (!values.password) {
      errors.password = "Password is required";
    } else if (values.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    return errors;
  };

  const handleSubmit = async (values) => {
    console.log("Submitting:", values);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert("Login successful!");
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit: onSubmit,
    reset,
  } = useForm(initialValues, handleSubmit, validate);

  return (
    <form onSubmit={onSubmit}>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.email && errors.email && (
          <span style={{ color: "red" }}>{errors.email}</span>
        )}
      </div>

      <div>
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.password && errors.password && (
          <span style={{ color: "red" }}>{errors.password}</span>
        )}
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="rememberMe"
            checked={values.rememberMe}
            onChange={handleChange}
          />
          Remember me
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Login"}
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </form>
  );
}

export default LoginForm;
```

---

### Q12: How do you create a custom hook for localStorage?

**Answer:** A localStorage hook synchronizes state with browser storage, persisting data across sessions and providing automatic serialization/deserialization with error handling.

**Example:** Creating a hook that persists and syncs state with localStorage.

**Code Snippet:**

```jsx
import { useState, useEffect, useCallback } from "react";

function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return initialValue;
    }
  });

  // Update localStorage when value changes
  const setValue = useCallback(
    (value) => {
      try {
        // Allow value to be a function (like useState)
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));

        // Dispatch custom event for cross-tab sync
        window.dispatchEvent(new Event("local-storage"));
      } catch (error) {
        console.error("Error writing to localStorage:", error);
      }
    },
    [key, storedValue],
  );

  // Remove item from localStorage
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
      window.dispatchEvent(new Event("local-storage"));
    } catch (error) {
      console.error("Error removing from localStorage:", error);
    }
  }, [key, initialValue]);

  // Listen for changes in other tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error("Error parsing storage event:", error);
        }
      }
    };

    // Listen to custom event for same-tab updates
    const handleLocalStorageEvent = () => {
      try {
        const item = window.localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        }
      } catch (error) {
        console.error("Error in local storage event handler:", error);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("local-storage", handleLocalStorageEvent);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("local-storage", handleLocalStorageEvent);
    };
  }, [key]);

  return [storedValue, setValue, removeValue];
}

// Usage Example
function UserPreferences() {
  const [theme, setTheme, removeTheme] = useLocalStorage("theme", "light");
  const [fontSize, setFontSize] = useLocalStorage("fontSize", 16);
  const [notifications, setNotifications] = useLocalStorage("notifications", {
    email: true,
    push: false,
    sms: false,
  });

  return (
    <div>
      <h2>User Preferences</h2>

      <div>
        <h3>Theme</h3>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="auto">Auto</option>
        </select>
        <button onClick={removeTheme}>Reset Theme</button>
      </div>

      <div>
        <h3>Font Size</h3>
        <input
          type="range"
          min="12"
          max="24"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
        />
        <span>{fontSize}px</span>
      </div>

      <div>
        <h3>Notifications</h3>
        <label>
          <input
            type="checkbox"
            checked={notifications.email}
            onChange={(e) =>
              setNotifications((prev) => ({
                ...prev,
                email: e.target.checked,
              }))
            }
          />
          Email
        </label>

        <label>
          <input
            type="checkbox"
            checked={notifications.push}
            onChange={(e) =>
              setNotifications((prev) => ({
                ...prev,
                push: e.target.checked,
              }))
            }
          />
          Push
        </label>
      </div>
    </div>
  );
}

export default UserPreferences;
```

---

### Q13: How do you create a custom hook for API calls?

**Answer:** An API hook encapsulates data fetching logic, manages loading/error states, handles caching, and provides retry mechanisms for robust data fetching across components.

**Example:** Creating a versatile fetch hook with caching, retry, and abort functionality.

**Code Snippet:**

```jsx
import { useState, useEffect, useCallback, useRef } from "react";

function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const optionsRef = useRef(options);
  const abortControllerRef = useRef(null);

  // Cache for storing responses
  const cache = useRef({});

  const fetchData = useCallback(
    async (retryCount = 0) => {
      // Check cache first
      if (cache.current[url]) {
        setData(cache.current[url]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Create new abort controller
        abortControllerRef.current = new AbortController();

        const response = await fetch(url, {
          ...optionsRef.current,
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        // Store in cache
        cache.current[url] = result;

        setData(result);
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("Fetch aborted");
          return;
        }

        // Retry logic
        const maxRetries = options.retries || 0;
        if (retryCount < maxRetries) {
          console.log(`Retrying... (${retryCount + 1}/${maxRetries})`);
          setTimeout(
            () => {
              fetchData(retryCount + 1);
            },
            1000 * (retryCount + 1),
          ); // Exponential backoff
          return;
        }

        setError(err.message);
        setLoading(false);
      }
    },
    [url, options.retries],
  );

  useEffect(() => {
    fetchData();

    // Cleanup: abort fetch on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData]);

  const refetch = useCallback(() => {
    // Clear cache for this URL
    delete cache.current[url];
    fetchData();
  }, [url, fetchData]);

  const mutate = useCallback(
    (newData) => {
      cache.current[url] = newData;
      setData(newData);
    },
    [url],
  );

  return {
    data,
    loading,
    error,
    refetch,
    mutate,
  };
}

// Usage Example
function UserList() {
  const {
    data: users,
    loading,
    error,
    refetch,
  } = useFetch("/api/users", {
    retries: 3,
  });

  if (loading) return <div>Loading users...</div>;
  if (error)
    return (
      <div>
        Error: {error} <button onClick={refetch}>Retry</button>
      </div>
    );

  return (
    <div>
      <button onClick={refetch}>Refresh Users</button>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Advanced usage with mutation
function UserProfile({ userId }) {
  const {
    data: user,
    loading,
    error,
    mutate,
  } = useFetch(`/api/users/${userId}`);

  const handleUpdate = async (updates) => {
    // Optimistically update UI
    mutate({ ...user, ...updates });

    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      const updatedUser = await response.json();
      mutate(updatedUser);
    } catch (err) {
      // Revert on error
      console.error("Update failed:", err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <button onClick={() => handleUpdate({ name: "New Name" })}>
        Update Name
      </button>
    </div>
  );
}

export default UserList;
```

---

### Q14: How do you create a custom hook for debouncing?

**Answer:** A debounce hook delays the execution of a function until after a specified delay has passed since the last time it was invoked. Useful for search inputs, API calls, and resize handlers to improve performance.

**Example:** Creating a debounce hook for search functionality with cleanup.

**Code Snippet:**

```jsx
import { useState, useEffect, useRef } from "react";

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set up timeout to update debounced value
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancel timeout if value changes before delay
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Alternative: debounce a callback function
function useDebouncedCallback(callback, delay = 500) {
  const timeoutRef = useRef(null);
  const callbackRef = useRef(callback);

  // Update callback ref when it changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debouncedCallback = useRef((...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      callbackRef.current(...args);
    }, delay);
  }).current;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedCallback;
}

// Usage Example 1: Debounced Value
function SearchWithDebouncedValue() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setSearching(true);

      // Simulate API call
      fetch(`/api/search?q=${debouncedSearchTerm}`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data);
          setSearching(false);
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

      {searching && <p>Searching...</p>}

      <ul>
        {results.map((result) => (
          <li key={result.id}>{result.title}</li>
        ))}
      </ul>

      <p>
        Typed: "{searchTerm}" | Searching for: "{debouncedSearchTerm}"
      </p>
    </div>
  );
}

// Usage Example 2: Debounced Callback
function WindowResizeTracker() {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [resizeCount, setResizeCount] = useState(0);

  // This callback will only fire 500ms after user stops resizing
  const handleResize = useDebouncedCallback(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
    setResizeCount((prev) => prev + 1);
  }, 500);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  return (
    <div>
      <h3>Window Dimensions (Debounced)</h3>
      <p>Width: {dimensions.width}px</p>
      <p>Height: {dimensions.height}px</p>
      <p>Resize events captured: {resizeCount}</p>
      <p style={{ fontSize: "12px", color: "#666" }}>
        Try resizing the window - dimensions update 500ms after you stop
      </p>
    </div>
  );
}

export default SearchWithDebouncedValue;
```

---

### Q15: How do you create a custom hook for previous value tracking?

**Answer:** A previous value hook stores the previous value of a state or prop, useful for comparing current and previous values, animations, or conditional rendering based on value changes.

**Example:** Tracking previous values and detecting changes for conditional logic.

**Code Snippet:**

```jsx
import { useRef, useEffect } from "react";

function usePrevious(value) {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

// Advanced version with custom comparison
function usePreviousWithComparison(value, compareFn) {
  const ref = useRef();
  const hasChangedRef = useRef(false);

  useEffect(() => {
    const hasChanged = compareFn
      ? !compareFn(ref.current, value)
      : ref.current !== value;

    hasChangedRef.current = hasChanged;
    ref.current = value;
  }, [value, compareFn]);

  return {
    previous: ref.current,
    hasChanged: hasChangedRef.current,
  };
}

// Usage Example 1: Simple counter with previous value
function Counter() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  const difference = count - (previousCount || 0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <p>Previous: {previousCount}</p>
      <p>
        Change: {difference > 0 ? "+" : ""}
        {difference}
        {difference > 0 ? " ⬆️" : difference < 0 ? " ⬇️" : " ➡️"}
      </p>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

// Usage Example 2: Form field validation with change detection
function FormField({ value, onChange }) {
  const { previous, hasChanged } = usePreviousWithComparison(value);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (hasChanged && value.length > 0 && value.length < 3) {
      setValidationError("Value must be at least 3 characters");
    } else {
      setValidationError("");
    }
  }, [value, hasChanged]);

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ borderColor: validationError ? "red" : "inherit" }}
      />
      {hasChanged && <span style={{ color: "blue" }}> (Changed)</span>}
      {validationError && <p style={{ color: "red" }}>{validationError}</p>}
      <p>Previous value: {previous || "None"}</p>
    </div>
  );
}

// Usage Example 3: Animated counter with direction
function AnimatedScore() {
  const [score, setScore] = useState(100);
  const previousScore = usePrevious(score);
  const [animationClass, setAnimationClass] = useState("");

  useEffect(() => {
    if (previousScore !== undefined) {
      if (score > previousScore) {
        setAnimationClass("score-up");
      } else if (score < previousScore) {
        setAnimationClass("score-down");
      }

      const timer = setTimeout(() => setAnimationClass(""), 500);
      return () => clearTimeout(timer);
    }
  }, [score, previousScore]);

  return (
    <div>
      <h2
        className={animationClass}
        style={{
          transition: "all 0.3s ease",
          color:
            animationClass === "score-up"
              ? "green"
              : animationClass === "score-down"
                ? "red"
                : "black",
        }}
      >
        Score: {score}
      </h2>

      <button onClick={() => setScore(score + 10)}>+10</button>
      <button onClick={() => setScore(score - 10)}>-10</button>
      <button onClick={() => setScore(Math.floor(Math.random() * 200))}>
        Random
      </button>
    </div>
  );
}

export default Counter;
```

---

## Advanced Hook Patterns

### Q16: How do you implement useReducer with middleware?

**Answer:** Adding middleware to useReducer enables logging, async actions, and side effects management similar to Redux middleware. This pattern provides powerful state management capabilities while maintaining React's simplicity.

**Example:** Creating a reducer with logging and async middleware for complex state management.

**Code Snippet:**

```jsx
import { useReducer, useCallback, useRef, useEffect } from "react";

// Middleware functions
const loggerMiddleware = (reducer) => (state, action) => {
  console.group(action.type);
  console.log("Previous State:", state);
  console.log("Action:", action);
  const newState = reducer(state, action);
  console.log("Next State:", newState);
  console.groupEnd();
  return newState;
};

const thunkMiddleware = (reducer, dispatch) => (state, action) => {
  if (typeof action === "function") {
    return action(dispatch, () => state);
  }
  return reducer(state, action);
};

// Compose middleware
function composeMiddleware(...middlewares) {
  return (reducer) => {
    return middlewares.reduceRight((acc, middleware) => {
      return middleware(acc);
    }, reducer);
  };
}

// Enhanced useReducer with middleware
function useReducerWithMiddleware(reducer, initialState, middlewares = []) {
  const middlewareRef = useRef(middlewares);

  // Create enhanced reducer with middleware
  const enhancedReducer = useCallback(
    (state, action) => {
      const composedReducer = composeMiddleware(...middlewareRef.current)(
        reducer,
      );
      return composedReducer(state, action);
    },
    [reducer],
  );

  const [state, dispatch] = useReducer(enhancedReducer, initialState);

  // Enhanced dispatch for async actions
  const enhancedDispatch = useCallback(
    (action) => {
      if (typeof action === "function") {
        return action(enhancedDispatch, () => state);
      }
      return dispatch(action);
    },
    [dispatch, state],
  );

  return [state, enhancedDispatch];
}

// Reducer
const initialState = {
  user: null,
  loading: false,
  error: null,
  posts: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, loading: true, error: null };

    case "LOGIN_SUCCESS":
      return { ...state, loading: false, user: action.payload };

    case "LOGIN_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "FETCH_POSTS_SUCCESS":
      return { ...state, posts: action.payload };

    case "LOGOUT":
      return { ...state, user: null, posts: [] };

    default:
      return state;
  }
}

// Async action creators (thunks)
const loginUser = (credentials) => async (dispatch, getState) => {
  dispatch({ type: "LOGIN_START" });

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) throw new Error("Login failed");

    const user = await response.json();
    dispatch({ type: "LOGIN_SUCCESS", payload: user });

    // Chain another async action
    dispatch(fetchUserPosts(user.id));
  } catch (error) {
    dispatch({ type: "LOGIN_ERROR", payload: error.message });
  }
};

const fetchUserPosts = (userId) => async (dispatch) => {
  try {
    const response = await fetch(`/api/users/${userId}/posts`);
    const posts = await response.json();
    dispatch({ type: "FETCH_POSTS_SUCCESS", payload: posts });
  } catch (error) {
    console.error("Failed to fetch posts:", error);
  }
};

// Usage Component
function App() {
  const [state, dispatch] = useReducerWithMiddleware(appReducer, initialState, [
    loggerMiddleware,
  ]);

  const handleLogin = () => {
    // Dispatch async action
    dispatch(loginUser({ email: "user@example.com", password: "password" }));
  };

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <div>
      {state.loading && <p>Loading...</p>}
      {state.error && <p>Error: {state.error}</p>}

      {state.user ? (
        <div>
          <h2>Welcome, {state.user.name}!</h2>
          <button onClick={handleLogout}>Logout</button>

          <h3>Your Posts:</h3>
          <ul>
            {state.posts.map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        </div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}

export default App;
```

---

### Q17: How do you implement a custom hook for intersection observer?

**Answer:** The Intersection Observer API hook enables lazy loading, infinite scrolling, and visibility tracking by detecting when elements enter or leave the viewport efficiently without scroll event listeners.

**Example:** Creating a reusable intersection observer hook for lazy loading and infinite scroll.

**Code Snippet:**

```jsx
import { useState, useEffect, useRef, useCallback } from "react";

function useIntersectionObserver(options = {}) {
  const {
    threshold = 0,
    root = null,
    rootMargin = "0px",
    freezeOnceVisible = false,
  } = options;

  const [entry, setEntry] = useState(null);
  const [node, setNode] = useState(null);

  const observer = useRef(null);

  const frozen = entry?.isIntersecting && freezeOnceVisible;

  useEffect(() => {
    // Cleanup previous observer
    if (observer.current) {
      observer.current.disconnect();
      observer.current = null;
    }

    // Don't observe if frozen
    if (frozen) return;

    // No node to observe
    if (!node) return;

    // Create observer
    observer.current = new IntersectionObserver(([entry]) => setEntry(entry), {
      threshold,
      root,
      rootMargin,
    });

    // Start observing
    observer.current.observe(node);

    // Cleanup
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [node, threshold, root, rootMargin, frozen]);

  return [setNode, entry];
}

// Usage Example 1: Lazy Loading Images
function LazyImage({ src, alt, placeholder }) {
  const [ref, entry] = useIntersectionObserver({
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  const isVisible = entry?.isIntersecting;

  return (
    <div ref={ref} style={{ minHeight: "200px", background: "#f0f0f0" }}>
      {isVisible ? (
        <img src={src} alt={alt} style={{ width: "100%" }} />
      ) : (
        <div style={{ padding: "20px" }}>{placeholder || "Loading..."}</div>
      )}
    </div>
  );
}

// Usage Example 2: Infinite Scroll
function InfiniteScrollList() {
  const [items, setItems] = useState(
    Array.from({ length: 20 }, (_, i) => i + 1),
  );
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [sentinelRef, entry] = useIntersectionObserver({
    threshold: 0.5,
  });

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setItems((prev) => {
      const newItems = Array.from(
        { length: 20 },
        (_, i) => prev.length + i + 1,
      );
      return [...prev, ...newItems];
    });

    setLoading(false);

    // Stop after 100 items
    if (items.length >= 100) {
      setHasMore(false);
    }
  }, [loading, hasMore, items.length]);

  useEffect(() => {
    if (entry?.isIntersecting) {
      loadMore();
    }
  }, [entry, loadMore]);

  return (
    <div>
      <h2>Infinite Scroll List</h2>

      <ul>
        {items.map((item) => (
          <li
            key={item}
            style={{ padding: "20px", borderBottom: "1px solid #ccc" }}
          >
            Item #{item}
          </li>
        ))}
      </ul>

      {hasMore && (
        <div ref={sentinelRef} style={{ padding: "20px", textAlign: "center" }}>
          {loading ? "Loading more items..." : "Scroll for more"}
        </div>
      )}

      {!hasMore && <p style={{ textAlign: "center" }}>No more items</p>}
    </div>
  );
}

// Usage Example 3: Fade-in Animation on Scroll
function AnimatedSection({ children }) {
  const [ref, entry] = useIntersectionObserver({
    threshold: 0.2,
    freezeOnceVisible: true,
  });

  const isVisible = entry?.isIntersecting;

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(50px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
        padding: "40px",
        margin: "20px 0",
        background: "#f9f9f9",
      }}
    >
      {children}
    </div>
  );
}

// Usage Example 4: Viewport Tracking
function ViewportTracker() {
  const [ref, entry] = useIntersectionObserver({
    threshold: [0, 0.25, 0.5, 0.75, 1],
  });

  const visibilityPercentage = entry
    ? Math.round(entry.intersectionRatio * 100)
    : 0;

  return (
    <div
      ref={ref}
      style={{
        height: "400px",
        background: `rgba(0, 128, 255, ${visibilityPercentage / 100})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontSize: "24px",
      }}
    >
      Visible: {visibilityPercentage}%
    </div>
  );
}

export default InfiniteScrollList;
```

---

### Q18: How do you create a custom hook for window event listeners?

**Answer:** A window event listener hook manages event subscriptions with automatic cleanup, preventing memory leaks and simplifying event handling for resize, scroll, keyboard events, and more.

**Example:** Creating hooks for common window events with cleanup and throttling.

**Code Snippet:**

```jsx
import { useEffect, useCallback, useRef } from "react";

// Generic window event listener hook
function useEventListener(eventName, handler, element = window, options = {}) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const isSupported = element && element.addEventListener;
    if (!isSupported) return;

    const eventListener = (event) => savedHandler.current(event);

    element.addEventListener(eventName, eventListener, options);

    return () => {
      element.removeEventListener(eventName, eventListener, options);
    };
  }, [eventName, element, options]);
}

// Hook for window resize with throttling
function useWindowSize(throttleMs = 100) {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const timeoutRef = useRef(null);

  const handleResize = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }, throttleMs);
  }, [throttleMs]);

  useEventListener("resize", handleResize);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return size;
}

// Hook for scroll position
function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState({
    x: window.pageXOffset,
    y: window.pageYOffset,
  });

  const handleScroll = useCallback(() => {
    setScrollPosition({
      x: window.pageXOffset,
      y: window.pageYOffset,
    });
  }, []);

  useEventListener("scroll", handleScroll);

  return scrollPosition;
}

// Hook for keyboard shortcuts
function useKeyPress(targetKey, callback, options = {}) {
  const { ctrl = false, shift = false, alt = false } = options;

  const handleKeyPress = useCallback(
    (event) => {
      const keyMatch = event.key === targetKey;
      const ctrlMatch = ctrl
        ? event.ctrlKey || event.metaKey
        : !event.ctrlKey && !event.metaKey;
      const shiftMatch = shift ? event.shiftKey : !event.shiftKey;
      const altMatch = alt ? event.altKey : !event.altKey;

      if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
        event.preventDefault();
        callback(event);
      }
    },
    [targetKey, ctrl, shift, alt, callback],
  );

  useEventListener("keydown", handleKeyPress);
}

// Hook for detecting online/offline status
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const handleOnline = useCallback(() => setIsOnline(true), []);
  const handleOffline = useCallback(() => setIsOnline(false), []);

  useEventListener("online", handleOnline);
  useEventListener("offline", handleOffline);

  return isOnline;
}

// Hook for media queries
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const handleChange = (event) => {
      setMatches(event.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, [query]);

  return matches;
}

// Usage Examples
function WindowEventDemo() {
  const size = useWindowSize(200);
  const scroll = useScrollPosition();
  const isOnline = useOnlineStatus();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isDarkMode = useMediaQuery("(prefers-color-scheme: dark)");

  // Keyboard shortcuts
  useKeyPress("s", () => alert("Save triggered!"), { ctrl: true });
  useKeyPress("Escape", () => console.log("Escape pressed"));

  // Click outside handler
  const modalRef = useRef(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(false);
      }
    };

    if (showModal) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showModal]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Window Event Listeners Demo</h2>

      <div style={{ marginBottom: "20px" }}>
        <h3>Window Size</h3>
        <p>Width: {size.width}px</p>
        <p>Height: {size.height}px</p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>Scroll Position</h3>
        <p>X: {scroll.x}px</p>
        <p>Y: {scroll.y}px</p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>Status</h3>
        <p>Online: {isOnline ? "🟢 Yes" : "🔴 No"}</p>
        <p>Device: {isMobile ? "📱 Mobile" : "🖥️ Desktop"}</p>
        <p>Theme: {isDarkMode ? "🌙 Dark" : "☀️ Light"}</p>
      </div>

      <div>
        <h3>Keyboard Shortcuts</h3>
        <p>Press Ctrl+S to trigger save alert</p>
        <p>Press Escape to log to console</p>
      </div>

      <button onClick={() => setShowModal(true)}>Open Modal</button>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            ref={modalRef}
            style={{
              background: "white",
              padding: "40px",
              borderRadius: "8px",
            }}
          >
            <h3>Click outside to close</h3>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Add content to enable scrolling */}
      <div
        style={{
          height: "2000px",
          background: "linear-gradient(#f0f0f0, #fff)",
        }}
      >
        Scroll down...
      </div>
    </div>
  );
}

export default WindowEventDemo;
```

---

### Q19: How do you create a custom hook for complex async state management?

**Answer:** Advanced async state management hooks handle loading states, error handling, request cancellation, retry logic, and caching for robust data fetching patterns in complex applications.

**Example:** Creating a comprehensive async hook with all advanced features.

**Code Snippet:**

```jsx
import { useState, useEffect, useCallback, useRef } from "react";

function useAsync(asyncFunction, options = {}) {
  const {
    immediate = true,
    onSuccess,
    onError,
    retries = 0,
    retryDelay = 1000,
    cacheTime = 5 * 60 * 1000, // 5 minutes
    staleTime = 0,
  } = options;

  const [state, setState] = useState({
    data: null,
    loading: immediate,
    error: null,
  });

  const [retryCount, setRetryCount] = useState(0);

  const abortControllerRef = useRef(null);
  const cacheRef = useRef(new Map());
  const lastFetchTimeRef = useRef(null);
  const mountedRef = useRef(true);

  // Generate cache key from function and args
  const getCacheKey = useCallback((fn, args) => {
    return JSON.stringify({ fn: fn.toString(), args });
  }, []);

  const execute = useCallback(
    async (...args) => {
      const cacheKey = getCacheKey(asyncFunction, args);

      // Check if data is in cache and not stale
      const cached = cacheRef.current.get(cacheKey);
      const now = Date.now();

      if (cached && now - cached.timestamp < staleTime) {
        setState({
          data: cached.data,
          loading: false,
          error: null,
        });
        return cached.data;
      }

      // Cancel any pending request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller
      abortControllerRef.current = new AbortController();

      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const result = await asyncFunction(...args, {
          signal: abortControllerRef.current.signal,
        });

        if (!mountedRef.current) return;

        // Update cache
        cacheRef.current.set(cacheKey, {
          data: result,
          timestamp: Date.now(),
        });

        // Clean old cache entries
        if (cacheRef.current.size > 50) {
          const entries = Array.from(cacheRef.current.entries());
          entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
          const toDelete = entries.slice(0, 10);
          toDelete.forEach(([key]) => cacheRef.current.delete(key));
        }

        setState({
          data: result,
          loading: false,
          error: null,
        });

        lastFetchTimeRef.current = Date.now();
        setRetryCount(0);

        if (onSuccess) {
          onSuccess(result);
        }

        return result;
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Request aborted");
          return;
        }

        if (!mountedRef.current) return;

        // Retry logic
        if (retryCount < retries) {
          console.log(`Retrying... (${retryCount + 1}/${retries})`);
          setRetryCount((prev) => prev + 1);

          await new Promise((resolve) =>
            setTimeout(resolve, retryDelay * Math.pow(2, retryCount)),
          );

          return execute(...args);
        }

        setState({
          data: null,
          loading: false,
          error: error.message || "An error occurred",
        });

        if (onError) {
          onError(error);
        }

        throw error;
      }
    },
    [
      asyncFunction,
      retries,
      retryDelay,
      retryCount,
      staleTime,
      onSuccess,
      onError,
      getCacheKey,
    ],
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
    });
    setRetryCount(0);
  }, []);

  const invalidateCache = useCallback(() => {
    cacheRef.current.clear();
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    if (immediate) {
      execute();
    }

    return () => {
      mountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [immediate, execute]);

  // Clean up cache on unmount
  useEffect(() => {
    const cleanupTimer = setInterval(() => {
      const now = Date.now();
      cacheRef.current.forEach((value, key) => {
        if (now - value.timestamp > cacheTime) {
          cacheRef.current.delete(key);
        }
      });
    }, 60000); // Check every minute

    return () => clearInterval(cleanupTimer);
  }, [cacheTime]);

  return {
    ...state,
    execute,
    reset,
    invalidateCache,
    retryCount,
  };
}

// Usage Example: User Dashboard with Advanced Features
function UserDashboard({ userId }) {
  // Fetch user data with retry and caching
  const {
    data: user,
    loading: userLoading,
    error: userError,
    execute: refetchUser,
  } = useAsync(
    async (id, { signal }) => {
      const response = await fetch(`/api/users/${id}`, { signal });
      if (!response.ok) throw new Error("Failed to fetch user");
      return response.json();
    },
    {
      immediate: true,
      retries: 3,
      retryDelay: 1000,
      staleTime: 30000, // Consider fresh for 30 seconds
      onSuccess: (data) => console.log("User loaded:", data),
      onError: (error) => console.error("User error:", error),
    },
  );

  // Fetch posts with different cache settings
  const {
    data: posts,
    loading: postsLoading,
    execute: fetchPosts,
    invalidateCache,
  } = useAsync(
    async (userId, { signal }) => {
      const response = await fetch(`/api/users/${userId}/posts`, { signal });
      if (!response.ok) throw new Error("Failed to fetch posts");
      return response.json();
    },
    {
      immediate: false, // Manual trigger
      staleTime: 60000, // 1 minute stale time
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
    },
  );

  // Manual data updates
  const handleUpdateUser = async () => {
    try {
      await fetch(`/api/users/${userId}`, {
        method: "PUT",
        body: JSON.stringify({ name: "Updated Name" }),
      });
      refetchUser(userId); // Refetch after update
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchPosts(userId);
    }
  }, [userId, fetchPosts]);

  if (userLoading) return <div>Loading user...</div>;
  if (userError) return <div>Error: {userError}</div>;

  return (
    <div>
      <h1>{user?.name}</h1>
      <button onClick={handleUpdateUser}>Update User</button>
      <button onClick={() => refetchUser(userId)}>Refresh User</button>
      <button onClick={invalidateCache}>Clear Cache</button>

      <h2>Posts</h2>
      {postsLoading && <p>Loading posts...</p>}
      {posts && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserDashboard;
```

---

### Q20: How do you create a custom hook for state machine management?

**Answer:** State machine hooks provide predictable state transitions, preventing invalid states and making complex UI flows easier to manage and test. They enforce explicit state transitions and side effects.

**Example:** Creating a finite state machine hook for a multi-step form wizard.

**Code Snippet:**

```jsx
import { useState, useCallback, useRef, useEffect } from "react";

function useStateMachine(config) {
  const { initial, states } = config;

  const [currentState, setCurrentState] = useState(initial);
  const [context, setContext] = useState({});
  const [history, setHistory] = useState([initial]);

  const stateConfig = states[currentState];

  const transition = useCallback(
    (event, payload = {}) => {
      const stateConfig = states[currentState];
      const nextState = stateConfig.on?.[event];

      if (!nextState) {
        console.warn(
          `No transition for event "${event}" in state "${currentState}"`,
        );
        return;
      }

      // Execute exit action of current state
      if (stateConfig.onExit) {
        stateConfig.onExit(context, payload);
      }

      // Update state
      setCurrentState(nextState);
      setHistory((prev) => [...prev, nextState]);

      // Update context
      if (payload.context) {
        setContext((prev) => ({ ...prev, ...payload.context }));
      }

      // Execute entry action of next state
      const nextStateConfig = states[nextState];
      if (nextStateConfig.onEnter) {
        nextStateConfig.onEnter(context, payload);
      }
    },
    [currentState, states, context],
  );

  const can = useCallback(
    (event) => {
      return !!states[currentState].on?.[event];
    },
    [currentState, states],
  );

  const reset = useCallback(() => {
    setCurrentState(initial);
    setContext({});
    setHistory([initial]);
  }, [initial]);

  return {
    state: currentState,
    context,
    transition,
    can,
    reset,
    history,
    matches: (state) => currentState === state,
  };
}

// State Machine Configuration for Form Wizard
const formWizardMachine = {
  initial: "personal",
  states: {
    personal: {
      on: {
        NEXT: "contact",
        CANCEL: "cancelled",
      },
      onEnter: (context) => {
        console.log("Entered personal info step");
      },
      onExit: (context, payload) => {
        console.log("Exiting personal info", payload);
      },
    },
    contact: {
      on: {
        NEXT: "preferences",
        PREVIOUS: "personal",
        CANCEL: "cancelled",
      },
      onEnter: () => console.log("Entered contact step"),
    },
    preferences: {
      on: {
        NEXT: "review",
        PREVIOUS: "contact",
        CANCEL: "cancelled",
      },
      onEnter: () => console.log("Entered preferences step"),
    },
    review: {
      on: {
        SUBMIT: "submitting",
        PREVIOUS: "preferences",
        CANCEL: "cancelled",
      },
      onEnter: () => console.log("Review step"),
    },
    submitting: {
      on: {
        SUCCESS: "success",
        ERROR: "error",
      },
      onEnter: async (context, payload) => {
        console.log("Submitting form...", context);
        // Trigger submission automatically
        if (payload.onSubmit) {
          payload.onSubmit();
        }
      },
    },
    success: {
      on: {
        RESET: "personal",
      },
      onEnter: () => console.log("Form submitted successfully!"),
    },
    error: {
      on: {
        RETRY: "review",
        CANCEL: "cancelled",
      },
      onEnter: (context, payload) => {
        console.error("Submission failed:", payload.error);
      },
    },
    cancelled: {
      on: {
        RESET: "personal",
      },
      onEnter: () => console.log("Form cancelled"),
    },
  },
};

// Form Wizard Component
function FormWizard() {
  const { state, context, transition, can, reset, matches } =
    useStateMachine(formWizardMachine);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    newsletter: false,
    theme: "light",
  });

  const handleSubmit = async () => {
    transition("SUBMIT", {
      context: formData,
      onSubmit: async () => {
        try {
          // Simulate API call
          await new Promise((resolve, reject) => {
            setTimeout(() => {
              Math.random() > 0.3
                ? resolve()
                : reject(new Error("Network error"));
            }, 2000);
          });

          transition("SUCCESS");
        } catch (error) {
          transition("ERROR", { error: error.message });
        }
      },
    });
  };

  const renderStep = () => {
    switch (state) {
      case "personal":
        return (
          <div>
            <h2>Personal Information</h2>
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </div>
        );

      case "contact":
        return (
          <div>
            <h2>Contact Information</h2>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
          </div>
        );

      case "preferences":
        return (
          <div>
            <h2>Preferences</h2>
            <label>
              <input
                type="checkbox"
                checked={formData.newsletter}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    newsletter: e.target.checked,
                  }))
                }
              />
              Subscribe to newsletter
            </label>
            <select
              value={formData.theme}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, theme: e.target.value }))
              }
            >
              <option value="light">Light Theme</option>
              <option value="dark">Dark Theme</option>
            </select>
          </div>
        );

      case "review":
        return (
          <div>
            <h2>Review Your Information</h2>
            <p>Name: {formData.name}</p>
            <p>Email: {formData.email}</p>
            <p>Phone: {formData.phone}</p>
            <p>Newsletter: {formData.newsletter ? "Yes" : "No"}</p>
            <p>Theme: {formData.theme}</p>
          </div>
        );

      case "submitting":
        return (
          <div>
            <h2>Submitting...</h2>
            <p>Please wait...</p>
          </div>
        );

      case "success":
        return (
          <div>
            <h2>✅ Success!</h2>
            <p>Your form has been submitted successfully.</p>
          </div>
        );

      case "error":
        return (
          <div>
            <h2>❌ Error</h2>
            <p>Something went wrong. Please try again.</p>
          </div>
        );

      case "cancelled":
        return (
          <div>
            <h2>Form Cancelled</h2>
            <p>Your form submission was cancelled.</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>Registration Wizard</h1>

      {/* Progress indicator */}
      <div style={{ display: "flex", marginBottom: "20px" }}>
        {["personal", "contact", "preferences", "review"].map((step, index) => (
          <div
            key={step}
            style={{
              flex: 1,
              padding: "10px",
              background: matches(step) ? "#007bff" : "#e0e0e0",
              color: matches(step) ? "white" : "black",
              textAlign: "center",
              marginRight: index < 3 ? "5px" : "0",
            }}
          >
            Step {index + 1}
          </div>
        ))}
      </div>

      {/* Current step content */}
      <div style={{ minHeight: "200px", marginBottom: "20px" }}>
        {renderStep()}
      </div>

      {/* Navigation buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        {can("PREVIOUS") && (
          <button onClick={() => transition("PREVIOUS")}>Previous</button>
        )}

        {can("NEXT") && (
          <button onClick={() => transition("NEXT")}>Next</button>
        )}

        {matches("review") && (
          <button
            onClick={handleSubmit}
            style={{ background: "#28a745", color: "white" }}
          >
            Submit
          </button>
        )}

        {can("RETRY") && (
          <button onClick={() => transition("RETRY")}>Retry</button>
        )}

        {can("RESET") && (
          <button
            onClick={() => {
              reset();
              setFormData({
                name: "",
                email: "",
                phone: "",
                newsletter: false,
                theme: "light",
              });
            }}
          >
            Start Over
          </button>
        )}

        {can("CANCEL") && (
          <button
            onClick={() => transition("CANCEL")}
            style={{ background: "#dc3545", color: "white" }}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Debug info */}
      <div
        style={{
          marginTop: "20px",
          padding: "10px",
          background: "#f8f9fa",
          fontSize: "12px",
        }}
      >
        <strong>Current State:</strong> {state}
      </div>
    </div>
  );
}

export default FormWizard;
```

---

## Performance Optimization Hooks

### Q21: How do you prevent unnecessary renders with React.memo and hooks?

**Answer:** React.memo wraps components to prevent re-renders when props haven't changed. Combined with useMemo and useCallback, it creates highly optimized components that only render when necessary, improving application performance.

**Example:** Optimizing a list component with memo, useMemo, and useCallback.

**Code Snippet:**

```jsx
import React, { useState, useMemo, useCallback, memo } from "react";

// Expensive computation function
function filterAndSortItems(items, filter, sortBy) {
  console.log("🔴 Filtering and sorting...");

  let filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.category.toLowerCase().includes(filter.toLowerCase()),
  );

  filtered.sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "price") {
      return a.price - b.price;
    }
    return 0;
  });

  // Simulate expensive operation
  for (let i = 0; i < 100000; i++) {
    Math.sqrt(i);
  }

  return filtered;
}

// Memoized child component
const ListItem = memo(({ item, onDelete, onEdit }) => {
  console.log(`Rendering item: ${item.id}`);

  return (
    <div
      style={{
        padding: "10px",
        margin: "5px 0",
        border: "1px solid #ddd",
        borderRadius: "4px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <strong>{item.name}</strong>
        <span style={{ marginLeft: "10px", color: "#666" }}>
          ${item.price} - {item.category}
        </span>
      </div>
      <div>
        <button onClick={() => onEdit(item)}>Edit</button>
        <button onClick={() => onDelete(item.id)} style={{ marginLeft: "5px" }}>
          Delete
        </button>
      </div>
    </div>
  );
});

ListItem.displayName = "ListItem";

// Header component that doesn't need full list data
const ListHeader = memo(({ itemCount, filter, onFilterChange }) => {
  console.log("🔵 Rendering ListHeader");

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Product List ({itemCount} items)</h2>
      <input
        type="text"
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Search products..."
        style={{ width: "100%", padding: "8px" }}
      />
    </div>
  );
});

ListHeader.displayName = "ListHeader";

// Stats component
const ListStats = memo(({ items }) => {
  console.log("🟢 Rendering ListStats");

  const stats = useMemo(() => {
    console.log("Computing stats...");

    const total = items.reduce((sum, item) => sum + item.price, 0);
    const average = items.length > 0 ? total / items.length : 0;
    const categories = new Set(items.map((item) => item.category));

    return {
      total: total.toFixed(2),
      average: average.toFixed(2),
      categoryCount: categories.size,
    };
  }, [items]);

  return (
    <div
      style={{
        padding: "15px",
        background: "#f8f9fa",
        borderRadius: "4px",
        marginTop: "20px",
      }}
    >
      <h3>Statistics</h3>
      <p>Total Value: ${stats.total}</p>
      <p>Average Price: ${stats.average}</p>
      <p>Categories: {stats.categoryCount}</p>
    </div>
  );
});

ListStats.displayName = "ListStats";

// Main component
function OptimizedProductList() {
  const [items] = useState([
    { id: 1, name: "Laptop", price: 999, category: "Electronics" },
    { id: 2, name: "Phone", price: 699, category: "Electronics" },
    { id: 3, name: "Headphones", price: 199, category: "Electronics" },
    { id: 4, name: "Desk", price: 299, category: "Furniture" },
    { id: 5, name: "Chair", price: 199, category: "Furniture" },
    { id: 6, name: "Monitor", price: 399, category: "Electronics" },
  ]);

  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selectedItem, setSelectedItem] = useState(null);
  const [renderCount, setRenderCount] = useState(0);

  // Memoize filtered and sorted items
  const processedItems = useMemo(() => {
    return filterAndSortItems(items, filter, sortBy);
  }, [items, filter, sortBy]);

  // Memoize callbacks to prevent ListItem re-renders
  const handleDelete = useCallback((id) => {
    console.log("Delete item:", id);
    // In real app, would update items state
  }, []);

  const handleEdit = useCallback((item) => {
    setSelectedItem(item);
    console.log("Edit item:", item);
  }, []);

  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, []);

  // This function is NOT memoized to show the difference
  const handleRenderTrigger = () => {
    setRenderCount((prev) => prev + 1);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1>Optimized Product List</h1>

      <button onClick={handleRenderTrigger}>
        Trigger Re-render (Count: {renderCount})
      </button>

      <ListHeader
        itemCount={processedItems.length}
        filter={filter}
        onFilterChange={handleFilterChange}
      />

      <div style={{ marginBottom: "10px" }}>
        <label>
          Sort by:
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="name">Name</option>
            <option value="price">Price</option>
          </select>
        </label>
      </div>

      <div>
        {processedItems.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </div>

      <ListStats items={processedItems} />

      {selectedItem && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "white",
            padding: "20px",
            border: "2px solid #333",
            borderRadius: "8px",
            zIndex: 1000,
          }}
        >
          <h3>Editing: {selectedItem.name}</h3>
          <button onClick={() => setSelectedItem(null)}>Close</button>
        </div>
      )}

      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          background: "#fff3cd",
          borderRadius: "4px",
        }}
      >
        <strong>Optimization Notes:</strong>
        <ul>
          <li>
            ListItem components use React.memo - only re-render when props
            change
          </li>
          <li>Callbacks are memoized with useCallback</li>
          <li>Expensive filtering/sorting is memoized with useMemo</li>
          <li>Clicking "Trigger Re-render" won't re-render child components</li>
          <li>Check console to see which components re-render</li>
        </ul>
      </div>
    </div>
  );
}

export default OptimizedProductList;
```

---

### Q22: How do you implement virtualization with hooks for long lists?

**Answer:** Virtualization (or windowing) renders only visible items in long lists, dramatically improving performance by reducing DOM nodes. Custom hooks can implement virtual scrolling with dynamic heights and infinite loading.

**Example:** Creating a virtual scrolling hook for rendering thousands of items efficiently.
