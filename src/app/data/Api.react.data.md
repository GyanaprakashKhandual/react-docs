# React API Handling - Complete Interview Guide

## Senior Frontend Developer Perspective (5 Years Experience)

---

## **BASICS - API FUNDAMENTALS**

### Q1. What is API handling in React?

**Answer:**
API handling in React refers to the process of making HTTP requests to external servers or backend services to fetch, send, update, or delete data. It involves managing asynchronous operations, handling loading states, errors, and updating the UI based on API responses.

**Example:**
A user login form that sends credentials to a backend server, receives an authentication token, and stores it for subsequent requests. This involves making a POST request, handling the response, managing loading states, and error handling.

**Code Snippet:**

```javascript
import { useState } from "react";

function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (credentials) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://api.example.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      console.log("Login successful:", data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
```

---

### Q2. What are the different HTTP methods used in API requests?

**Answer:**
HTTP methods (verbs) define the action to be performed on a resource. GET retrieves data, POST creates new data, PUT/PATCH updates existing data, and DELETE removes data. These methods form the foundation of RESTful API design and CRUD operations.

**Example:**
In a blog application, GET fetches all posts, POST creates a new post, PUT updates an entire post, PATCH updates specific fields, and DELETE removes a post. Each method has specific use cases and semantic meanings.

**Code Snippet:**

```javascript
const apiService = {
  // GET - Retrieve data
  getPosts: async () => {
    const response = await fetch("https://api.example.com/posts");
    return response.json();
  },

  // POST - Create new resource
  createPost: async (postData) => {
    const response = await fetch("https://api.example.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    });
    return response.json();
  },

  // PUT - Update entire resource
  updatePost: async (id, postData) => {
    const response = await fetch(`https://api.example.com/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    });
    return response.json();
  },

  // PATCH - Partial update
  patchPost: async (id, updates) => {
    const response = await fetch(`https://api.example.com/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return response.json();
  },

  // DELETE - Remove resource
  deletePost: async (id) => {
    const response = await fetch(`https://api.example.com/posts/${id}`, {
      method: "DELETE",
    });
    return response.json();
  },
};
```

---

### Q3. What is the Fetch API and how is it used in React?

**Answer:**
Fetch API is a modern, promise-based JavaScript interface for making HTTP requests in browsers. It returns a Promise that resolves to the Response object representing the response to the request, providing a cleaner alternative to XMLHttpRequest.

**Example:**
Fetching user data when a component mounts, handling the response, and updating the component state. The fetch returns a promise, which is then parsed as JSON and used to update the UI.

**Code Snippet:**

```javascript
import { useState, useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://api.example.com/users/${userId}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No user found</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
```

---

### Q4. What is Axios and how does it differ from Fetch?

**Answer:**
Axios is a popular third-party HTTP client library that provides a more feature-rich alternative to Fetch. It automatically transforms JSON data, provides better error handling, supports request/response interceptors, and has built-in CSRF protection and request cancellation.

**Example:**
Using Axios to make API calls with automatic JSON transformation, interceptors for adding auth tokens, and simplified error handling. Unlike Fetch, Axios throws errors for bad status codes automatically.

**Code Snippet:**

```javascript
import axios from "axios";
import { useState, useEffect } from "react";

// Create axios instance with default config
const api = axios.create({
  baseURL: "https://api.example.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor (auto-attach token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Add response interceptor
api.interceptors.response.use(
  (response) => response.data, // Auto-extract data
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await api.get("/products"); // No need for .json()
        setProducts(data);
      } catch (error) {
        console.error("Error:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        products.map((p) => <div key={p.id}>{p.name}</div>)
      )}
    </div>
  );
}
```

---

## **INTERMEDIATE - STATE MANAGEMENT & ERROR HANDLING**

### Q5. How do you manage loading, error, and success states in API calls?

**Answer:**
Managing API states involves tracking loading (request in progress), error (request failed), and success (data received) states using React state. This provides better user experience by showing appropriate UI feedback during different stages of the API call lifecycle.

**Example:**
A data fetching hook that manages all three states - shows a spinner while loading, displays error message if failed, and renders data on success. This pattern ensures users always know what's happening with their request.

**Code Snippet:**

```javascript
import { useState } from "react";

function useApiCall() {
  const [state, setState] = useState({
    data: null,
    loading: false,
    error: null,
  });

  const executeCall = async (apiFunction) => {
    setState({ data: null, loading: true, error: null });

    try {
      const result = await apiFunction();
      setState({ data: result, loading: false, error: null });
      return { success: true, data: result };
    } catch (error) {
      setState({ data: null, loading: false, error: error.message });
      return { success: false, error: error.message };
    }
  };

  const reset = () => {
    setState({ data: null, loading: false, error: null });
  };

  return { ...state, executeCall, reset };
}

// Usage
function UserDashboard() {
  const { data, loading, error, executeCall } = useApiCall();

  const loadUsers = async () => {
    await executeCall(async () => {
      const response = await fetch("https://api.example.com/users");
      if (!response.ok) throw new Error("Failed to fetch");
      return response.json();
    });
  };

  return (
    <div>
      <button onClick={loadUsers} disabled={loading}>
        Load Users
      </button>

      {loading && <div className="spinner">Loading...</div>}

      {error && (
        <div className="error-alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {data && (
        <div className="success">
          <h3>Users Loaded Successfully</h3>
          {data.map((user) => (
            <div key={user.id}>{user.name}</div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

### Q6. How do you implement proper error handling for API calls?

**Answer:**
Proper error handling involves catching network errors, handling HTTP error status codes, parsing error responses, and providing meaningful feedback to users. It includes try-catch blocks, response validation, and user-friendly error messages with optional retry mechanisms.

**Example:**
An error handling wrapper that categorizes errors (network, server, validation), logs them appropriately, and displays contextual error messages. It also handles common scenarios like 401 (unauthorized), 404 (not found), and 500 (server error).

**Code Snippet:**

```javascript
class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
    this.name = "ApiError";
  }
}

const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;

    switch (status) {
      case 400:
        return new ApiError(
          "Bad Request - Please check your input",
          status,
          data,
        );
      case 401:
        return new ApiError("Unauthorized - Please login again", status, data);
      case 403:
        return new ApiError(
          "Forbidden - You don't have permission",
          status,
          data,
        );
      case 404:
        return new ApiError("Resource not found", status, data);
      case 422:
        return new ApiError("Validation Error", status, data);
      case 500:
        return new ApiError(
          "Server Error - Please try again later",
          status,
          data,
        );
      default:
        return new ApiError("An unexpected error occurred", status, data);
    }
  } else if (error.request) {
    // Request made but no response
    return new ApiError(
      "Network Error - Please check your connection",
      0,
      null,
    );
  } else {
    // Something else happened
    return new ApiError(error.message || "Unknown error occurred", 0, null);
  }
};

function useApiWithErrorHandling() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const callApi = async (apiFunction, options = {}) => {
    const { showErrorAlert = true, onError } = options;

    setLoading(true);
    setError(null);

    try {
      const result = await apiFunction();
      setLoading(false);
      return { success: true, data: result };
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError);
      setLoading(false);

      // Log to error tracking service
      console.error("API Error:", {
        message: apiError.message,
        status: apiError.status,
        data: apiError.data,
        timestamp: new Date().toISOString(),
      });

      // Show user notification if enabled
      if (showErrorAlert) {
        alert(apiError.message);
      }

      // Custom error callback
      if (onError) {
        onError(apiError);
      }

      return { success: false, error: apiError };
    }
  };

  return { error, loading, callApi };
}

// Usage Example
function CreateUserForm() {
  const { error, loading, callApi } = useApiWithErrorHandling();
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await callApi(
      async () => {
        const response = await fetch("https://api.example.com/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw { response: { status: response.status, data: errorData } };
        }

        return response.json();
      },
      {
        showErrorAlert: false,
        onError: (err) => {
          // Custom handling for validation errors
          if (err.status === 422) {
            console.log("Validation errors:", err.data);
          }
        },
      },
    );

    if (result.success) {
      alert("User created successfully!");
      setFormData({ name: "", email: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ color: "red", padding: "10px", border: "1px solid red" }}>
          <strong>{error.message}</strong>
          {error.data?.errors && (
            <ul>
              {Object.entries(error.data.errors).map(([field, messages]) => (
                <li key={field}>
                  {field}: {messages.join(", ")}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Name"
      />
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
      />

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create User"}
      </button>
    </form>
  );
}
```

---

### Q7. How do you implement form validation before API submission?

**Answer:**
Form validation involves checking user input against defined rules before submitting to the API, preventing unnecessary network requests and providing immediate feedback. It includes client-side validation for format, required fields, and constraints, with server-side validation as the final authority.

**Example:**
A registration form with real-time validation for email format, password strength, and required fields. Validation errors are shown inline, and the submit button is disabled until all fields are valid, improving UX and reducing server load.

**Code Snippet:**

```javascript
import { useState } from "react";

function useFormValidation(initialValues, validationRules) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (fieldName, value) => {
    const rules = validationRules[fieldName];
    if (!rules) return "";

    for (const rule of rules) {
      const error = rule(value, values);
      if (error) return error;
    }
    return "";
  };

  const validateAll = () => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach((fieldName) => {
      const error = validate(fieldName, values[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Validate on change if field was touched
    if (touched[name]) {
      const error = validate(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const error = validate(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    setValues,
  };
}

// Validation Rules
const validationRules = {
  name: [
    (value) => (!value ? "Name is required" : ""),
    (value) =>
      value && value.length < 3 ? "Name must be at least 3 characters" : "",
  ],
  email: [
    (value) => (!value ? "Email is required" : ""),
    (value) =>
      value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? "Invalid email format"
        : "",
  ],
  password: [
    (value) => (!value ? "Password is required" : ""),
    (value) =>
      value && value.length < 8 ? "Password must be at least 8 characters" : "",
    (value) =>
      value && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)
        ? "Password must contain uppercase, lowercase, and number"
        : "",
  ],
  confirmPassword: [
    (value) => (!value ? "Please confirm password" : ""),
    (value, allValues) =>
      value !== allValues.password ? "Passwords do not match" : "",
  ],
};

function RegistrationForm() {
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
  } = useFormValidation(
    { name: "", email: "", password: "", confirmPassword: "" },
    validationRules,
  );

  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    // Validate all fields
    if (!validateAll()) {
      alert("Please fix all errors before submitting");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("https://api.example.com/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Registration failed");
      }

      const data = await response.json();
      alert("Registration successful!");
      resetForm();
    } catch (error) {
      setApiError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const isFormValid = () => {
    return Object.keys(validationRules).every((key) => {
      return !errors[key] && values[key];
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Register</h2>

      {apiError && <div className="alert alert-danger">{apiError}</div>}

      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.name && errors.name ? "error" : ""}
        />
        {touched.name && errors.name && (
          <span className="error-message">{errors.name}</span>
        )}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.email && errors.email ? "error" : ""}
        />
        {touched.email && errors.email && (
          <span className="error-message">{errors.email}</span>
        )}
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.password && errors.password ? "error" : ""}
        />
        {touched.password && errors.password && (
          <span className="error-message">{errors.password}</span>
        )}
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          className={
            touched.confirmPassword && errors.confirmPassword ? "error" : ""
          }
        />
        {touched.confirmPassword && errors.confirmPassword && (
          <span className="error-message">{errors.confirmPassword}</span>
        )}
      </div>

      <button type="submit" disabled={submitting || !isFormValid()}>
        {submitting ? "Registering..." : "Register"}
      </button>
    </form>
  );
}
```

---

### Q8. How do you implement alert/notification systems for API responses?

**Answer:**
Alert systems provide user feedback for API operations using toast notifications, modal dialogs, or inline messages. They should be non-intrusive, automatically dismissible, and categorized by type (success, error, warning, info) with proper positioning and animation.

**Example:**
A global notification system using React Context that can be triggered from anywhere in the app. Notifications auto-dismiss after a timeout, can be manually closed, and stack when multiple appear simultaneously.

**Code Snippet:**

```javascript
import { createContext, useContext, useState, useCallback } from "react";

// Notification Context
const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within NotificationProvider");
  }
  return context;
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback(
    (message, type = "info", duration = 3000) => {
      const id = Date.now() + Math.random();
      const notification = { id, message, type, duration };

      setNotifications((prev) => [...prev, notification]);

      if (duration > 0) {
        setTimeout(() => {
          removeNotification(id);
        }, duration);
      }

      return id;
    },
    [],
  );

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const success = useCallback(
    (message, duration) => {
      return addNotification(message, "success", duration);
    },
    [addNotification],
  );

  const error = useCallback(
    (message, duration) => {
      return addNotification(message, "error", duration);
    },
    [addNotification],
  );

  const warning = useCallback(
    (message, duration) => {
      return addNotification(message, "warning", duration);
    },
    [addNotification],
  );

  const info = useCallback(
    (message, duration) => {
      return addNotification(message, "info", duration);
    },
    [addNotification],
  );

  return (
    <NotificationContext.Provider
      value={{ success, error, warning, info, removeNotification }}
    >
      {children}
      <NotificationContainer
        notifications={notifications}
        onClose={removeNotification}
      />
    </NotificationContext.Provider>
  );
}

// Notification Container Component
function NotificationContainer({ notifications, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          notification={notification}
          onClose={() => onClose(notification.id)}
        />
      ))}
    </div>
  );
}

// Individual Notification Component
function Notification({ notification, onClose }) {
  const { type, message } = notification;

  const styles = {
    success: { backgroundColor: "#4caf50", color: "white" },
    error: { backgroundColor: "#f44336", color: "white" },
    warning: { backgroundColor: "#ff9800", color: "white" },
    info: { backgroundColor: "#2196f3", color: "white" },
  };

  return (
    <div
      style={{
        ...styles[type],
        padding: "15px 20px",
        borderRadius: "4px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        minWidth: "300px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        animation: "slideIn 0.3s ease-out",
      }}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          color: "white",
          fontSize: "20px",
          cursor: "pointer",
          marginLeft: "10px",
        }}
      >
        ×
      </button>
    </div>
  );
}

// Usage Example with API
function UserManagement() {
  const notification = useNotification();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.example.com/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data);
      notification.success(`Successfully loaded ${data.length} users`);
    } catch (error) {
      notification.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    try {
      const response = await fetch(`https://api.example.com/users/${userId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete user");
      }

      setUsers((prev) => prev.filter((u) => u.id !== userId));
      notification.success("User deleted successfully");
    } catch (error) {
      notification.error(`Delete failed: ${error.message}`);
    }
  };

  const createUser = async (userData) => {
    try {
      const response = await fetch("https://api.example.com/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create user");
      }

      const newUser = await response.json();
      setUsers((prev) => [...prev, newUser]);
      notification.success("User created successfully!", 5000);
    } catch (error) {
      notification.error(error.message, 5000);
    }
  };

  return (
    <div>
      <button onClick={fetchUsers} disabled={loading}>
        {loading ? "Loading..." : "Load Users"}
      </button>

      {users.map((user) => (
        <div key={user.id}>
          {user.name}
          <button onClick={() => deleteUser(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

// App Wrapper
function App() {
  return (
    <NotificationProvider>
      <UserManagement />
    </NotificationProvider>
  );
}
```

---

## **ADVANCED - AUTHENTICATION & STORAGE**

### Q9. How do you handle authentication tokens in API requests?

**Answer:**
Authentication involves storing tokens (JWT, OAuth) securely and attaching them to API requests via headers. Tokens are typically stored in localStorage/sessionStorage, included in Authorization headers, and refreshed when expired using refresh tokens or interceptors.

**Example:**
An authentication service that manages login, logout, token storage, and automatic token attachment to requests. It includes token refresh logic and automatic redirection on authentication failure.

**Code Snippet:**

```javascript
import axios from "axios";

// Auth Service
class AuthService {
  constructor() {
    this.api = axios.create({
      baseURL: "https://api.example.com",
      timeout: 10000,
    });

    this.setupInterceptors();
  }

  setupInterceptors() {
    // Request interceptor - attach token
    this.api.interceptors.request.use(
      (config) => {
        const token = this.getAccessToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    // Response interceptor - handle token refresh
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // If 401 and haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await this.refreshToken();
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return this.api(originalRequest);
          } catch (refreshError) {
            this.logout();
            window.location.href = "/login";
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      },
    );
  }

  async login(email, password) {
    try {
      const response = await this.api.post("/auth/login", { email, password });
      const { accessToken, refreshToken, user } = response.data;

      // Store tokens
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    }
  }

  async refreshToken() {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
      throw new Error("No refresh token available");
    }

    const response = await axios.post("https://api.example.com/auth/refresh", {
      refreshToken,
    });

    const { accessToken } = response.data;
    localStorage.setItem("accessToken", accessToken);

    return accessToken;
  }

  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  }

  getAccessToken() {
    return localStorage.getItem("accessToken");
  }

  getUser() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated() {
    return !!this.getAccessToken();
  }
}

const authService = new AuthService();
export default authService;

// React Hook for Auth
import { useState, useEffect, createContext, useContext } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const currentUser = authService.getUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const result = await authService.login(email, password);
    if (result.success) {
      setUser(result.user);
    }
    return result;
  };

  const logout = () => {
    authService.logout();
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

// Protected API Call Example
function UserProfile() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await authService.api.get("/profile");
      setProfile(response.data);
    } catch (error) {
      console.error("Failed to load profile:", error);
    }
  };

  const updateProfile = async (data) => {
    setUpdating(true);
    try {
      const response = await authService.api.put("/profile", data);
      setProfile(response.data);
      alert("Profile updated successfully!");
    } catch (error) {
      alert("Failed to update profile");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      {profile && (
        <div>
          <p>Email: {profile.email}</p>
          <button
            onClick={() => updateProfile({ bio: "Updated bio" })}
            disabled={updating}
          >
            {updating ? "Updating..." : "Update Profile"}
          </button>
        </div>
      )}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

### Q10. How do you save API data to localStorage and retrieve it?

**Answer:**
localStorage is a browser API for storing key-value pairs persistently across sessions. Data must be serialized to JSON before storing and parsed when retrieving. It's useful for caching API responses, user preferences, and authentication tokens.

**Example:**
A caching mechanism that stores API responses in localStorage with expiration times. On subsequent requests, it checks if cached data is still valid before making a network call, reducing API load and improving performance.

**Code Snippet:**

```javascript
// LocalStorage Utility
class LocalStorageService {
  // Set item with optional expiration (in minutes)
  setItem(key, value, expirationMinutes = null) {
    try {
      const item = {
        value: value,
        timestamp: new Date().getTime(),
      };

      if (expirationMinutes) {
        item.expiration = expirationMinutes * 60 * 1000; // Convert to milliseconds
      }

      localStorage.setItem(key, JSON.stringify(item));
      return true;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      return false;
    }
  }

  // Get item and check if expired
  getItem(key) {
    try {
      const itemStr = localStorage.getItem(key);

      if (!itemStr) {
        return null;
      }

      const item = JSON.parse(itemStr);

      // Check expiration
      if (item.expiration) {
        const now = new Date().getTime();
        const itemAge = now - item.timestamp;

        if (itemAge > item.expiration) {
          // Item expired, remove it
          this.removeItem(key);
          return null;
        }
      }

      return item.value;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return null;
    }
  }

  removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error("Error removing from localStorage:", error);
      return false;
    }
  }

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error("Error clearing localStorage:", error);
      return false;
    }
  }

  // Get all keys
  getAllKeys() {
    return Object.keys(localStorage);
  }

  // Get storage size (approximate)
  getStorageSize() {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length;
      }
    }
    return (total / 1024).toFixed(2) + " KB";
  }
}

const storage = new LocalStorageService();

// API Service with Caching
class CachedApiService {
  constructor() {
    this.baseURL = "https://api.example.com";
  }

  async fetchWithCache(endpoint, cacheKey, cacheMinutes = 30) {
    // Try to get from cache first
    const cachedData = storage.getItem(cacheKey);

    if (cachedData) {
      console.log("Data loaded from cache:", cacheKey);
      return { data: cachedData, fromCache: true };
    }

    // If not in cache, fetch from API
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Save to cache
      storage.setItem(cacheKey, data, cacheMinutes);
      console.log("Data fetched from API and cached:", cacheKey);

      return { data, fromCache: false };
    } catch (error) {
      console.error("API fetch error:", error);
      throw error;
    }
  }

  clearCache(cacheKey = null) {
    if (cacheKey) {
      storage.removeItem(cacheKey);
    } else {
      // Clear all cache (or use a prefix system)
      storage.clear();
    }
  }
}

const apiService = new CachedApiService();

// React Hook for Cached API Calls
import { useState, useEffect } from "react";

function useCachedApi(endpoint, cacheKey, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fromCache, setFromCache] = useState(false);

  const {
    cacheMinutes = 30,
    refetchOnMount = false,
    dependencies = [],
  } = options;

  const fetchData = async (forceRefresh = false) => {
    setLoading(true);
    setError(null);

    try {
      if (forceRefresh) {
        apiService.clearCache(cacheKey);
      }

      const result = await apiService.fetchWithCache(
        endpoint,
        cacheKey,
        cacheMinutes,
      );
      setData(result.data);
      setFromCache(result.fromCache);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(refetchOnMount);
  }, dependencies);

  const refresh = () => fetchData(true);
  const clearCache = () => apiService.clearCache(cacheKey);

  return { data, loading, error, fromCache, refresh, clearCache };
}

// Usage Example
function ProductCatalog() {
  const {
    data: products,
    loading,
    error,
    fromCache,
    refresh,
    clearCache,
  } = useCachedApi("/products", "products_list", {
    cacheMinutes: 60,
    refetchOnMount: false,
  });

  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = storage.getItem("shopping_cart");
    if (savedCart) {
      setCart(savedCart);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    storage.setItem("shopping_cart", cart, 1440); // Cache for 24 hours
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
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

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    storage.removeItem("shopping_cart");
  };

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={refresh}>Refresh Data</button>
        <button onClick={clearCache}>Clear Cache</button>
        {fromCache && (
          <span style={{ color: "green" }}> (Loaded from cache)</span>
        )}
      </div>

      <h2>Products</h2>
      <div>
        {products?.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              margin: "10px",
            }}
          >
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Shopping Cart ({cart.length} items)</h2>
      <div>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{ padding: "10px", borderBottom: "1px solid #eee" }}
          >
            <span>
              {item.name} - Qty: {item.quantity}
            </span>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
        {cart.length > 0 && (
          <button onClick={clearCart} style={{ marginTop: "10px" }}>
            Clear Cart
          </button>
        )}
      </div>

      <div
        style={{ marginTop: "20px", padding: "10px", background: "#f0f0f0" }}
      >
        <p>Storage Info: {storage.getStorageSize()}</p>
      </div>
    </div>
  );
}
```

---

### Q11. How do you integrate Redux with API calls?

**Answer:**
Redux integration with API calls involves dispatching actions for request lifecycle (pending, fulfilled, rejected), using middleware like Redux Thunk or Redux Toolkit's createAsyncThunk for async operations, and storing API responses in the Redux store for global state management.

**Example:**
A Redux setup using Redux Toolkit with async thunks for API calls, managing loading states, errors, and data in slices. Includes normalized state structure, selectors for derived data, and automatic request status tracking.

**Code Snippet:**

```javascript
// store.js - Redux Store Setup
import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './slices/usersSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    auth: authReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // For handling dates and complex objects
    })
});

// slices/usersSlice.js - User Management with API
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://api.example.com';

// Async Thunks for API calls
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchUserById = createAsyncThunk(
  'users/fetchUserById',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/users/${userId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/users`, userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'users/updateUser',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/users/${id}`, updates);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (userId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/users/${userId}`);
      return userId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Slice
const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    selectedUser: null,
    loading: false,
    error: null,
    lastFetch: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    }
  },
  extraReducers: (builder) => {
    // Fetch Users
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.lastFetch = new Date().toISOString();
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    // Fetch User By ID
      .addCase(fetchUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    // Create User
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    // Update User
      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.list.findIndex(u => u.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
        if (state.selectedUser?.id === action.payload.id) {
          state.selectedUser = action.payload;
        }
      })

    // Delete User
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.list = state.list.filter(u => u.id !== action.payload);
        if (state.selectedUser?.id === action.payload) {
          state.selectedUser = null;
        }
      });
  }
});

export const { clearError, clearSelectedUser } = usersSlice.actions;

// Selectors
export const selectAllUsers = (state) => state.users.list;
export const selectUserById = (state, userId) =>
  state.users.list.find(u => u.id === userId);
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersError = (state) => state.users.error;
export const selectSelectedUser = (state) => state.users.selectedUser;

export default usersSlice.reducer;

// slices/authSlice.js - Authentication
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post('https://api.example.com/auth/login', {
        email,
        password
      });

      const { token, user } = response.data;

      // Save token to localStorage
      localStorage.setItem('authToken', token);

      // Set default auth header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      return { token, user };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  localStorage.removeItem('authToken');
  delete axios.defaults.headers.common['Authorization'];
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('authToken'),
    isAuthenticated: !!localStorage.getItem('authToken'),
    loading: false,
    error: null
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });
  }
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;

// Components using Redux
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchUsers,
  createUser,
  deleteUser,
  selectAllUsers,
  selectUsersLoading,
  selectUsersError
} from './slices/usersSlice';

function UserManagement() {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleCreateUser = async () => {
    const userData = {
      name: 'New User',
      email: 'newuser@example.com'
    };

    const result = await dispatch(createUser(userData));

    if (createUser.fulfilled.match(result)) {
      alert('User created successfully!');
    } else {
      alert('Failed to create user: ' + result.payload);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure?')) {
      await dispatch(deleteUser(userId));
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Users</h1>
      <button onClick={handleCreateUser}>Create User</button>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// App.js - Provider Setup
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <UserManagement />
    </Provider>
  );
}
```

---

## **SUPER ADVANCED - OPTIMIZATION & PATTERNS**

### Q12. How do you implement request cancellation for API calls?

**Answer:**
Request cancellation prevents memory leaks and race conditions by aborting ongoing requests when components unmount or new requests are made. This is achieved using AbortController for Fetch API or cancel tokens in Axios, ensuring proper cleanup.

**Example:**
A search component that cancels previous API requests when the user types new input, preventing outdated results from displaying. Each new keystroke aborts the previous request and initiates a new one.

**Code Snippet:**

```javascript
import { useState, useEffect, useRef } from "react";

// Custom Hook with AbortController
function useAbortableRequest() {
  const abortControllerRef = useRef(null);

  const abortRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  const executeRequest = async (fetchFunction) => {
    // Abort any ongoing request
    abortRequest();

    // Create new AbortController
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const result = await fetchFunction(controller.signal);
      return { success: true, data: result };
    } catch (error) {
      if (error.name === "AbortError") {
        console.log("Request was cancelled");
        return { success: false, cancelled: true };
      }
      return { success: false, error: error.message };
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => abortRequest();
  }, []);

  return { executeRequest, abortRequest };
}

// Search Component with Debounce and Cancellation
function SearchUsers() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const { executeRequest } = useAbortableRequest();
  const debounceTimerRef = useRef(null);

  useEffect(() => {
    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Don't search for empty queries
    if (!query.trim()) {
      setResults([]);
      return;
    }

    // Debounce search
    debounceTimerRef.current = setTimeout(() => {
      searchUsers(query);
    }, 500);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [query]);

  const searchUsers = async (searchQuery) => {
    setLoading(true);

    const result = await executeRequest(async (signal) => {
      const response = await fetch(
        `https://api.example.com/users/search?q=${searchQuery}`,
        { signal },
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      return response.json();
    });

    if (result.success) {
      setResults(result.data);
    } else if (!result.cancelled) {
      console.error("Search error:", result.error);
      setResults([]);
    }

    setLoading(false);
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
      />

      {loading && <div>Searching...</div>}

      <ul>
        {results.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Axios Version with Cancel Token
import axios from "axios";

function useAxiosCancellable() {
  const cancelTokenSourceRef = useRef(null);

  const executeRequest = async (config) => {
    // Cancel previous request
    if (cancelTokenSourceRef.current) {
      cancelTokenSourceRef.current.cancel("New request initiated");
    }

    // Create new cancel token
    const source = axios.CancelToken.source();
    cancelTokenSourceRef.current = source;

    try {
      const response = await axios({
        ...config,
        cancelToken: source.token,
      });
      return { success: true, data: response.data };
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log("Request cancelled:", error.message);
        return { success: false, cancelled: true };
      }
      return { success: false, error: error.message };
    }
  };

  useEffect(() => {
    return () => {
      if (cancelTokenSourceRef.current) {
        cancelTokenSourceRef.current.cancel("Component unmounted");
      }
    };
  }, []);

  return { executeRequest };
}

// Parallel Requests with Cancellation
function DashboardData() {
  const [data, setData] = useState({ users: [], posts: [], comments: [] });
  const [loading, setLoading] = useState(false);
  const abortControllersRef = useRef([]);

  const loadDashboard = async () => {
    setLoading(true);

    // Cancel all previous requests
    abortControllersRef.current.forEach((controller) => controller.abort());
    abortControllersRef.current = [];

    // Create abort controllers for each request
    const usersController = new AbortController();
    const postsController = new AbortController();
    const commentsController = new AbortController();

    abortControllersRef.current = [
      usersController,
      postsController,
      commentsController,
    ];

    try {
      const [usersRes, postsRes, commentsRes] = await Promise.all([
        fetch("https://api.example.com/users", {
          signal: usersController.signal,
        }),
        fetch("https://api.example.com/posts", {
          signal: postsController.signal,
        }),
        fetch("https://api.example.com/comments", {
          signal: commentsController.signal,
        }),
      ]);

      const [users, posts, comments] = await Promise.all([
        usersRes.json(),
        postsRes.json(),
        commentsRes.json(),
      ]);

      setData({ users, posts, comments });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Dashboard load error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();

    return () => {
      abortControllersRef.current.forEach((controller) => controller.abort());
    };
  }, []);

  return (
    <div>
      <button onClick={loadDashboard} disabled={loading}>
        {loading ? "Loading..." : "Refresh Dashboard"}
      </button>
      {/* Render data */}
    </div>
  );
}
```

---

### Q13. How do you implement request retry logic with exponential backoff?

**Answer:**
Retry logic automatically reattempts failed requests with increasing delays between attempts (exponential backoff) to handle transient network errors or server issues. It includes maximum retry limits, configurable delays, and selective retrying based on error types.

**Example:**
An API wrapper that retries failed requests up to 3 times with exponential backoff (1s, 2s, 4s delays). It only retries on network errors or 5xx server errors, not on client errors (4xx), and provides callback hooks for retry events.

**Code Snippet:**

```javascript
// Retry Utility with Exponential Backoff
class RetryableRequest {
  constructor(options = {}) {
    this.maxRetries = options.maxRetries || 3;
    this.baseDelay = options.baseDelay || 1000; // 1 second
    this.maxDelay = options.maxDelay || 30000; // 30 seconds
    this.shouldRetry = options.shouldRetry || this.defaultShouldRetry;
    this.onRetry = options.onRetry || (() => {});
  }

  defaultShouldRetry(error, attemptNumber) {
    // Retry on network errors or 5xx server errors
    if (!error.response) return true; // Network error
    const status = error.response.status;
    return status >= 500 && status < 600; // Server errors
  }

  calculateDelay(attemptNumber) {
    // Exponential backoff: delay = baseDelay * (2 ^ attemptNumber)
    const delay = this.baseDelay * Math.pow(2, attemptNumber);

    // Add jitter (random variation) to prevent thundering herd
    const jitter = Math.random() * 0.3 * delay;

    return Math.min(delay + jitter, this.maxDelay);
  }

  async sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async execute(requestFunction) {
    let lastError;

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        const result = await requestFunction();
        return { success: true, data: result, attempts: attempt + 1 };
      } catch (error) {
        lastError = error;

        // Check if we should retry
        if (attempt < this.maxRetries && this.shouldRetry(error, attempt)) {
          const delay = this.calculateDelay(attempt);

          console.log(
            `Retry attempt ${attempt + 1}/${this.maxRetries} after ${delay}ms`,
          );
          this.onRetry(error, attempt + 1, delay);

          await this.sleep(delay);
          continue;
        }

        // No more retries or shouldn't retry
        break;
      }
    }

    return {
      success: false,
      error: lastError,
      attempts: this.maxRetries + 1,
    };
  }
}

// React Hook for Retryable Requests
import { useState, useCallback } from "react";

function useRetryableApi(config = {}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const retryService = new RetryableRequest({
    maxRetries: config.maxRetries || 3,
    baseDelay: config.baseDelay || 1000,
    onRetry: (error, attempt, delay) => {
      setRetryCount(attempt);
      console.log(`Retrying... Attempt ${attempt}, waiting ${delay}ms`);
    },
  });

  const executeRequest = useCallback(async (requestFn) => {
    setLoading(true);
    setError(null);
    setRetryCount(0);

    const result = await retryService.execute(requestFn);

    setLoading(false);

    if (result.success) {
      return { success: true, data: result.data };
    } else {
      setError(result.error);
      return { success: false, error: result.error };
    }
  }, []);

  return { loading, error, retryCount, executeRequest };
}

// Usage Example
function CriticalDataLoader() {
  const { loading, error, retryCount, executeRequest } = useRetryableApi({
    maxRetries: 5,
    baseDelay: 2000,
  });
  const [data, setData] = useState(null);

  const loadCriticalData = async () => {
    const result = await executeRequest(async () => {
      const response = await fetch("https://api.example.com/critical-data");

      if (!response.ok) {
        const error = new Error("Request failed");
        error.response = { status: response.status };
        throw error;
      }

      return response.json();
    });

    if (result.success) {
      setData(result.data);
    }
  };

  return (
    <div>
      <button onClick={loadCriticalData} disabled={loading}>
        Load Critical Data
      </button>

      {loading && (
        <div>
          Loading...
          {retryCount > 0 && ` (Retry attempt ${retryCount})`}
        </div>
      )}

      {error && (
        <div style={{ color: "red" }}>
          Failed after retries: {error.message}
        </div>
      )}

      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

// Advanced: Axios Interceptor with Retry
import axios from "axios";

const createAxiosWithRetry = () => {
  const instance = axios.create({
    baseURL: "https://api.example.com",
    timeout: 10000,
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const config = error.config;

      // Initialize retry count
      config.__retryCount = config.__retryCount || 0;

      // Check if we should retry
      const shouldRetry =
        !error.response || // Network error
        (error.response.status >= 500 && error.response.status < 600); // Server error

      if (shouldRetry && config.__retryCount < 3) {
        config.__retryCount += 1;

        const delay = 1000 * Math.pow(2, config.__retryCount);
        console.log(`Retrying request after ${delay}ms`);

        await new Promise((resolve) => setTimeout(resolve, delay));

        return instance(config);
      }

      return Promise.reject(error);
    },
  );

  return instance;
};

const apiWithRetry = createAxiosWithRetry();

// Component using Axios with retry
function RobustApiComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await apiWithRetry.get("/unstable-endpoint");
      setData(response.data);
    } catch (error) {
      console.error("Failed after all retries:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={fetchData} disabled={loading}>
        Fetch with Auto Retry
      </button>
    </div>
  );
}
```

---

### Q14. How do you implement optimistic updates with API rollback?

**Answer:**
Optimistic updates immediately update the UI before the API confirms the change, providing instant feedback. If the API call fails, the UI is rolled back to the previous state, ensuring data consistency while maintaining a responsive user experience.

**Example:**
A todo app that instantly marks items as complete when clicked, but rolls back if the API update fails. The UI updates immediately, the request is sent in the background, and original state is restored on failure.

**Code Snippet:**

```javascript
import { useState } from "react";

// Custom Hook for Optimistic Updates
function useOptimisticUpdate(initialData) {
  const [data, setData] = useState(initialData);
  const [isRollingBack, setIsRollingBack] = useState(false);

  const optimisticUpdate = async (optimisticValue, apiCall, onError) => {
    // Store original data for potential rollback
    const previousData = data;

    // Immediately update UI
    setData(optimisticValue);

    try {
      // Execute API call
      const result = await apiCall();

      // If API returns different data, update to server's version
      if (result && result !== optimisticValue) {
        setData(result);
      }

      return { success: true, data: result };
    } catch (error) {
      // Rollback on failure
      setIsRollingBack(true);
      setData(previousData);

      // Show rollback animation/notification
      setTimeout(() => setIsRollingBack(false), 500);

      if (onError) {
        onError(error);
      }

      return { success: false, error };
    }
  };

  return { data, setData, optimisticUpdate, isRollingBack };
}

// Todo List with Optimistic Updates
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Master APIs", completed: false },
  ]);
  const [error, setError] = useState(null);

  const toggleTodo = async (todoId) => {
    // Find the todo
    const todo = todos.find((t) => t.id === todoId);
    const previousTodos = [...todos];

    // Optimistic update - immediately toggle in UI
    const updatedTodos = todos.map((t) =>
      t.id === todoId ? { ...t, completed: !t.completed } : t,
    );
    setTodos(updatedTodos);

    try {
      // API call
      const response = await fetch(`https://api.example.com/todos/${todoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      });

      if (!response.ok) {
        throw new Error("Failed to update todo");
      }

      const updatedTodo = await response.json();

      // Update with server's response (in case server made changes)
      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === todoId ? updatedTodo : t)),
      );
    } catch (err) {
      // Rollback on error
      setTodos(previousTodos);
      setError(`Failed to update: ${err.message}`);

      // Clear error after 3 seconds
      setTimeout(() => setError(null), 3000);
    }
  };

  const deleteTodo = async (todoId) => {
    const previousTodos = [...todos];

    // Optimistic delete - remove from UI immediately
    setTodos((prevTodos) => prevTodos.filter((t) => t.id !== todoId));

    try {
      const response = await fetch(`https://api.example.com/todos/${todoId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }
    } catch (err) {
      // Rollback - restore deleted todo
      setTodos(previousTodos);
      setError(`Failed to delete: ${err.message}`);
      setTimeout(() => setError(null), 3000);
    }
  };

  const addTodo = async (text) => {
    // Generate temporary ID
    const tempId = `temp-${Date.now()}`;
    const newTodo = { id: tempId, text, completed: false };

    // Optimistic add
    setTodos((prevTodos) => [...prevTodos, newTodo]);

    try {
      const response = await fetch("https://api.example.com/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, completed: false }),
      });

      if (!response.ok) {
        throw new Error("Failed to create todo");
      }

      const createdTodo = await response.json();

      // Replace temp ID with real ID from server
      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === tempId ? createdTodo : t)),
      );
    } catch (err) {
      // Remove optimistically added todo
      setTodos((prevTodos) => prevTodos.filter((t) => t.id !== tempId));
      setError(`Failed to add: ${err.message}`);
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div>
      <h2>Optimistic Todo List</h2>

      {error && (
        <div
          style={{
            padding: "10px",
            background: "#ffebee",
            color: "#c62828",
            marginBottom: "10px",
            borderRadius: "4px",
            animation: "shake 0.5s",
          }}
        >
          {error}
        </div>
      )}

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              opacity: todo.id.toString().startsWith("temp-") ? 0.6 : 1,
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <button onClick={() => addTodo("New Todo")}>Add Todo</button>
    </div>
  );
}

// Advanced: Optimistic Update with Queue
class OptimisticUpdateQueue {
  constructor() {
    this.queue = [];
    this.processing = false;
  }

  async add(operation) {
    this.queue.push(operation);

    if (!this.processing) {
      await this.process();
    }
  }

  async process() {
    this.processing = true;

    while (this.queue.length > 0) {
      const operation = this.queue.shift();

      try {
        await operation.execute();
      } catch (error) {
        operation.rollback();
        console.error("Operation failed:", error);
      }
    }

    this.processing = false;
  }
}

// Usage with Queue
function AdvancedTodoList() {
  const [todos, setTodos] = useState([]);
  const queueRef = useRef(new OptimisticUpdateQueue());

  const updateTodo = (todoId, updates) => {
    const previousTodos = [...todos];

    queueRef.current.add({
      execute: async () => {
        // Optimistic update
        setTodos((prev) =>
          prev.map((t) => (t.id === todoId ? { ...t, ...updates } : t)),
        );

        // API call
        const response = await fetch(
          `https://api.example.com/todos/${todoId}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updates),
          },
        );

        if (!response.ok) throw new Error("Update failed");
      },
      rollback: () => {
        setTodos(previousTodos);
      },
    });
  };

  return <div>{/* Component JSX */}</div>;
}
```

---

### Q15. How do you implement request/response transformation and interceptors?

**Answer:**
Interceptors allow you to modify requests before they're sent and responses before they're processed, enabling global error handling, authentication, logging, and data transformation. They provide a centralized way to handle cross-cutting concerns across all API calls.

**Example:**
An API service with request interceptors that add auth tokens and timestamp, and response interceptors that transform snake_case to camelCase, handle errors globally, and log all API activity for debugging.

**Code Snippet:**

```javascript
import axios from "axios";

// Data Transformation Utilities
const transformKeys = {
  toCamelCase: (obj) => {
    if (Array.isArray(obj)) {
      return obj.map((v) => transformKeys.toCamelCase(v));
    } else if (obj !== null && obj.constructor === Object) {
      return Object.keys(obj).reduce((result, key) => {
        const camelKey = key.replace(/_([a-z])/g, (_, letter) =>
          letter.toUpperCase(),
        );
        result[camelKey] = transformKeys.toCamelCase(obj[key]);
        return result;
      }, {});
    }
    return obj;
  },

  toSnakeCase: (obj) => {
    if (Array.isArray(obj)) {
      return obj.map((v) => transformKeys.toSnakeCase(v));
    } else if (obj !== null && obj.constructor === Object) {
      return Object.keys(obj).reduce((result, key) => {
        const snakeKey = key.replace(/([A-Z])/g, "_$1").toLowerCase();
        result[snakeKey] = transformKeys.toSnakeCase(obj[key]);
        return result;
      }, {});
    }
    return obj;
  },
};

// API Service with Interceptors
class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: "https://api.example.com",
      timeout: 15000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupRequestInterceptors();
    this.setupResponseInterceptors();
  }

  setupRequestInterceptors() {
    // Request Interceptor 1: Add Authentication
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("authToken");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    // Request Interceptor 2: Transform Data to snake_case
    this.client.interceptors.request.use(
      (config) => {
        if (config.data && typeof config.data === "object") {
          config.data = transformKeys.toSnakeCase(config.data);
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    // Request Interceptor 3: Add Request ID and Timestamp
    this.client.interceptors.request.use(
      (config) => {
        config.headers["X-Request-ID"] = `req-${Date.now()}-${Math.random()}`;
        config.headers["X-Request-Time"] = new Date().toISOString();

        console.log(
          `[API Request] ${config.method.toUpperCase()} ${config.url}`,
          {
            headers: config.headers,
            data: config.data,
          },
        );

        return config;
      },
      (error) => Promise.reject(error),
    );

    // Request Interceptor 4: Loading State (if needed)
    this.client.interceptors.request.use(
      (config) => {
        // Trigger global loading state
        window.dispatchEvent(new CustomEvent("api-request-start"));
        return config;
      },
      (error) => Promise.reject(error),
    );
  }

  setupResponseInterceptors() {
    // Response Interceptor 1: Transform Data to camelCase
    this.client.interceptors.response.use(
      (response) => {
        if (response.data) {
          response.data = transformKeys.toCamelCase(response.data);
        }
        return response;
      },
      (error) => Promise.reject(error),
    );

    // Response Interceptor 2: Extract Data
    this.client.interceptors.response.use(
      (response) => {
        console.log(`[API Response] ${response.config.url}`, response.data);

        // Return just the data
        return response.data;
      },
      (error) => Promise.reject(error),
    );

    // Response Interceptor 3: Global Error Handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const { config, response } = error;

        console.error(`[API Error] ${config?.url}`, {
          status: response?.status,
          data: response?.data,
          headers: response?.headers,
        });

        // Handle specific error codes
        if (response) {
          switch (response.status) {
            case 401:
              // Unauthorized - try to refresh token
              const refreshed = await this.handleTokenRefresh(config);
              if (refreshed) {
                return this.client(config); // Retry original request
              }
              // Redirect to login
              window.location.href = "/login";
              break;

            case 403:
              // Forbidden
              window.dispatchEvent(
                new CustomEvent("api-forbidden", {
                  detail: { message: response.data?.message },
                }),
              );
              break;

            case 404:
              // Not found
              break;

            case 422:
              // Validation error - transform errors to camelCase
              if (response.data?.errors) {
                error.validationErrors = transformKeys.toCamelCase(
                  response.data.errors,
                );
              }
              break;

            case 429:
              // Rate limit - implement retry with backoff
              const retryAfter = response.headers["retry-after"] || 5;
              await new Promise((resolve) =>
                setTimeout(resolve, retryAfter * 1000),
              );
              return this.client(config);

            case 500:
            case 502:
            case 503:
              // Server errors
              window.dispatchEvent(
                new CustomEvent("api-server-error", {
                  detail: { message: "Server error occurred" },
                }),
              );
              break;
          }
        } else if (error.code === "ECONNABORTED") {
          // Timeout
          window.dispatchEvent(new CustomEvent("api-timeout"));
        } else {
          // Network error
          window.dispatchEvent(new CustomEvent("api-network-error"));
        }

        return Promise.reject(error);
      },
    );

    // Response Interceptor 4: Stop Loading State
    this.client.interceptors.response.use(
      (response) => {
        window.dispatchEvent(new CustomEvent("api-request-end"));
        return response;
      },
      (error) => {
        window.dispatchEvent(new CustomEvent("api-request-end"));
        return Promise.reject(error);
      },
    );
  }

  async handleTokenRefresh(originalRequest) {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) return false;

      const response = await axios.post(
        "https://api.example.com/auth/refresh",
        {
          refresh_token: refreshToken,
        },
      );

      const { access_token } = response.data;
      localStorage.setItem("authToken", access_token);

      // Update the failed request with new token
      originalRequest.headers.Authorization = `Bearer ${access_token}`;
      return true;
    } catch (error) {
      return false;
    }
  }

  // API Methods
  get(url, config = {}) {
    return this.client.get(url, config);
  }

  post(url, data, config = {}) {
    return this.client.post(url, data, config);
  }

  put(url, data, config = {}) {
    return this.client.put(url, data, config);
  }

  patch(url, data, config = {}) {
    return this.client.patch(url, data, config);
  }

  delete(url, config = {}) {
    return this.client.delete(url, config);
  }
}

const api = new ApiService();
export default api;

// React Component Using API Service
import { useState, useEffect } from "react";
import api from "./apiService";

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Listen for global API events
    const handleServerError = (e) => {
      alert("Server error: " + e.detail.message);
    };

    const handleNetworkError = () => {
      alert("Network error - please check your connection");
    };

    window.addEventListener("api-server-error", handleServerError);
    window.addEventListener("api-network-error", handleNetworkError);

    return () => {
      window.removeEventListener("api-server-error", handleServerError);
      window.removeEventListener("api-network-error", handleNetworkError);
    };
  }, []);

  const loadUser = async () => {
    setLoading(true);
    setError(null);

    try {
      // API will automatically:
      // 1. Add auth token
      // 2. Transform request to snake_case
      // 3. Transform response to camelCase
      // 4. Extract data
      // 5. Handle errors globally

      const userData = await api.get("/user/profile");
      setUser(userData); // Already in camelCase
    } catch (err) {
      setError(err.validationErrors || err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (updates) => {
    try {
      // Send camelCase, API will transform to snake_case
      const updated = await api.patch("/user/profile", {
        firstName: updates.firstName,
        lastName: updates.lastName,
        phoneNumber: updates.phoneNumber,
      });

      setUser(updated); // Response transformed to camelCase
      alert("Profile updated successfully!");
    } catch (err) {
      if (err.validationErrors) {
        // Validation errors are already transformed to camelCase
        console.log("Validation errors:", err.validationErrors);
        Object.entries(err.validationErrors).forEach(([field, messages]) => {
          console.log(`${field}: ${messages.join(", ")}`);
        });
      }
    }
  };

  return (
    <div>
      <button onClick={loadUser}>Load Profile</button>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {JSON.stringify(error)}</p>}
      {user && (
        <div>
          <p>
            Name: {user.firstName} {user.lastName}
          </p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phoneNumber}</p>
        </div>
      )}
    </div>
  );
}
```

This comprehensive guide covers API handling in React from basic concepts to super advanced patterns, with practical examples and production-ready code snippets for interview preparation.
