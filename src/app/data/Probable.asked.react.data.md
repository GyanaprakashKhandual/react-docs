# Frontend Developer Interview Preparation Guide

## Job Description Analysis & Question Bank

---

## Table of Contents

1. [React.js Questions](#reactjs-questions)
2. [Next.js Questions](#nextjs-questions)
3. [Vue.js Questions](#vuejs-questions)
4. [TypeScript Questions](#typescript-questions)
5. [API Integration (REST & GraphQL)](#api-integration)
6. [WebSocket & Real-time Features](#websocket-real-time)
7. [Tailwind CSS Questions](#tailwind-css-questions)
8. [State Management Questions](#state-management)
9. [Performance Optimization](#performance-optimization)
10. [Code Quality & Best Practices](#code-quality-best-practices)

---

## React.js Questions

### Q1: Explain React Hooks and their rules. What are the most commonly used hooks?

**Answer:**
React Hooks are functions that let you use state and other React features in functional components without writing a class. They were introduced in React 16.8.

**Rules of Hooks:**

1. Only call hooks at the top level (not inside loops, conditions, or nested functions)
2. Only call hooks from React functional components or custom hooks
3. Hooks must be called in the same order every render

**Common Hooks:**

- `useState` - Manages state in functional components
- `useEffect` - Handles side effects (API calls, subscriptions, DOM manipulation)
- `useContext` - Accesses context values
- `useRef` - Creates mutable references that persist across renders
- `useMemo` - Memoizes expensive calculations
- `useCallback` - Memoizes callback functions
- `useReducer` - Alternative to useState for complex state logic

**Code Example:**

```jsx
import { useState, useEffect, useCallback, useMemo } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);

  // useEffect for side effects
  useEffect(() => {
    async function fetchUser() {
      setLoading(true);
      try {
        const response = await fetch(`/api/users/${userId}`);
        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [userId]); // Dependency array

  // useCallback to memoize function
  const handleLike = useCallback((postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  }, []);

  // useMemo for expensive calculations
  const totalLikes = useMemo(() => {
    return posts.reduce((sum, post) => sum + post.likes, 0);
  }, [posts]);

  if (loading) return Loading...;

  return (

      {user?.name}
      Total Likes: {totalLikes}
      {posts.map(post => (

      ))}

  );
}
```

---

### Q2: What is the difference between controlled and uncontrolled components?

**Answer:**
**Controlled Components:**

- Form data is handled by React component state
- Input values are controlled by React state
- Changes trigger state updates via event handlers
- Single source of truth (React state)

**Uncontrolled Components:**

- Form data is handled by the DOM itself
- Uses refs to access DOM values
- Form data is pulled when needed

**Code Example:**

```jsx
// Controlled Component
function ControlledForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return Submit;
}

// Uncontrolled Component
import { useRef } from "react";

function UncontrolledForm() {
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      username: usernameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };
    console.log("Form Data:", formData);
  };

  return Submit;
}
```

---

### Q3: Explain the Virtual DOM and how React's reconciliation works.

**Answer:**
The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React uses it to optimize UI updates.

**How it works:**

1. When state changes, React creates a new Virtual DOM tree
2. React compares (diffs) the new Virtual DOM with the previous one
3. React calculates the minimum set of changes needed
4. React updates only the changed parts in the real DOM (reconciliation)

**Benefits:**

- Batches multiple updates together
- Minimizes expensive DOM manipulations
- Improves performance for complex UIs

**Reconciliation Process:**

- React uses a "diffing" algorithm
- Elements of different types produce different trees
- Keys help identify which items have changed, been added, or removed

**Code Example:**

```jsx
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build Projects', completed: false }
  ]);

  const toggleTodo = (id) => {
    // React will diff only the changed item
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (

      {todos.map(todo => (
        // Key helps React identify which item changed
        <li
          key={todo.id}
          onClick={() => toggleTodo(todo.id)}
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none'
          }}
        >
          {todo.text}

      ))}

  );
}
```

---

### Q4: How do you optimize React component performance?

**Answer:**
**Optimization Techniques:**

1. **React.memo** - Prevents unnecessary re-renders
2. **useMemo** - Memoizes expensive calculations
3. **useCallback** - Memoizes callback functions
4. **Code Splitting** - Lazy loading with React.lazy
5. **Virtualization** - Render only visible items
6. **Avoid inline functions** - In JSX props
7. **Proper key usage** - In lists

**Code Example:**

```jsx
import { useState, useMemo, useCallback, memo, lazy, Suspense } from 'react';

// 1. React.memo - Component only re-renders if props change
const ExpensiveChild = memo(({ data, onUpdate }) => {
  console.log('ExpensiveChild rendered');
  return (

      {data.name}
      <button onClick={() => onUpdate(data.id)}>Update

  );
});

// 2. Code Splitting with React.lazy
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function OptimizedParent() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([
    { id: 1, name: 'Item 1', price: 100 },
    { id: 2, name: 'Item 2', price: 200 },
    { id: 3, name: 'Item 3', price: 300 }
  ]);

  // 3. useMemo - Expensive calculation only runs when dependencies change
  const totalPrice = useMemo(() => {
    console.log('Calculating total price...');
    return items.reduce((sum, item) => sum + item.price, 0);
  }, [items]);

  // 4. useCallback - Function reference stays same unless dependencies change
  const handleUpdate = useCallback((id) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? { ...item, price: item.price + 10 }
          : item
      )
    );
  }, []);

  return (

      Count: {count}
      <button onClick={() => setCount(c => c + 1)}>Increment

      Total Price: ${totalPrice}

      {items.map(item => (

      ))}

      {/* 5. Lazy loading with Suspense */}
      Loading...}>



  );
}

// 6. Virtualization Example (using react-window)
import { FixedSizeList } from 'react-window';

function VirtualizedList({ items }) {
  const Row = ({ index, style }) => (

      {items[index].name}

  );

  return (

      {Row}

  );
}
```

---

## Next.js Questions

### Q5: Explain the difference between SSR, SSG, and ISR in Next.js.

**Answer:**

**1. Server-Side Rendering (SSR)**

- Page is rendered on each request
- Always gets fresh data
- Good for dynamic, personalized content
- Uses `getServerSideProps`

**2. Static Site Generation (SSG)**

- Page is pre-rendered at build time
- Fastest performance
- Good for content that doesn't change often
- Uses `getStaticProps`

**3. Incremental Static Regeneration (ISR)**

- Combines SSG with periodic updates
- Regenerates pages in the background
- Best of both worlds
- Uses `getStaticProps` with `revalidate`

**Code Examples:**

```jsx
// 1. SSR - Server-Side Rendering
export async function getServerSideProps(context) {
  const { params, req, res, query } = context;

  const response = await fetch(`https://api.example.com/user/${params.id}`);
  const user = await response.json();

  return {
    props: {
      user,
      timestamp: new Date().toISOString()
    }
  };
}

export default function UserProfile({ user, timestamp }) {
  return (

      {user.name}
      Rendered at: {timestamp}

  );
}

// 2. SSG - Static Site Generation
export async function getStaticProps() {
  const response = await fetch('https://api.example.com/posts');
  const posts = await response.json();

  return {
    props: {
      posts
    }
  };
}

export async function getStaticPaths() {
  const response = await fetch('https://api.example.com/posts');
  const posts = await response.json();

  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }));

  return {
    paths,
    fallback: 'blocking' // or false, true
  };
}

export default function Post({ post }) {
  return (

      {post.title}
      {post.content}

  );
}

// 3. ISR - Incremental Static Regeneration
export async function getStaticProps() {
  const response = await fetch('https://api.example.com/products');
  const products = await response.json();

  return {
    props: {
      products
    },
    revalidate: 60 // Regenerate page every 60 seconds
  };
}

export default function Products({ products }) {
  return (

      Products
      {products.map(product => (

          {product.name}
          ${product.price}

      ))}

  );
}
```

---

### Q6: How does Next.js App Router differ from Pages Router?

**Answer:**

**App Router (Next.js 13+):**

- Uses the `app` directory
- Server Components by default
- Nested layouts
- Streaming and Suspense
- Route handlers (API routes)
- Better TypeScript support

**Pages Router (Traditional):**

- Uses the `pages` directory
- Client Components by default
- Page-level data fetching
- API routes in `pages/api`

**Code Examples:**

```jsx
// APP ROUTER

// app/layout.tsx - Root Layout
export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (


        Navigation
        {children}
        Footer


  );
}

// app/dashboard/layout.tsx - Nested Layout
export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (

      Sidebar
      {children}

  );
}

// app/dashboard/page.tsx - Server Component
async function getData() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // or 'force-cache'
  });
  return res.json();
}

export default async function DashboardPage() {
  const data = await getData();

  return (

      Dashboard
      {data.message}

  );
}

// app/products/[id]/page.tsx - Dynamic Route
interface Props {
  params: { id: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export default async function ProductPage({ params, searchParams }: Props) {
  const product = await fetch(`https://api.example.com/products/${params.id}`)
    .then(res => res.json());

  return (

      {product.name}
      {product.description}

  );
}

// app/api/users/route.ts - Route Handler
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('query');

  const users = await fetchUsers(query);

  return NextResponse.json({ users });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newUser = await createUser(body);

  return NextResponse.json({ user: newUser }, { status: 201 });
}

// app/users/client-component.tsx - Client Component
'use client'

import { useState } from 'react';

export default function ClientComponent() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}

  );
}

// PAGES ROUTER (for comparison)

// pages/dashboard.tsx
import { GetServerSideProps } from 'next';

interface Props {
  data: any;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return {
    props: { data }
  };
};

export default function Dashboard({ data }: Props) {
  return (

      Dashboard
      {data.message}

  );
}

// pages/api/users.ts
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    const users = await fetchUsers();
    res.status(200).json({ users });
  } else if (req.method === 'POST') {
    const newUser = await createUser(req.body);
    res.status(201).json({ user: newUser });
  }
}
```

---

### Q7: How do you implement middleware in Next.js?

**Answer:**
Middleware in Next.js allows you to run code before a request is completed. Common use cases include authentication, redirects, headers modification, and logging.

**Code Example:**

```typescript
// middleware.ts (root level)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 1. Authentication Check
  const token = request.cookies.get("token")?.value;
  const isAuthPage = request.nextUrl.pathname.startsWith("/login");
  const isProtectedRoute = request.nextUrl.pathname.startsWith("/dashboard");

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthPage && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 2. Add custom headers
  const response = NextResponse.next();
  response.headers.set("x-custom-header", "my-custom-value");
  response.headers.set("x-pathname", request.nextUrl.pathname);

  // 3. Modify response
  return response;
}

// Configure which routes to run middleware on
export const config = {
  matcher: ["/dashboard/:path*", "/login", "/api/:path*"],
};

// Advanced Middleware Example
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Rate limiting with Map (in production use Redis)
const rateLimit = new Map();

export function middleware(request: NextRequest) {
  const ip = request.ip || "unknown";
  const now = Date.now();
  const windowMs = 60000; // 1 minute
  const maxRequests = 100;

  // Rate Limiting
  const userRequests = rateLimit.get(ip) || [];
  const recentRequests = userRequests.filter(
    (timestamp: number) => now - timestamp < windowMs,
  );

  if (recentRequests.length >= maxRequests) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  recentRequests.push(now);
  rateLimit.set(ip, recentRequests);

  // Logging
  console.log(`${request.method} ${request.nextUrl.pathname} - IP: ${ip}`);

  // Geolocation-based redirect
  const country = request.geo?.country || "US";
  if (request.nextUrl.pathname === "/") {
    if (country === "GB") {
      return NextResponse.redirect(new URL("/uk", request.url));
    }
    if (country === "FR") {
      return NextResponse.redirect(new URL("/fr", request.url));
    }
  }

  // A/B Testing
  const response = NextResponse.next();
  const bucket = Math.random() < 0.5 ? "A" : "B";
  response.cookies.set("ab-test-bucket", bucket);

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
```

---

## Vue.js Questions

### Q8: Explain the Composition API vs Options API in Vue 3.

**Answer:**

**Options API:**

- Traditional Vue 2 style
- Organizes code by options (data, methods, computed, etc.)
- Can become difficult to maintain in large components

**Composition API:**

- Introduced in Vue 3
- Organizes code by logical concerns
- Better TypeScript support
- Easier to reuse logic
- More flexible and powerful

**Code Examples:**

```vue
<!-- OPTIONS API -->
<template>
  <div class="user-profile">
    <h1>{{ fullName }}</h1>
    <p>Posts: {{ posts.length }}</p>
    <button @click="fetchPosts">Load Posts</button>
    <ul>
      <li v-for="post in posts" :key="post.id">
        {{ post.title }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "UserProfile",
  props: {
    userId: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      user: null,
      posts: [],
      loading: false,
    };
  },
  computed: {
    fullName() {
      return `${this.user?.firstName} ${this.user?.lastName}`;
    },
  },
  methods: {
    async fetchUser() {
      this.loading = true;
      try {
        const response = await fetch(`/api/users/${this.userId}`);
        this.user = await response.json();
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
    async fetchPosts() {
      const response = await fetch(`/api/users/${this.userId}/posts`);
      this.posts = await response.json();
    },
  },
  mounted() {
    this.fetchUser();
  },
  watch: {
    userId(newId) {
      this.fetchUser();
    },
  },
};
</script>

<!-- COMPOSITION API -->
<template>
  <div class="user-profile">
    <h1>{{ fullName }}</h1>
    <p>Posts: {{ posts.length }}</p>
    <button @click="fetchPosts">Load Posts</button>
    <ul>
      <li v-for="post in posts" :key="post.id">
        {{ post.title }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";

interface User {
  id: number;
  firstName: string;
  lastName: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
}

const props = defineProps<{
  userId: number;
}>();

const user = ref<User | null>(null);
const posts = ref<Post[]>([]);
const loading = ref(false);

const fullName = computed(() => {
  return `${user.value?.firstName} ${user.value?.lastName}`;
});

async function fetchUser() {
  loading.value = true;
  try {
    const response = await fetch(`/api/users/${props.userId}`);
    user.value = await response.json();
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
}

async function fetchPosts() {
  const response = await fetch(`/api/users/${props.userId}/posts`);
  posts.value = await response.json();
}

onMounted(() => {
  fetchUser();
});

watch(
  () => props.userId,
  () => {
    fetchUser();
  },
);
</script>

<!-- COMPOSABLE - Reusable Logic -->
<!-- composables/useUser.ts -->
<script setup lang="ts">
import { ref, computed } from "vue";

export function useUser(userId: Ref<number>) {
  const user = ref<User | null>(null);
  const loading = ref(false);
  const error = ref<Error | null>(null);

  const fullName = computed(() => {
    return `${user.value?.firstName} ${user.value?.lastName}`;
  });

  async function fetchUser() {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch(`/api/users/${userId.value}`);
      if (!response.ok) throw new Error("Failed to fetch user");
      user.value = await response.json();
    } catch (e) {
      error.value = e as Error;
    } finally {
      loading.value = false;
    }
  }

  return {
    user,
    loading,
    error,
    fullName,
    fetchUser,
  };
}

// Usage in component
const { user, loading, error, fullName, fetchUser } = useUser(
  computed(() => props.userId),
);
</script>
```

---

## TypeScript Questions

### Q9: How do you type Props, State, and Events in React with TypeScript?

**Answer:**

**Code Examples:**

```typescript
// 1. TYPING PROPS

// Basic Props
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

const Button: React.FC = ({
  label,
  onClick,
  disabled = false,
  variant = 'primary'
}) => {
  return (

      {label}

  );
};

// Props with Children
interface CardProps {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Card: React.FC = ({ title, children, footer }) => {
  return (

      {title}
      {children}
      {footer && {footer}}

  );
};

// Generic Props
interface ListProps {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List({ items, renderItem, keyExtractor }: ListProps) {
  return (

      {items.map(item => (

          {renderItem(item)}

      ))}

  );
}

// Usage
interface User {
  id: number;
  name: string;
  email: string;
}

<List
  items={users}
  renderItem={(user) => {user.name}}
  keyExtractor={(user) => user.id}
/>

// 2. TYPING STATE

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

interface AppState {
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
}

function UserManagement() {
  const [state, setState] = useState({
    users: [],
    currentUser: null,
    loading: false,
    error: null
  });

  // Partial state update
  const updateState = (partial: Partial) => {
    setState(prev => ({ ...prev, ...partial }));
  };

  return ...;
}

// 3. TYPING EVENTS

interface FormElements extends HTMLFormControlsCollection {
  username: HTMLInputElement;
  email: HTMLInputElement;
  password: HTMLInputElement;
}

interface LoginFormElement extends HTMLFormElement {
  readonly elements: FormElements;
}

function LoginForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { username, email, password } = e.currentTarget.elements;

    console.log({
      username: username.value,
      email: email.value,
      password: password.value
    });
  };

  const handleInputChange = (e: React.ChangeEvent) => {
    const { name, value } = e.target;
    console.log(`${name}: ${value}`);
  };

  const handleClick = (e: React.MouseEvent) => {
    console.log('Button clicked', e.currentTarget);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      console.log('Enter pressed');
    }
  };

  return (




      Submit

  );
}

// 4. TYPING CUSTOM HOOKS

interface UseApiResult {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise;
}

function useApi(url: string): UseApiResult {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('API Error');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, loading, error, refetch: fetchData };
}

// Usage
interface Product {
  id: number;
  name: string;
  price: number;
}

function ProductList() {
  const { data, loading, error } = useApi('/api/products');

  if (loading) return Loading...;
  if (error) return Error: {error.message};

  return (

      {data?.map(product => (
        {product.name} - ${product.price}
      ))}

  );
}

// 5. TYPING CONTEXT

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);

  const login = async (email: string, password: string) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    const userData = await response.json();
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user
  };

  return {children};
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

---

## API Integration

### Q10: How do you handle REST API calls with error handling and loading states?

**Answer:**

**Code Examples:**

```typescript
// 1. CUSTOM HOOK FOR API CALLS

interface UseApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: any;
  headers?: HeadersInit;
}

interface UseApiState {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

function useApi(url: string, options?: UseApiOptions) {
  const [state, setState] = useState<UseApiState>({
    data: null,
    loading: false,
    error: null
  });

  const fetchData = async () => {
    setState({ data: null, loading: true, error: null });

    try {
      const response = await fetch(url, {
        method: options?.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers
        },
        body: options?.body ? JSON.stringify(options.body) : undefined
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error as Error
      });
    }
  };

  useEffect(() => {
    if (options?.method === 'GET' || !options?.method) {
      fetchData();
    }
  }, [url]);

  return { ...state, refetch: fetchData };
}

// 2. API SERVICE CLASS

class ApiService {
  private baseURL: string;
  private token: string | null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('token');
  }

  private async request(
    endpoint: string,
    options?: RequestInit
  ): Promise {
    const url = `${this.baseURL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options?.headers
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'API request failed');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async get(endpoint: string): Promise {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint: string, data: any): Promise {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async put(endpoint: string, data: any): Promise {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async delete(endpoint: string): Promise {
    return this.request(endpoint, { method: 'DELETE' });
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }
}

// Usage
const api = new ApiService('https://api.example.com');

// 3. REACT QUERY IMPLEMENTATION

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface User {
  id: number;
  name: string;
  email: string;
}

function UsersList() {
  const queryClient = useQueryClient();

  // Fetch users
  const { data: users, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3
  });

  // Create user mutation
  const createUser = useMutation({
    mutationFn: async (newUser: Omit) => {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      if (!response.ok) throw new Error('Failed to create user');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error) => {
      console.error('Error creating user:', error);
    }
  });

  // Delete user mutation
  const deleteUser = useMutation({
    mutationFn: async (userId: number) => {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete user');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  const handleCreateUser = () => {
    createUser.mutate({
      name: 'John Doe',
      email: 'john@example.com'
    });
  };

  if (isLoading) return Loading...;
  if (error) return Error: {error.message};

  return (


        {createUser.isPending ? 'Creating...' : 'Add User'}



        {users?.map((user: User) => (

            {user.name} - {user.email}
            <button
              onClick={() => deleteUser.mutate(user.id)}
              disabled={deleteUser.isPending}
            >
              Delete


        ))}


  );
}

// 4. AXIOS WITH INTERCEPTORS

import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 - refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post('/api/refresh', { refreshToken });
        const { token } = response.data;

        localStorage.setItem('token', token);
        originalRequest.headers.Authorization = `Bearer ${token}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Redirect to login
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
```

---

### Q11: How do you implement GraphQL queries and mutations in React?

**Answer:**

**Code Examples:**

```typescript
// 1. APOLLO CLIENT SETUP

import { ApolloClient, InMemoryCache, ApolloProvider, gql } from '@apollo/client';

const client = new ApolloClient({
  uri: 'https://api.example.com/graphql',
  cache: new InMemoryCache(),
  headers: {
    authorization: `Bearer ${localStorage.getItem('token')}` || ''
  }
});

function App() {
  return (



  );
}

// 2. QUERIES

import { useQuery, gql } from '@apollo/client';

const GET_USERS = gql`
  query GetUsers($limit: Int, $offset: Int) {
    users(limit: $limit, offset: $offset) {
      id
      name
      email
      posts {
        id
        title
      }
    }
  }
`;

interface User {
  id: string;
  name: string;
  email: string;
  posts: Post[];
}

interface Post {
  id: string;
  title: string;
}

function UsersList() {
  const { loading, error, data, refetch } = useQuery(
    GET_USERS,
    {
      variables: { limit: 10, offset: 0 },
      fetchPolicy: 'cache-first' // or 'network-only', 'cache-and-network'
    }
  );

  if (loading) return Loading...;
  if (error) return Error: {error.message};

  return (

      <button onClick={() => refetch()}>Refresh
      {data?.users.map(user => (

          {user.name}
          {user.email}
          Posts: {user.posts.length}

      ))}

  );
}

// 3. MUTATIONS

import { useMutation, gql } from '@apollo/client';

const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      name
      email
      createdAt
    }
  }
`;

const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
      id
      name
      email
      updatedAt
    }
  }
`;

const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id) {
      success
      message
    }
  }
`;

interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

function CreateUserForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [createUser, { data, loading, error }] = useMutation(CREATE_USER, {
    // Refetch queries after mutation
    refetchQueries: [{ query: GET_USERS }],

    // Or update cache manually
    update(cache, { data: { createUser } }) {
      const existingUsers = cache.readQuery({
        query: GET_USERS
      });

      if (existingUsers) {
        cache.writeQuery({
          query: GET_USERS,
          data: {
            users: [...existingUsers.users, createUser]
          }
        });
      }
    },

    onCompleted: (data) => {
      console.log('User created:', data.createUser);
      setFormData({ name: '', email: '', password: '' });
    },

    onError: (error) => {
      console.error('Error creating user:', error);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createUser({
      variables: {
        input: formData
      }
    });
  };

  return (

      <input
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Name"
      />
      <input
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
      />
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        placeholder="Password"
      />

        {loading ? 'Creating...' : 'Create User'}

      {error && Error: {error.message}}

  );
}

// 4. SUBSCRIPTIONS

import { useSubscription, gql } from '@apollo/client';

const MESSAGE_SUBSCRIPTION = gql`
  subscription OnMessageAdded($channelId: ID!) {
    messageAdded(channelId: $channelId) {
      id
      content
      author {
        id
        name
      }
      createdAt
    }
  }
`;

function ChatMessages({ channelId }: { channelId: string }) {
  const [messages, setMessages] = useState([]);

  const { data, loading } = useSubscription(MESSAGE_SUBSCRIPTION, {
    variables: { channelId },
    onSubscriptionData: ({ subscriptionData }) => {
      if (subscriptionData.data) {
        setMessages(prev => [...prev, subscriptionData.data.messageAdded]);
      }
    }
  });

  return (

      {messages.map(message => (

          {message.author.name}: {message.content}

      ))}

  );
}

// 5. LAZY QUERIES

import { useLazyQuery, gql } from '@apollo/client';

const SEARCH_USERS = gql`
  query SearchUsers($query: String!) {
    searchUsers(query: $query) {
      id
      name
      email
    }
  }
`;

function UserSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchUsers, { loading, data, error }] = useLazyQuery(SEARCH_USERS);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      searchUsers({ variables: { query: searchTerm } });
    }
  };

  return (

      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search users..."
      />

        {loading ? 'Searching...' : 'Search'}


      {error && Error: {error.message}}

      {data?.searchUsers.map(user => (

          {user.name} - {user.email}

      ))}

  );
}

// 6. FRAGMENTS

const USER_FRAGMENT = gql`
  fragment UserFields on User {
    id
    name
    email
    avatar
    createdAt
  }
`;

const GET_USER = gql`
  ${USER_FRAGMENT}
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserFields
      posts {
        id
        title
      }
    }
  }
`;

const UPDATE_USER_PROFILE = gql`
  ${USER_FRAGMENT}
  mutation UpdateUserProfile($id: ID!, $input: UpdateUserInput!) {
    updateUser(id: $id, input: $input) {
      ...UserFields
    }
  }
`;
```

---

## WebSocket & Real-time Features

### Q12: How do you implement WebSocket connections for real-time features?

**Answer:**

**Code Examples:**

```typescript
// 1. BASIC WEBSOCKET HOOK

import { useEffect, useRef, useState } from 'react';

interface UseWebSocketOptions {
  onMessage?: (data: any) => void;
  onError?: (error: Event) => void;
  onClose?: () => void;
  onOpen?: () => void;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

function useWebSocket(url: string, options: UseWebSocketOptions = {}) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState(null);
  const wsRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);
  const reconnectTimeoutRef = useRef();

  const {
    onMessage,
    onError,
    onClose,
    onOpen,
    reconnectInterval = 3000,
    maxReconnectAttempts = 5
  } = options;

  const connect = () => {
    try {
      const ws = new WebSocket(url);

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        reconnectAttemptsRef.current = 0;
        onOpen?.();
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        setLastMessage(data);
        onMessage?.(data);
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        onError?.(error);
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);
        onClose?.();

        // Auto-reconnect
        if (reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current++;
          console.log(`Reconnecting... Attempt ${reconnectAttemptsRef.current}`);
          reconnectTimeoutRef.current = setTimeout(connect, reconnectInterval);
        }
      };

      wsRef.current = ws;
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
    }
  };

  const sendMessage = (data: any) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket is not connected');
    }
  };

  const disconnect = () => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    wsRef.current?.close();
  };

  useEffect(() => {
    connect();

    return () => {
      disconnect();
    };
  }, [url]);

  return {
    isConnected,
    lastMessage,
    sendMessage,
    disconnect,
    reconnect: connect
  };
}

// 2. REAL-TIME CHAT APPLICATION

interface Message {
  id: string;
  userId: string;
  username: string;
  content: string;
  timestamp: Date;
}

function ChatRoom({ roomId, currentUser }: { roomId: string; currentUser: User }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [typingUsers, setTypingUsers] = useState([]);

  const { isConnected, sendMessage } = useWebSocket(
    `wss://api.example.com/chat/${roomId}`,
    {
      onMessage: (data) => {
        switch (data.type) {
          case 'message':
            setMessages(prev => [...prev, data.payload]);
            break;
          case 'typing':
            setTypingUsers(prev =>
              prev.includes(data.username)
                ? prev
                : [...prev, data.username]
            );
            setTimeout(() => {
              setTypingUsers(prev => prev.filter(u => u !== data.username));
            }, 3000);
            break;
          case 'user_joined':
            console.log(`${data.username} joined the room`);
            break;
          case 'user_left':
            console.log(`${data.username} left the room`);
            break;
        }
      },
      onOpen: () => {
        sendMessage({
          type: 'join',
          payload: { username: currentUser.name }
        });
      }
    }
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputValue.trim() && isConnected) {
      sendMessage({
        type: 'message',
        payload: {
          content: inputValue,
          userId: currentUser.id,
          username: currentUser.name,
          timestamp: new Date().toISOString()
        }
      });
      setInputValue('');
    }
  };

  const handleTyping = () => {
    if (isConnected) {
      sendMessage({
        type: 'typing',
        payload: { username: currentUser.name }
      });
    }
  };

  return (


        {isConnected ? (
          ● Connected
        ) : (
          ● Disconnected
        )}



        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${
              message.userId === currentUser.id ? 'own-message' : ''
            }`}
          >
            {message.username}:
            {message.content}

              {new Date(message.timestamp).toLocaleTimeString()}


        ))}


      {typingUsers.length > 0 && (

          {typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...

      )}


        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            handleTyping();
          }}
          placeholder="Type a message..."
          disabled={!isConnected}
        />

          Send



  );
}

// 3. REAL-TIME NOTIFICATIONS

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

function NotificationCenter() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const { isConnected, sendMessage } = useWebSocket(
    'wss://api.example.com/notifications',
    {
      onMessage: (data) => {
        if (data.type === 'notification') {
          const newNotification: Notification = {
            ...data.payload,
            read: false
          };
          setNotifications(prev => [newNotification, ...prev]);
          setUnreadCount(prev => prev + 1);

          // Show browser notification
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(newNotification.title, {
              body: newNotification.message,
              icon: '/notification-icon.png'
            });
          }
        }
      }
    }
  );

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));

    sendMessage({
      type: 'mark_read',
      payload: { notificationId: id }
    });
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
    setUnreadCount(0);

    sendMessage({
      type: 'mark_all_read'
    });
  };

  return (


        Notifications
        {unreadCount > 0 && (
          {unreadCount}
        )}
        Mark all as read



        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`notification ${notification.type} ${
              !notification.read ? 'unread' : ''
            }`}
            onClick={() => markAsRead(notification.id)}
          >
            {notification.title}
            {notification.message}

              {new Date(notification.timestamp).toLocaleString()}


        ))}


  );
}

// 4. REAL-TIME COLLABORATIVE EDITOR

interface EditorState {
  content: string;
  cursor: { line: number; column: number };
  userId: string;
}

function CollaborativeEditor({ documentId, currentUser }: any) {
  const [content, setContent] = useState('');
  const [collaborators, setCollaborators] = useState<Map>(
    new Map()
  );
  const timeoutRef = useRef();

  const { isConnected, sendMessage } = useWebSocket(
    `wss://api.example.com/documents/${documentId}`,
    {
      onMessage: (data) => {
        switch (data.type) {
          case 'content_update':
            if (data.userId !== currentUser.id) {
              setContent(data.content);
            }
            break;
          case 'cursor_update':
            setCollaborators(prev => {
              const updated = new Map(prev);
              updated.set(data.userId, data.state);
              return updated;
            });
            break;
          case 'user_joined':
            console.log(`${data.username} joined`);
            break;
          case 'user_left':
            setCollaborators(prev => {
              const updated = new Map(prev);
              updated.delete(data.userId);
              return updated;
            });
            break;
        }
      }
    }
  );

  const handleContentChange = (newContent: string) => {
    setContent(newContent);

    // Debounce sending updates
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      sendMessage({
        type: 'content_update',
        payload: {
          content: newContent,
          userId: currentUser.id
        }
      });
    }, 300);
  };

  return (


        {Array.from(collaborators.values()).map(collab => (

            {collab.userId}

        ))}


      <textarea
        value={content}
        onChange={(e) => handleContentChange(e.target.value)}
        disabled={!isConnected}
        placeholder="Start typing..."
      />

  );
}

// 5. SOCKET.IO IMPLEMENTATION

import { useEffect, useState } from 'react';
import io, { Socket } from 'socket.io-client';

function useSocketIO(url: string) {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const socketInstance = io(url, {
      transports: ['websocket'],
      autoConnect: true
    });

    socketInstance.on('connect', () => {
      console.log('Socket.IO connected');
      setIsConnected(true);
    });

    socketInstance.on('disconnect', () => {
      console.log('Socket.IO disconnected');
      setIsConnected(false);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [url]);

  return { socket, isConnected };
}

function LiveDashboard() {
  const [metrics, setMetrics] = useState({
    activeUsers: 0,
    totalSales: 0,
    serverLoad: 0
  });

  const { socket, isConnected } = useSocketIO('https://api.example.com');

  useEffect(() => {
    if (!socket) return;

    socket.on('metrics:update', (data) => {
      setMetrics(data);
    });

    socket.emit('metrics:subscribe');

    return () => {
      socket.off('metrics:update');
      socket.emit('metrics:unsubscribe');
    };
  }, [socket]);

  return (


        Status: {isConnected ? 'Connected' : 'Disconnected'}


        Active Users: {metrics.activeUsers}
        Total Sales: ${metrics.totalSales}
        Server Load: {metrics.serverLoad}%


  );
}
```

---

## Tailwind CSS Questions

### Q13: How do you create custom configurations and components with Tailwind CSS?

**Answer:**

**Code Examples:**

```javascript
// tailwind.config.js - Custom Configuration

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      // Custom colors
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        secondary: {
          DEFAULT: '#8b5cf6',
          light: '#a78bfa',
          dark: '#7c3aed',
        }
      },

      // Custom fonts
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        mono: ['Fira Code', 'monospace'],
      },

      // Custom spacing
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },

      // Custom border radius
      borderRadius: {
        '4xl': '2rem',
      },

      // Custom box shadows
      boxShadow: {
        'custom': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'custom-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },

      // Custom animations
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'bounce-slow': 'bounce-slow 3s infinite',
      },

      // Custom breakpoints
      screens: {
        'xs': '475px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
};

// COMPONENT EXAMPLES

// 1. Card Component
function Card({ title, description, image, badge }: CardProps) {
  return (

      {/* Image with overlay */}


        {badge && (

            {badge}

        )}


      {/* Content */}


          {title}


          {description}



      {/* Footer */}


          Learn More



  );
}

// 2. Button Variants using className composition
const buttonVariants = {
  primary: "bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500",
  secondary: "bg-secondary text-white hover:bg-secondary-dark focus:ring-secondary",
  outline: "border-2 border-primary-500 text-primary-500 hover:bg-primary-50 focus:ring-primary-500",
  ghost: "text-gray-700 hover:bg-gray-100 focus:ring-gray-500",
};

const buttonSizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

interface ButtonProps {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled
}: ButtonProps) {
  return (

      {children}

  );
}

// 3. Form with Tailwind
function ContactForm() {
  return (

      Contact Us




            First Name






            Last Name







          Email






          Message





        Send Message


  );
}

// 4. Responsive Grid Layout
function ProductGrid({ products }: { products: Product[] }) {
  return (


        {products.map(product => (




            {product.name}

              ${product.price}


        ))}


  );
}

// 5. Dark Mode Support
function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (




            My App

          <button
            onClick={() => setIsDark(!isDark)}
            className="rounded-lg bg-gray-200 p-2 dark:bg-gray-800"
          >
            {isDark ? '🌞' : '🌙'}






          This content adapts to dark mode!



  );
}
```

---

## State Management

### Q14: Compare Redux, Zustand, and Context API for state management.

**Answer:**

**Code Examples:**

```typescript
// 1. REDUX WITH REDUX TOOLKIT

// store.ts
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  currentUser: User | null;
}

const initialState: UserState = {
  users: [],
  loading: false,
  error: null,
  currentUser: null
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction) => {
      state.users = action.payload;
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction) => {
      state.error = action.payload;
      state.loading = false;
    },
    setCurrentUser: (state, action: PayloadAction) => {
      state.currentUser = action.payload;
    },
    addUser: (state, action: PayloadAction) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
    deleteUser: (state, action: PayloadAction) => {
      state.users = state.users.filter(u => u.id !== action.payload);
    }
  }
});

export const {
  setUsers,
  setLoading,
  setError,
  setCurrentUser,
  addUser,
  updateUser,
  deleteUser
} = userSlice.actions;

export const store = configureStore({
  reducer: {
    users: userSlice.reducer
  }
});

export type RootState = ReturnType;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch();
export const useAppSelector: TypedUseSelectorHook = useSelector;

// Component using Redux
function UserList() {
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector(state => state.users);

  useEffect(() => {
    async function fetchUsers() {
      dispatch(setLoading(true));
      try {
        const response = await fetch('/api/users');
        const data = await response.json();
        dispatch(setUsers(data));
      } catch (err) {
        dispatch(setError(err.message));
      }
    }
    fetchUsers();
  }, [dispatch]);

  const handleDelete = (id: number) => {
    dispatch(deleteUser(id));
  };

  if (loading) return Loading...;
  if (error) return Error: {error};

  return (

      {users.map(user => (

          {user.name}
          <button onClick={() => handleDelete(user.id)}>Delete

      ))}

  );
}

// 2. ZUSTAND

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface UserStore {
  users: User[];
  loading: boolean;
  error: string | null;
  currentUser: User | null;

  // Actions
  fetchUsers: () => Promise;
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: number) => void;
  setCurrentUser: (user: User | null) => void;
}

export const useUserStore = create()(
  devtools(
    persist(
      (set, get) => ({
        users: [],
        loading: false,
        error: null,
        currentUser: null,

        fetchUsers: async () => {
          set({ loading: true, error: null });
          try {
            const response = await fetch('/api/users');
            const data = await response.json();
            set({ users: data, loading: false });
          } catch (error) {
            set({ error: error.message, loading: false });
          }
        },

        addUser: (user) => {
          set(state => ({ users: [...state.users, user] }));
        },

        updateUser: (updatedUser) => {
          set(state => ({
            users: state.users.map(user =>
              user.id === updatedUser.id ? updatedUser : user
            )
          }));
        },

        deleteUser: (id) => {
          set(state => ({
            users: state.users.filter(user => user.id !== id)
          }));
        },

        setCurrentUser: (user) => {
          set({ currentUser: user });
        }
      }),
      {
        name: 'user-storage' // localStorage key
      }
    )
  )
);

// Component using Zustand
function UserListZustand() {
  const { users, loading, error, fetchUsers, deleteUser } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) return Loading...;
  if (error) return Error: {error};

  return (

      {users.map(user => (

          {user.name}
          <button onClick={() => deleteUser(user.id)}>Delete

      ))}

  );
}

// Zustand - Selectors for performance
function UserProfile({ userId }: { userId: number }) {
  // Only re-renders when this specific user changes
  const user = useUserStore(
    state => state.users.find(u => u.id === userId)
  );

  return {user?.name};
}

// 3. CONTEXT API

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      fetchCurrentUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const response = await fetch('/api/me');
      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error('Failed to fetch user:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const { user, token } = await response.json();
      localStorage.setItem('token', token);
      setUser(user);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    loading
  };

  return {children};
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// Component using Context
function UserProfile() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return Please log in;
  }

  return (

      {user?.name}
      Logout

  );
}

// 4. COMPARISON

/*
REDUX:
✅ Best for large applications
✅ Time-travel debugging
✅ Middleware support
✅ Strong ecosystem
❌ Boilerplate code
❌ Learning curve

ZUSTAND:
✅ Minimal boilerplate
✅ Easy to learn
✅ Great performance
✅ Built-in devtools
✅ TypeScript friendly
❌ Smaller ecosystem

CONTEXT API:
✅ Built into React
✅ No extra dependencies
✅ Simple for small apps
❌ Performance issues with frequent updates
❌ Prop drilling alternative only
❌ No built-in devtools

RECOMMENDATION:
- Small apps: Context API
- Medium apps: Zustand
- Large/Complex apps: Redux Toolkit
*/
```

---

## Performance Optimization

### Q15: What techniques do you use to optimize React application performance?

**Answer:**

**Code Examples:**

```typescript
// 1. CODE SPLITTING & LAZY LOADING

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// 2. MEMOIZATION

import { memo, useMemo, useCallback } from 'react';

interface ListItem {
  id: number;
  name: string;
  price: number;
}

// Memo component - prevents re-render if props haven't changed
const ExpensiveListItem = memo(({ item, onDelete }: {
  item: ListItem;
  onDelete: (id: number) => void;
}) => {
  console.log('Rendering item:', item.name);

  return (
    <div className="list-item">
      <h3>{item.name}</h3>
      <p>${item.price}</p>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
});

function ProductList() {
  const [items, setItems] = useState<ListItem[]>([]);
  const [filter, setFilter] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // useMemo - expensive calculation only runs when dependencies change
  const filteredAndSortedItems = useMemo(() => {
    console.log('Filtering and sorting...');

    let result = items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    );

    result.sort((a, b) => {
      return sortOrder === 'asc'
        ? a.price - b.price
        : b.price - a.price;
    });

    return result;
  }, [items, filter, sortOrder]);

  // useCallback - function reference stays the same
  const handleDelete = useCallback((id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  return (
    <div>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter..."
      />

      <button onClick={() => setSortOrder(order =>
        order === 'asc' ? 'desc' : 'asc'
      )}>
        Sort {sortOrder === 'asc' ? '↑' : '↓'}
      </button>

      {filteredAndSortedItems.map(item => (
        <ExpensiveListItem
          key={item.id}
          item={item}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

// 3. VIRTUALIZATION - Large Lists

import { FixedSizeList } from 'react-window';

function VirtualizedList({ items }: { items: any[] }) {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style} className="list-row">
      <h3>{items[index].name}</h3>
      <p>{items[index].description}</p>
    </div>
  );

  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={80}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}

// 4. DEBOUNCING & THROTTLING

import { useState, useEffect, useRef } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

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

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // This only runs 500ms after user stops typing
      performSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  async function performSearch(term: string) {
    const results = await fetch(`/api/search?q=${term}`);
    // Handle results...
  }

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
    />
  );
}

// Throttle hook
function useThrottle<T>(value: T, interval: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= interval) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, interval - (Date.now() - lastRan.current));

    return () => {
      clearTimeout(handler);
    };
  }, [value, interval]);

  return throttledValue;
}

// 5. IMAGE OPTIMIZATION

function OptimizedImage({ src, alt }: { src: string; alt: string }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Intersection Observer for lazy loading
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && imgRef.current) {
          imgRef.current.src = src;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [src]);

  return (
    <div className="relative">
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <img
        ref={imgRef}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading="lazy"
      />
    </div>
  );
}
```
