# React Advanced - Questions and Answers

## Q1. What is Server-Side Rendering (SSR) and how does it work in React?

**Answer:**
Server-Side Rendering (SSR) is the process of rendering React components on the server and sending the fully rendered HTML to the client. The server executes React code, generates HTML markup, and sends it to the browser where React hydrates it to make it interactive. SSR improves initial page load performance, SEO, and provides better user experience on slow networks. Frameworks like Next.js and Remix provide built-in SSR capabilities for React applications.

**Example:**
When a user visits an e-commerce product page, instead of sending an empty HTML shell and waiting for JavaScript to load and fetch data, SSR sends fully rendered HTML with product details, images, and reviews. Search engines can immediately index this content, and users see the page instantly while React hydrates in the background to add interactivity like "Add to Cart" functionality.

**Code Snippet:**

```javascript
// Next.js SSR example
export async function getServerSideProps(context) {
  const { params, req, res, query } = context;

  // Fetch data on server
  const product = await fetch(
    `https://api.example.com/products/${params.id}`,
  ).then((r) => r.json());

  // Set cache headers
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=10, stale-while-revalidate=59",
  );

  // Return props to component
  return {
    props: {
      product,
      userAgent: req.headers["user-agent"] || null,
    },
  };
}

export default function ProductPage({ product, userAgent }) {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

// React SSR from scratch with Express
import express from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

const server = express();

server.get("*", async (req, res) => {
  // Fetch data needed for initial render
  const initialData = await fetchDataForRoute(req.path);

  // Render React app to string
  const appHtml = renderToString(
    <StaticRouter location={req.url}>
      <App initialData={initialData} />
    </StaticRouter>,
  );

  // Send HTML with hydration data
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>SSR App</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <div id="root">${appHtml}</div>
        <script>
          window.__INITIAL_DATA__ = ${JSON.stringify(initialData)};
        </script>
        <script src="/bundle.js"></script>
      </body>
    </html>
  `;

  res.send(html);
});

server.listen(3000);

// Client-side hydration
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const initialData = window.__INITIAL_DATA__;
delete window.__INITIAL_DATA__;

hydrateRoot(
  document.getElementById("root"),
  <BrowserRouter>
    <App initialData={initialData} />
  </BrowserRouter>,
);

// SSR with data fetching
function ProductList({ products }) {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}

// Server-side data fetching
export async function getServerSideProps() {
  try {
    const products = await fetchProducts();

    return {
      props: { products },
    };
  } catch (error) {
    return {
      props: { products: [] },
    };
  }
}

// Streaming SSR (React 18+)
import { renderToPipeableStream } from "react-dom/server";

server.get("*", (req, res) => {
  const { pipe } = renderToPipeableStream(<App />, {
    onShellReady() {
      res.setHeader("Content-Type", "text/html");
      pipe(res);
    },
    onShellError(error) {
      res.statusCode = 500;
      res.send("Server error");
    },
  });
});
```

---

## Q2. What is Static Site Generation (SSG) and when should we use it?

**Answer:**
Static Site Generation (SSG) is the process of pre-rendering pages at build time, generating static HTML files that can be served directly without server processing. SSG provides the fastest possible page loads, excellent SEO, and low hosting costs since pages are just static files. It's ideal for content that doesn't change frequently like blogs, documentation, marketing pages, and portfolio sites. Next.js getStaticProps and getStaticPaths enable SSG with data fetching.

**Example:**
A blog with hundreds of articles can pre-render all pages at build time. When deployed to a CDN, articles load instantly worldwide with no server computation. When you publish a new article or update content, you trigger a rebuild. The site remains blazingly fast, costs almost nothing to host, and works perfectly even if your API goes down since everything is static HTML.

**Code Snippet:**

```javascript
// Next.js SSG with getStaticProps
export async function getStaticProps() {
  // Fetch data at build time
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());

  return {
    props: {
      posts,
    },
    revalidate: 3600, // ISR: Regenerate page every hour
  };
}

export default function BlogPage({ posts }) {
  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}

// Dynamic routes with SSG
export async function getStaticPaths() {
  // Fetch all post IDs
  const posts = await fetch('https://api.example.com/posts').then(r => r.json());

  // Generate paths for all posts
  const paths = posts.map(post => ({
    params: { id: post.id.toString() },
  }));

  return {
    paths,
    fallback: 'blocking', // or true, false
  };
}

export async function getStaticProps({ params }) {
  // Fetch individual post data
  const post = await fetch(`https://api.example.com/posts/${params.id}`).then(r => r.json());

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
    },
    revalidate: 60, // Regenerate every minute
  };
}

export default function PostPage({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}

// Incremental Static Regeneration (ISR)
export async function getStaticProps() {
  const data = await fetchData();

  return {
    props: { data },
    revalidate: 10, // Regenerate page every 10 seconds if requested
  };
}

// Fallback options explained
export async function getStaticPaths() {
  return {
    paths: [
      { params: { id: '1' } },
      { params: { id: '2' } },
    ],
    fallback: false, // 404 for non-generated pages
    // fallback: true, // Show loading, generate on-demand, cache
    // fallback: 'blocking', // SSR on-demand, then cache
  };
}

// Complex SSG with multiple data sources
export async function getStaticProps() {
  const [posts, categories, settings] = await Promise.all([
    fetch('https://api.example.com/posts').then(r => r.json()),
    fetch('https://api.example.com/categories').then(r => r.json()),
    fetch('https://api.example.com/settings').then(r => r.json()),
  ]);

  return {
    props: {
      posts,
      categories,
      settings,
    },
    revalidate: 300, // 5 minutes
  };
}

// Conditional SSG based on environment
export async function getStaticProps() {
  if (process.env.NODE_ENV === 'development') {
    return {
      props: {
        data: mockData,
      },
    };
  }

  const data = await fetchRealData();

  return {
    props: { data },
    revalidate: 60,
  };
}

// SSG with error handling
export async function getStaticProps() {
  try {
    const data = await fetch('https://api.example.com/data').then(r => {
      if (!r.ok) throw new Error('Failed to fetch');
      return r.json();
    });

    return {
      props: { data },
      revalidate: 60,
    };
  } catch (error) {
    console.error('SSG Error:', error);

    return {
      props: {
        data: null,
        error: error.message,
      },
      revalidate: 10, // Retry more frequently on error
    };
  }
}

// Preview mode for CMS
export default function handler(req, res) {
  res.setPreviewData({ userId: req.query.userId });
  res.redirect(req.query.redirect || '/');
}

export async function getStaticProps({ preview, previewData }) {
  const data = preview
    ? await fetchDraftContent(previewData.userId)
    : await fetchPublishedContent();

  return {
    props: { data },
  };
}

// On-demand revalidation (Next.js 12.2+)
export default async function handler(req, res) {
  // Check secret to validate request
  if (req.query.secret !== process.env.REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid token' });
  }

  try {
    // Revalidate specific path
    await res.revalidate('/blog/post-1');
    return res.json({ revalidated: true });
  } catch (err) {
    return res.status(500).send('Error revalidating');
  }
}
```

---

## Q3. What is React Server Components and how do they differ from Client Components?

**Answer:**
React Server Components (RSC) are components that render exclusively on the server and never ship JavaScript to the client. They have direct access to server resources like databases and filesystems, can use async/await at the component level, and significantly reduce bundle size. Client Components are traditional React components marked with 'use client' directive that run in the browser. RSCs enable zero-bundle-size server-side data fetching while maintaining the component-based architecture.

**Example:**
A product page can use a Server Component to fetch product data directly from the database without an API layer, render reviews from another service, and access file system for images. Only interactive parts like "Add to Cart" button, rating widget, or image carousel need to be Client Components. The server handles 90% of the work, sending minimal JavaScript to the client for interactivity.

**Code Snippet:**

```javascript
// app/page.jsx - Server Component (default)
import { db } from '@/lib/database';
import ProductList from './ProductList';
import CartButton from './CartButton'; // Client Component

export default async function ProductsPage() {
  // Direct database access - only possible in Server Components
  const products = await db.query('SELECT * FROM products WHERE active = true');

  // Can read from file system
  const settings = await fs.readFile('./config.json', 'utf-8');

  return (
    <div>
      <h1>Products</h1>
      <ProductList products={products} />
    </div>
  );
}

// ProductList.jsx - Server Component
export default function ProductList({ products }) {
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// ProductCard.jsx - Server Component
import AddToCartButton from './AddToCartButton'; // Client Component

export default async function ProductCard({ product }) {
  // Fetch additional data
  const reviews = await fetch(`https://api.example.com/reviews/${product.id}`)
    .then(r => r.json());

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <p>Rating: {averageRating.toFixed(1)}</p>
      {/* Client Component for interactivity */}
      <AddToCartButton productId={product.id} />
    </div>
  );
}

// AddToCartButton.jsx - Client Component
'use client';

import { useState } from 'react';

export default function AddToCartButton({ productId }) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await fetch('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    });
    setLoading(false);
  };

  return (
    <button onClick={handleClick} disabled={loading}>
      {loading ? 'Adding...' : 'Add to Cart'}
    </button>
  );
}

// Server Component with streaming
import { Suspense } from 'react';
import SlowComponent from './SlowComponent';

export default function Page() {
  return (
    <div>
      <h1>Fast Content</h1>
      <p>This renders immediately</p>

      <Suspense fallback={<div>Loading slow content...</div>}>
        <SlowComponent />
      </Suspense>
    </div>
  );
}

async function SlowComponent() {
  // This delays only this component, not the whole page
  const data = await fetch('https://slow-api.example.com/data').then(r => r.json());

  return <div>{data.content}</div>;
}

// Mixing Server and Client Components
// layout.jsx - Server Component
import ClientProvider from './ClientProvider';

export default function Layout({ children }) {
  return (
    <html>
      <body>
        <ClientProvider>
          {children}
        </ClientProvider>
      </body>
    </html>
  );
}

// ClientProvider.jsx - Client Component
'use client';

import { useState, createContext } from 'react';

export const AppContext = createContext();

export default function ClientProvider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}

// Server Actions
// actions.js
'use server';

import { db } from '@/lib/database';
import { revalidatePath } from 'next/cache';

export async function createPost(formData) {
  const title = formData.get('title');
  const content = formData.get('content');

  await db.query(
    'INSERT INTO posts (title, content) VALUES (?, ?)',
    [title, content]
  );

  revalidatePath('/posts');
  return { success: true };
}

// Form.jsx - Client Component
'use client';

import { createPost } from './actions';

export default function PostForm() {
  return (
    <form action={createPost}>
      <input name="title" required />
      <textarea name="content" required />
      <button type="submit">Create Post</button>
    </form>
  );
}

// Passing Server Components as props to Client Components
// Page.jsx - Server Component
import ClientWrapper from './ClientWrapper';
import ServerSidebar from './ServerSidebar';

export default async function Page() {
  const data = await fetchData();

  return (
    <ClientWrapper sidebar={<ServerSidebar data={data} />}>
      <MainContent />
    </ClientWrapper>
  );
}

// ClientWrapper.jsx - Client Component
'use client';

import { useState } from 'react';

export default function ClientWrapper({ children, sidebar }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <button onClick={() => setIsOpen(!isOpen)}>Toggle Sidebar</button>
      {isOpen && sidebar}
      <main>{children}</main>
    </div>
  );
}
```

---

## Q4. What is Concurrent Rendering and React 18 features?

**Answer:**
Concurrent Rendering allows React to work on multiple tasks simultaneously and interrupt rendering work to handle urgent updates. React 18 introduced features like automatic batching, transitions, Suspense improvements, and concurrent features. It enables React to keep the app responsive during expensive renders by prioritizing user interactions over background updates. useTransition and useDeferredValue hooks let you mark updates as non-urgent, preventing them from blocking the UI.

**Example:**
In a search interface with a large results list, when the user types, concurrent rendering can prioritize updating the input field immediately while deferring the expensive filtering of 10,000 results. The input stays responsive with no lag, while the results update shortly after. Without concurrent features, the entire UI would freeze on each keystroke as React processes the massive list update.

**Code Snippet:**

```javascript
import { useState, useTransition, useDeferredValue, Suspense } from "react";

// useTransition for non-urgent updates
function SearchApp() {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;

    // Urgent: Update input immediately
    setQuery(value);

    // Non-urgent: Defer expensive search
    startTransition(() => {
      const searchResults = expensiveSearch(value);
      setResults(searchResults);
    });
  };

  return (
    <div>
      <input value={query} onChange={handleChange} placeholder="Search..." />
      {isPending && <p>Searching...</p>}
      <ResultsList results={results} />
    </div>
  );
}

// useDeferredValue for derived state
function FilteredList({ items }) {
  const [filter, setFilter] = useState("");

  // Defer filtering expensive list
  const deferredFilter = useDeferredValue(filter);

  // This uses deferred value, so it doesn't block input
  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(deferredFilter.toLowerCase()),
    );
  }, [items, deferredFilter]);

  // Check if update is pending
  const isStale = filter !== deferredFilter;

  return (
    <div>
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter items"
      />
      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        {filteredItems.map((item) => (
          <div key={item.id}>{item.name}</div>
        ))}
      </div>
    </div>
  );
}

// Automatic batching (React 18)
function AutoBatchingExample() {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);

  // React 18: Both updates batched automatically, even in async
  const handleClick = async () => {
    await fetch("/api/data");

    // Both updates batched into single re-render
    setCount((c) => c + 1);
    setFlag((f) => !f);
  };

  // React 17: Would cause 2 re-renders
  // React 18: Only 1 re-render
  const handleTimeout = () => {
    setTimeout(() => {
      setCount((c) => c + 1);
      setFlag((f) => !f);
    }, 1000);
  };

  console.log("Rendered"); // Logs once in React 18, twice in React 17

  return (
    <div>
      <button onClick={handleClick}>Async Update</button>
      <button onClick={handleTimeout}>Timeout Update</button>
      <p>Count: {count}</p>
      <p>Flag: {flag.toString()}</p>
    </div>
  );
}

// Opt out of automatic batching if needed
import { flushSync } from "react-dom";

function OptOutBatching() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    flushSync(() => {
      setCount((c) => c + 1); // First render
    });

    flushSync(() => {
      setCount((c) => c + 1); // Second render
    });
  };

  return <button onClick={handleClick}>Count: {count}</button>;
}

// Suspense with concurrent rendering
function UserProfile({ userId }) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileDetails userId={userId} />
      <Suspense fallback={<PostsSkeleton />}>
        <ProfilePosts userId={userId} />
      </Suspense>
    </Suspense>
  );
}

async function ProfileDetails({ userId }) {
  const user = await fetchUser(userId);
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.bio}</p>
    </div>
  );
}

async function ProfilePosts({ userId }) {
  const posts = await fetchPosts(userId);
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}

// useTransition with navigation
import { useTransition } from "react";
import { useRouter } from "next/navigation";

function NavigationExample() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const navigate = (path) => {
    startTransition(() => {
      router.push(path);
    });
  };

  return (
    <nav>
      <button onClick={() => navigate("/dashboard")}>
        Dashboard {isPending && "..."}
      </button>
      <button onClick={() => navigate("/profile")}>
        Profile {isPending && "..."}
      </button>
    </nav>
  );
}

// Complex concurrent rendering example
function DataDashboard() {
  const [tab, setTab] = useState("overview");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (newTab) => {
    startTransition(() => {
      setTab(newTab);
    });
  };

  return (
    <div>
      <div className="tabs">
        <button
          onClick={() => handleTabChange("overview")}
          className={tab === "overview" ? "active" : ""}
        >
          Overview
        </button>
        <button
          onClick={() => handleTabChange("analytics")}
          className={tab === "analytics" ? "active" : ""}
        >
          Analytics
        </button>
        <button
          onClick={() => handleTabChange("reports")}
          className={tab === "reports" ? "active" : ""}
        >
          Reports
        </button>
      </div>

      {isPending && <div className="loading-overlay">Loading...</div>}

      <div style={{ opacity: isPending ? 0.7 : 1 }}>
        {tab === "overview" && <OverviewTab />}
        {tab === "analytics" && <AnalyticsTab />}
        {tab === "reports" && <ReportsTab />}
      </div>
    </div>
  );
}

// useDeferredValue with expensive component
function ExpensiveList({ items, query }) {
  const deferredQuery = useDeferredValue(query);

  const filteredItems = useMemo(() => {
    // Expensive operation
    return items.filter((item) => {
      // Simulate expensive search
      const matches = item.data
        .toLowerCase()
        .includes(deferredQuery.toLowerCase());
      return matches;
    });
  }, [items, deferredQuery]);

  return (
    <div>
      {filteredItems.map((item, i) => (
        <ExpensiveItem key={i} data={item} />
      ))}
    </div>
  );
}

function ExpensiveItem({ data }) {
  // Simulate expensive render
  const startTime = performance.now();
  while (performance.now() - startTime < 1) {
    // Busy wait
  }

  return <div>{data.name}</div>;
}
```

---

## Q5. What is React Fiber Architecture and how does it work?

**Answer:**
React Fiber is the reconciliation engine that powers React 16 and later versions. It's a complete rewrite of React's core algorithm that enables incremental rendering, pausing work, prioritizing updates, and concurrent features. Fiber breaks rendering work into units that can be paused, aborted, or reused. Each Fiber node represents a component instance with information about its type, props, state, and relationships to other components in the tree.

**Example:**
When you update state in a large application, Fiber doesn't block the browser for the entire update. It breaks work into small chunks, renders a few components, checks if there's user input or animations that need attention, pauses the render, handles the urgent work, then resumes. This keeps the app responsive even during expensive updates, unlike the old stack reconciler which blocked until complete.

**Code Snippet:**

```javascript
// Fiber node structure (conceptual)
const fiber = {
  // Component identity
  type: "div", // Component type
  key: null,

  // Props and state
  pendingProps: { className: "container" },
  memoizedProps: { className: "container" },
  memoizedState: { count: 0 },

  // Relationships
  return: parentFiber, // Parent fiber
  child: firstChildFiber, // First child
  sibling: nextSiblingFiber, // Next sibling

  // Effects
  effectTag: "Update", // What needs to be done
  nextEffect: null, // Linked list of effects

  // Priority
  lanes: 1, // Update priority
  childLanes: 1, // Child priorities

  // Alternate for double buffering
  alternate: workInProgressFiber,
};

// Understanding Fiber work loop (simplified)
function workLoop(deadline) {
  let shouldYield = false;

  while (nextUnitOfWork && !shouldYield) {
    // Perform work on one fiber
    nextUnitOfWork = performUnitOfWork(nextUnitOfWork);

    // Check if we should yield to browser
    shouldYield = deadline.timeRemaining() < 1;
  }

  if (nextUnitOfWork) {
    // More work to do, schedule next chunk
    requestIdleCallback(workLoop);
  } else {
    // All work done, commit changes to DOM
    commitRoot();
  }
}

// Fiber traversal
function performUnitOfWork(fiber) {
  // 1. Begin work: process this fiber
  beginWork(fiber);

  // 2. Traverse children
  if (fiber.child) {
    return fiber.child;
  }

  // 3. No children, complete this fiber
  let nextFiber = fiber;
  while (nextFiber) {
    completeWork(nextFiber);

    // 4. Move to sibling if exists
    if (nextFiber.sibling) {
      return nextFiber.sibling;
    }

    // 5. Move up to parent
    nextFiber = nextFiber.return;
  }

  return null;
}

// Priority lanes (React 18)
const SyncLane = 1; // Sync updates (user input)
const InputContinuousLane = 2; // Continuous input (scroll)
const DefaultLane = 16; // Normal updates
const TransitionLane = 64; // Transitions
const IdleLane = 536870912; // Idle updates

function scheduleUpdate(fiber, lane) {
  // Mark fiber and ancestors with update lane
  let node = fiber;
  while (node !== null) {
    node.lanes |= lane;
    node = node.return;
  }

  // Schedule work based on priority
  if (lane === SyncLane) {
    performSyncWorkOnRoot(root);
  } else {
    scheduleCallback(performConcurrentWorkOnRoot, root);
  }
}

// Double buffering with Fiber
class FiberTree {
  constructor() {
    // Current tree (displayed)
    this.current = null;

    // Work-in-progress tree (being built)
    this.workInProgress = null;
  }

  render(element) {
    // Create or reuse alternate
    if (this.current === null) {
      this.workInProgress = createFiber(element);
    } else {
      this.workInProgress = this.current.alternate || createFiber(element);
      this.workInProgress.alternate = this.current;
    }

    // Perform work
    workLoop();

    // Swap trees when done
    this.current = this.workInProgress;
    this.workInProgress = null;
  }
}

// Effect list building
function completeWork(fiber) {
  // Process this fiber
  const parent = fiber.return;

  if (parent) {
    // Add effects to parent's list
    if (fiber.effectTag !== "NoWork") {
      if (parent.lastEffect !== null) {
        parent.lastEffect.nextEffect = fiber;
        parent.lastEffect = fiber;
      } else {
        parent.firstEffect = fiber;
        parent.lastEffect = fiber;
      }
    }

    // Append child effects
    if (fiber.firstEffect !== null) {
      if (parent.lastEffect !== null) {
        parent.lastEffect.nextEffect = fiber.firstEffect;
        parent.lastEffect = fiber.lastEffect;
      } else {
        parent.firstEffect = fiber.firstEffect;
        parent.lastEffect = fiber.lastEffect;
      }
    }
  }
}

// Commit phase (synchronous)
function commitRoot(root) {
  // Commit all effects at once
  let nextEffect = root.firstEffect;

  // Before mutation phase
  while (nextEffect !== null) {
    commitBeforeMutationEffects(nextEffect);
    nextEffect = nextEffect.nextEffect;
  }

  // Mutation phase
  nextEffect = root.firstEffect;
  while (nextEffect !== null) {
    commitMutationEffects(nextEffect);
    nextEffect = nextEffect.nextEffect;
  }

  // Switch current tree
  root.current = root.finishedWork;

  // Layout phase
  nextEffect = root.firstEffect;
  while (nextEffect !== null) {
    commitLayoutEffects(nextEffect);
    nextEffect = nextEffect.nextEffect;
  }
}

// Understanding reconciliation with keys
function reconcileChildren(currentFiber, newChildren) {
  let oldFiber = currentFiber.child;
  let prevSibling = null;

  for (let i = 0; i < newChildren.length; i++) {
    const newChild = newChildren[i];
    let newFiber = null;

    // Check if we can reuse old fiber
    const sameType = oldFiber && newChild.type === oldFiber.type;

    if (sameType) {
      // Update existing fiber
      newFiber = {
        type: oldFiber.type,
        props: newChild.props,
        stateNode: oldFiber.stateNode,
        return: currentFiber,
        alternate: oldFiber,
        effectTag: "Update",
      };
    } else {
      // Create new fiber
      newFiber = {
        type: newChild.type,
        props: newChild.props,
        return: currentFiber,
        effectTag: "Placement",
      };

      if (oldFiber) {
        oldFiber.effectTag = "Deletion";
      }
    }

    // Build sibling list
    if (i === 0) {
      currentFiber.child = newFiber;
    } else {
      prevSibling.sibling = newFiber;
    }

    prevSibling = newFiber;
    oldFiber = oldFiber?.sibling;
  }
}

// Time slicing visualization
function TimeSlicingDemo() {
  const [items, setItems] = useState([]);

  const handleClick = () => {
    // React breaks this into chunks
    const newItems = Array.from({ length: 5000 }, (_, i) => ({
      id: i,
      value: Math.random(),
    }));

    setItems(newItems);
  };

  return (
    <div>
      <button onClick={handleClick}>Generate 5000 Items</button>
      <ul>
        {items.map((item) => (
          <SlowItem key={item.id} data={item} />
        ))}
      </ul>
    </div>
  );
}

function SlowItem({ data }) {
  // Simulate slow component
  const start = performance.now();
  while (performance.now() - start < 0.5) {}

  return <li>{data.value}</li>;
}
```

---

## Q6. What is Render Props pattern and when to use it?

**Answer:**
Render Props is a pattern where a component accepts a function as a prop that returns React elements, enabling code reuse and component composition. The component with the render prop manages state or logic and delegates rendering to the function, allowing consumers to control what gets rendered. This pattern provides flexibility for sharing stateful logic between components without using HOCs or hooks, though hooks are now the preferred approach for most cases.

**Example:**
A Mouse tracker component manages mouse position state and provides it to any component via render props. Different components can use the same mouse tracking logic but render completely different UIs: one shows coordinates, another moves an element, another shows a tooltip. The mouse tracking logic is reused without duplicating code or forcing specific UI rendering.

**Code Snippet:**

```javascript
// Basic render props example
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

// Using the render prop
function App() {
  return (
    <div>
      <MouseTracker
        render={({ x, y }) => (
          <h1>
            Mouse position: {x}, {y}
          </h1>
        )}
      />

      <MouseTracker
        render={({ x, y }) => (
          <div style={{ position: "absolute", left: x, top: y }}>🎯</div>
        )}
      />
    </div>
  );
}

// Children as function (render props variant)
function DataFetcher({ url, children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return children({ data, loading, error });
}

// Usage
function UserProfile() {
  return (
    <DataFetcher url="/api/user">
      {({ data, loading, error }) => {
        if (loading) return <div>Loading...</div>;
        if (error) return <div>Error: {error.message}</div>;
        return <div>Welcome, {data.name}!</div>;
      }}
    </DataFetcher>
  );
}

// Toggle component with render props
function Toggle({ initial = false, children }) {
  const [on, setOn] = useState(initial);

  const toggle = () => setOn((prev) => !prev);
  const setOff = () => setOn(false);
  const setOn = () => setOn(true);

  return children({
    on,
    toggle,
    setOff,
    setOn,
  });
}

// Usage with multiple render patterns
function ToggleDemo() {
  return (
    <div>
      <Toggle>
        {({ on, toggle }) => (
          <div>
            <button onClick={toggle}>{on ? "ON" : "OFF"}</button>
            {on && <p>Content is visible</p>}
          </div>
        )}
      </Toggle>

      <Toggle initial={true}>
        {({ on, setOff, setOn }) => (
          <div>
            <button onClick={setOn}>Show</button>
            <button onClick={setOff}>Hide</button>
            {on && <Modal />}
          </div>
        )}
      </Toggle>
    </div>
  );
}

// Infinite scroll with render props
function InfiniteScroll({ loadMore, hasMore, children }) {
  const observerRef = useRef();
  const loadingRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      },
      { threshold: 1 },
    );

    if (loadingRef.current) {
      observer.observe(loadingRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore, hasMore]);

  return (
    <>
      {children}
      {hasMore && (
        <div ref={loadingRef} style={{ height: 50 }}>
          Loading more...
        </div>
      )}
    </>
  );
}

// Usage
function PostsList() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    const newPosts = await fetchPosts(page);
    setPosts((prev) => [...prev, ...newPosts]);
    setPage((prev) => prev + 1);
    setHasMore(newPosts.length > 0);
  };

  return (
    <InfiniteScroll loadMore={loadMore} hasMore={hasMore}>
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </InfiniteScroll>
  );
}

// Form validation with render props
function FormValidator({ rules, children }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (name, value) => {
    const rule = rules[name];
    if (!rule) return null;

    if (rule.required && !value) {
      return "This field is required";
    }

    if (rule.minLength && value.length < rule.minLength) {
      return `Minimum length is ${rule.minLength}`;
    }

    if (rule.pattern && !rule.pattern.test(value)) {
      return rule.message || "Invalid format";
    }

    return null;
  };

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));

    const error = validate(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {};
    Object.keys(rules).forEach((name) => {
      const error = validate(name, values[name]);
      if (error) newErrors[name] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      return values;
    }

    return null;
  };

  return children({
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
  });
}

// Usage
function SignupForm() {
  return (
    <FormValidator
      rules={{
        email: {
          required: true,
          pattern: /\S+@\S+\.\S+/,
          message: "Invalid email",
        },
        password: {
          required: true,
          minLength: 8,
        },
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
      }) => (
        <form
          onSubmit={(e) => {
            const result = handleSubmit(e);
            if (result) {
              console.log("Form valid:", result);
            }
          }}
        >
          <input
            name="email"
            value={values.email || ""}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
          />
          {touched.email && errors.email && (
            <span className="error">{errors.email}</span>
          )}

          <input
            name="password"
            type="password"
            value={values.password || ""}
            onChange={(e) => handleChange("password", e.target.value)}
            onBlur={() => handleBlur("password")}
          />
          {touched.password && errors.password && (
            <span className="error">{errors.password}</span>
          )}

          <button type="submit">Sign Up</button>
        </form>
      )}
    </FormValidator>
  );
}

// Comparison: Render Props vs Hooks
// Render Props
function withMouse(Component) {
  return (props) => (
    <MouseTracker render={(mouse) => <Component {...props} mouse={mouse} />} />
  );
}

// Hooks (preferred modern approach)
function useMouse() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return position;
}

function MouseComponent() {
  const { x, y } = useMouse();
  return (
    <div>
      {x}, {y}
    </div>
  );
}
```

---

## Q7. What is Compound Components pattern and how to implement it?

**Answer:**
Compound Components is a pattern where multiple components work together as a cohesive unit, sharing implicit state without prop drilling. Parent and child components communicate through React Context or cloning elements with additional props. This pattern provides a flexible API where components can be composed in different ways while maintaining internal logic consistency. It's commonly used in UI libraries for components like Select, Tabs, Accordion, and Menu.

**Example:**
A Tab component system where Tabs, TabList, TabPanels, and TabPanel work together. You can arrange these components however you want in the markup, and they automatically coordinate which tab is active. The parent manages state while children access it without explicit props, creating a clean, composable API that looks natural in JSX.

**Code Snippet:**

```javascript
import {
  createContext,
  useContext,
  useState,
  Children,
  cloneElement,
} from "react";

// Tab compound component
const TabContext = createContext();

function Tabs({ defaultIndex = 0, children }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  return (
    <TabContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div className="tabs">{children}</div>
    </TabContext.Provider>
  );
}

function TabList({ children }) {
  return <div className="tab-list">{children}</div>;
}

function Tab({ index, children }) {
  const { activeIndex, setActiveIndex } = useContext(TabContext);
  const isActive = activeIndex === index;

  return (
    <button
      className={`tab ${isActive ? "active" : ""}`}
      onClick={() => setActiveIndex(index)}
    >
      {children}
    </button>
  );
}

function TabPanels({ children }) {
  return <div className="tab-panels">{children}</div>;
}

function TabPanel({ index, children }) {
  const { activeIndex } = useContext(TabContext);

  if (activeIndex !== index) return null;

  return <div className="tab-panel">{children}</div>;
}

// Attach components to parent
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panels = TabPanels;
Tabs.Panel = TabPanel;

// Usage
function App() {
  return (
    <Tabs defaultIndex={0}>
      <Tabs.List>
        <Tabs.Tab index={0}>Profile</Tabs.Tab>
        <Tabs.Tab index={1}>Settings</Tabs.Tab>
        <Tabs.Tab index={2}>Notifications</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panels>
        <Tabs.Panel index={0}>
          <h2>Profile Content</h2>
        </Tabs.Panel>
        <Tabs.Panel index={1}>
          <h2>Settings Content</h2>
        </Tabs.Panel>
        <Tabs.Panel index={2}>
          <h2>Notifications Content</h2>
        </Tabs.Panel>
      </Tabs.Panels>
    </Tabs>
  );
}

// Accordion compound component
const AccordionContext = createContext();

function Accordion({ allowMultiple = false, children }) {
  const [expandedItems, setExpandedItems] = useState([]);

  const toggleItem = (index) => {
    setExpandedItems((prev) => {
      if (prev.includes(index)) {
        return prev.filter((i) => i !== index);
      }

      if (allowMultiple) {
        return [...prev, index];
      }

      return [index];
    });
  };

  return (
    <AccordionContext.Provider value={{ expandedItems, toggleItem }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ index, children }) {
  const { expandedItems, toggleItem } = useContext(AccordionContext);
  const isExpanded = expandedItems.includes(index);

  return (
    <div className="accordion-item">
      {Children.map(children, (child) => {
        return cloneElement(child, { isExpanded, toggleItem, index });
      })}
    </div>
  );
}

function AccordionHeader({ isExpanded, toggleItem, index, children }) {
  return (
    <button className="accordion-header" onClick={() => toggleItem(index)}>
      {children}
      <span>{isExpanded ? "−" : "+"}</span>
    </button>
  );
}

function AccordionPanel({ isExpanded, children }) {
  if (!isExpanded) return null;

  return <div className="accordion-panel">{children}</div>;
}

Accordion.Item = AccordionItem;
Accordion.Header = AccordionHeader;
Accordion.Panel = AccordionPanel;

// Usage
function FAQs() {
  return (
    <Accordion allowMultiple={true}>
      <Accordion.Item index={0}>
        <Accordion.Header>What is React?</Accordion.Header>
        <Accordion.Panel>
          React is a JavaScript library for building user interfaces.
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item index={1}>
        <Accordion.Header>Why use React?</Accordion.Header>
        <Accordion.Panel>
          React provides component-based architecture and virtual DOM.
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}

// Select compound component with advanced features
const SelectContext = createContext();

function Select({ value, onChange, placeholder, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(value);

  const selectValue = (newValue) => {
    setInternalValue(newValue);
    onChange?.(newValue);
    setIsOpen(false);
  };

  const toggleOpen = () => setIsOpen((prev) => !prev);

  return (
    <SelectContext.Provider
      value={{
        value: internalValue,
        isOpen,
        toggleOpen,
        selectValue,
        placeholder,
      }}
    >
      <div className="select-container">{children}</div>
    </SelectContext.Provider>
  );
}

function SelectTrigger({ children }) {
  const { toggleOpen } = useContext(SelectContext);

  return (
    <button className="select-trigger" onClick={toggleOpen}>
      {children}
    </button>
  );
}

function SelectValue() {
  const { value, placeholder } = useContext(SelectContext);

  if (!value) {
    return <span className="placeholder">{placeholder}</span>;
  }

  return <span>{value}</span>;
}

function SelectContent({ children }) {
  const { isOpen } = useContext(SelectContext);

  if (!isOpen) return null;

  return <div className="select-content">{children}</div>;
}

function SelectItem({ value, children }) {
  const { value: selectedValue, selectValue } = useContext(SelectContext);
  const isSelected = selectedValue === value;

  return (
    <div
      className={`select-item ${isSelected ? "selected" : ""}`}
      onClick={() => selectValue(value)}
    >
      {children}
      {isSelected && <span>✓</span>}
    </div>
  );
}

Select.Trigger = SelectTrigger;
Select.Value = SelectValue;
Select.Content = SelectContent;
Select.Item = SelectItem;

// Usage
function CountrySelector() {
  const [country, setCountry] = useState("");

  return (
    <Select
      value={country}
      onChange={setCountry}
      placeholder="Select a country"
    >
      <Select.Trigger>
        <Select.Value />
      </Select.Trigger>

      <Select.Content>
        <Select.Item value="us">United States</Select.Item>
        <Select.Item value="uk">United Kingdom</Select.Item>
        <Select.Item value="ca">Canada</Select.Item>
        <Select.Item value="au">Australia</Select.Item>
      </Select.Content>
    </Select>
  );
}

// Modal compound component with portal
import { createPortal } from "react-dom";

const ModalContext = createContext();

function Modal({ isOpen, onClose, children }) {
  return (
    <ModalContext.Provider value={{ isOpen, onClose }}>
      {children}
    </ModalContext.Provider>
  );
}

function ModalTrigger({ children }) {
  const { onClose } = useContext(ModalContext);

  return cloneElement(children, {
    onClick: () => onClose?.(false),
  });
}

function ModalContent({ children }) {
  const { isOpen, onClose } = useContext(ModalContext);

  if (!isOpen) return null;

  return createPortal(
    <div className="modal-overlay" onClick={() => onClose?.(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  );
}

function ModalHeader({ children }) {
  return <div className="modal-header">{children}</div>;
}

function ModalBody({ children }) {
  return <div className="modal-body">{children}</div>;
}

function ModalFooter({ children }) {
  return <div className="modal-footer">{children}</div>;
}

function ModalClose({ children }) {
  const { onClose } = useContext(ModalContext);

  return cloneElement(children, {
    onClick: () => onClose?.(false),
  });
}

Modal.Trigger = ModalTrigger;
Modal.Content = ModalContent;
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
Modal.Close = ModalClose;

// Usage
function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal isOpen={isOpen} onClose={setIsOpen}>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal.Content>
        <Modal.Header>
          <h2>Modal Title</h2>
          <Modal.Close>
            <button>×</button>
          </Modal.Close>
        </Modal.Header>

        <Modal.Body>
          <p>Modal content goes here</p>
        </Modal.Body>

        <Modal.Footer>
          <Modal.Close>
            <button>Cancel</button>
          </Modal.Close>
          <button>Confirm</button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
```

---

## Q8. What is State Management with Redux and Redux Toolkit?

**Answer:**
Redux is a predictable state management library that maintains application state in a single store, with state changes handled by pure reducer functions responding to dispatched actions. Redux Toolkit (RTK) is the official recommended approach that simplifies Redux with utilities like createSlice, configureStore, and createAsyncThunk. RTK reduces boilerplate, includes Redux DevTools and middleware by default, and enforces best practices like immutable updates with Immer.

**Example:**
An e-commerce app manages user authentication, shopping cart, products, and orders across many components. Redux provides a single source of truth where any component can access cart items, dispatch add/remove actions, and automatically update all UI displaying cart data. Redux DevTools lets you time-travel through state changes, making debugging complex state interactions straightforward.

**Code Snippet:**

```javascript
// store.js - Configure store with Redux Toolkit
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import cartReducer from './features/cart/cartSlice';
import productsReducer from './features/products/productsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    products: productsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// features/cart/cartSlice.js - Create slice with reducers
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    total: 0,
  },
  reducers: {
    addItem: (state, action) => {
      // Immer allows "mutating" logic
      const existingItem = state.items.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);

      if (item) {
        item.quantity = quantity;
        state.total = state.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// features/products/productsSlice.js - Async thunks
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (category, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/products?category=${category}`);
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
    filter: 'all',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setFilter } = productsSlice.actions;
export default productsSlice.reducer;

// App.jsx - Provide store
import { Provider } from 'react-redux';
import { store } from './store';

function App() {
  return (
    <Provider store={store}>
      <CartContainer />
      <ProductsList />
    </Provider>
  );
}

// Components using Redux
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from './features/cart/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => dispatch(addItem(product))}>
        Add to Cart
      </button>
    </div>
  );
}

function CartSummary() {
  const { items, total } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Cart ({items.length} items)</h2>
      {items.map(item => (
        <div key={item.id}>
          <span>{item.name} x {item.quantity}</span>
          <button onClick={() => dispatch(removeItem(item.id))}>
            Remove
          </button>
        </div>
      ))}
      <p>Total: ${total.toFixed(2)}</p>
    </div>
  );
}

// Selectors with reselect
import { createSelector } from '@reduxjs/toolkit';

const selectCartItems = state => state.cart.items;
const selectFilter = state => state.products.filter;

export const selectFilteredProducts = createSelector(
  [state => state.products.items, selectFilter],
  (products, filter) => {
    if (filter === 'all') return products;
    return products.filter(p => p.category === filter);
  }
);

export const selectCartTotal = createSelector(
  [selectCartItems],
  (items) => items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
);

// Using selectors
function ProductsList() {
  const products = useSelector(selectFilteredProducts);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts('electronics'));
  }, [dispatch]);

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// RTK Query for API calls
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Products', 'Cart'],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (category) => `/products?category=${category}`,
      providesTags: ['Products'],
    }),

    getProduct: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Products', id }],
    }),

    addToCart: builder.mutation({
      query: (product) => ({
        url: '/cart',
        method: 'POST',
        body: product,
      }),
      invalidatesTags: ['Cart'],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery, useAddToCartMutation } = api;

// Using RTK Query
function ProductsWithRTKQuery() {
  const { data: products, isLoading, error } = useGetProductsQuery('electronics');
  const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <button
            onClick={() => addToCart(product)}
            disabled={isAdding}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

// Middleware example
const loggerMiddleware = (store) => (next) => (action) => {
  console.log('Dispatching:', action);
  const result = next(action);
  console.log('Next state:', store.getState());
  return result;
};

// Add to store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});
```

---

## Q9. What is Zustand and how is it different from Redux?

**Answer:**
Zustand is a lightweight state management library that provides a simple, unopinionated API with minimal boilerplate. Unlike Redux, Zustand doesn't require providers, actions, or reducers - you just create a store with a hook and use it directly in components. It supports middleware, selectors, and can work with React's concurrent features. Zustand is easier to learn, faster to implement, and produces smaller bundles than Redux while still being powerful enough for complex applications.

**Example:**
Building a todo app with Zustand requires just creating a store with state and methods, then using the hook in components. No Provider wrapping, no action creators, no reducer switch statements. Add a todo by calling `addTodo()` directly. The same app in Redux needs store configuration, slice creation, action types, reducers, and Provider setup - significantly more code for the same functionality.

**Code Snippet:**

```javascript
// stores/useStore.js - Create Zustand store
import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

const useStore = create(
  devtools(
    persist(
      (set, get) => ({
        // State
        count: 0,
        user: null,
        todos: [],

        // Actions
        increment: () => set((state) => ({ count: state.count + 1 })),
        decrement: () => set((state) => ({ count: state.count - 1 })),
        reset: () => set({ count: 0 }),

        setUser: (user) => set({ user }),
        logout: () => set({ user: null }),

        addTodo: (text) => set((state) => ({
          todos: [
            ...state.todos,
            { id: Date.now(), text, completed: false }
          ]
        })),

        toggleTodo: (id) => set((state) => ({
          todos: state.todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          )
        })),

        removeTodo: (id) => set((state) => ({
          todos: state.todos.filter(todo => todo.id !== id)
        })),

        clearCompleted: () => set((state) => ({
          todos: state.todos.filter(todo => !todo.completed)
        })),

        // Computed values
        completedCount: () => get().todos.filter(t => t.completed).length,
      }),
      {
        name: 'app-storage', // LocalStorage key
        partialize: (state) => ({ // Only persist these
          user: state.user,
          todos: state.todos,
        }),
      }
    )
  )
);

export default useStore;

// Components using Zustand (no Provider needed!)
function Counter() {
  // Subscribe to specific state
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  const decrement = useStore((state) => state.decrement);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

function TodoList() {
  // Select only what you need
  const todos = useStore((state) => state.todos);
  const addTodo = useStore((state) => state.addTodo);
  const toggleTodo = useStore((state) => state.toggleTodo);
  const removeTodo = useStore((state) => state.removeTodo);

  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input);
      setInput('');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add todo"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => removeTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Async actions
const useStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  fetchUser: async (id) => {
    set({ loading: true, error: null });

    try {
      const response = await fetch(`/api/users/${id}`);
      const user = await response.json();
      set({ user, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  updateUser: async (id, updates) => {
    set({ loading: true });

    try {
      const response = await fetch(`/api/users/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
      const user = await response.json();
      set({ user, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));

// Using async actions
function UserProfile() {
  const { user, loading, error, fetchUser } = useStore();

  useEffect(() => {
    fetchUser(123);
  }, [fetchUser]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return null;

  return <div>{user.name}</div>;
}

// Slices pattern for large stores
const createUserSlice = (set, get) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
});

const createCartSlice = (set, get) => ({
  items: [],
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  total: () => {
    const items = get().items;
    return items.reduce((sum, item) => sum + item.price, 0);
  },
});

const useStore = create((set, get) => ({
  ...createUserSlice(set, get),
  ...createCartSlice(set, get),
}));

// Zustand with Immer for complex updates
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const useStore = create(
  immer((set) => ({
    nested: {
      deep: {
        value: 0
      }
    },

    updateNested: () => set((state) => {
      // Immer allows mutation-style updates
      state.nested.deep.value += 1;
    }),
  }))
);

// Selectors for performance
import { shallow } from 'zustand/shallow';

function Component() {
  // Bad: Re-renders on any state change
  const store = useStore();

  // Good: Re-renders only when user changes
  const user = useStore((state) => state.user);

  // Good: Re-renders only when user or settings change
  const { user, settings } = useStore(
    (state) => ({ user: state.user, settings: state.settings }),
    shallow
  );

  return <div>{user.name}</div>;
}

// Zustand with TypeScript
interface State {
  count: number;
  user: User | null;
  increment: () => void;
  setUser: (user: User) => void;
}

const useStore = create<State>((set) => ({
  count: 0,
  user: null,
  increment: () => set((state) => ({ count: state.count + 1 })),
  setUser: (user) => set({ user }),
}));

// Subscribe to changes outside components
const unsubscribe = useStore.subscribe(
  (state) => state.count,
  (count) => console.log('Count changed:', count)
);

// Get state outside components
const count = useStore.getState().count;
useStore.getState().increment();

// Middleware composition
import { create } from 'zustand';
import { persist, devtools, subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        (set) => ({
          // Your state
        })
      ),
      { name: 'storage' }
    )
  )
);
```

---

## Q10. What is Web Workers in React and how to use them?

**Answer:**
Web Workers allow running JavaScript in background threads separate from the main UI thread, preventing heavy computations from blocking the interface. React applications can offload expensive operations like data processing, image manipulation, or complex calculations to workers. Workers communicate with the main thread via message passing and cannot directly access the DOM. This enables truly responsive UIs even during intensive processing tasks.

**Example:**
Processing a CSV file with 100,000 rows would freeze the UI for several seconds. Moving this to a Web Worker keeps the interface responsive - users can still interact with the app, see loading indicators, or even navigate away while processing continues in the background. Once complete, the worker sends results back to update the UI without any lag.

**Code Snippet:**

```javascript
// worker.js - Web Worker file
self.addEventListener("message", (e) => {
  const { type, data } = e.data;

  switch (type) {
    case "PROCESS_DATA":
      const result = processLargeDataset(data);
      self.postMessage({ type: "PROCESSING_COMPLETE", result });
      break;

    case "CALCULATE":
      const answer = expensiveCalculation(data);
      self.postMessage({ type: "CALCULATION_COMPLETE", answer });
      break;

    case "PARSE_CSV":
      const rows = parseCSV(data);
      self.postMessage({ type: "CSV_PARSED", rows });
      break;
  }
});

function processLargeDataset(data) {
  // Simulate expensive operation
  return data.map((item) => ({
    ...item,
    processed: true,
    value: item.value * 2,
  }));
}

function expensiveCalculation(n) {
  let result = 0;
  for (let i = 0; i < n; i++) {
    result += Math.sqrt(i) * Math.random();
  }
  return result;
}

function parseCSV(csvText) {
  const lines = csvText.split("\n");
  const headers = lines[0].split(",");

  return lines.slice(1).map((line) => {
    const values = line.split(",");
    return headers.reduce((obj, header, index) => {
      obj[header] = values[index];
      return obj;
    }, {});
  });
}

// useWorker.js - Custom hook for Web Workers
import { useEffect, useRef, useState } from "react";

function useWorker(workerPath) {
  const workerRef = useRef(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Create worker
    workerRef.current = new Worker(workerPath);

    // Listen for messages
    workerRef.current.onmessage = (e) => {
      setData(e.data);
      setLoading(false);
    };

    // Handle errors
    workerRef.current.onerror = (e) => {
      setError(e.message);
      setLoading(false);
    };

    // Cleanup
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerPath]);

  const postMessage = (message) => {
    setLoading(true);
    setError(null);
    workerRef.current?.postMessage(message);
  };

  return { data, loading, error, postMessage };
}

// Component using Web Worker
function DataProcessor() {
  const { data, loading, error, postMessage } = useWorker("/worker.js");
  const [input, setInput] = useState("");

  const handleProcess = () => {
    const largeDataset = Array.from({ length: 100000 }, (_, i) => ({
      id: i,
      value: Math.random() * 1000,
    }));

    postMessage({
      type: "PROCESS_DATA",
      data: largeDataset,
    });
  };

  return (
    <div>
      <button onClick={handleProcess} disabled={loading}>
        {loading ? "Processing..." : "Process Data"}
      </button>

      {error && <div>Error: {error}</div>}

      {data && (
        <div>
          <p>Processed {data.result.length} items</p>
          <p>First result: {JSON.stringify(data.result[0])}</p>
        </div>
      )}
    </div>
  );
}

// CSV Parser with progress updates
// worker.js - with progress
self.addEventListener("message", (e) => {
  if (e.data.type === "PARSE_CSV") {
    const lines = e.data.csvText.split("\n");
    const headers = lines[0].split(",");
    const results = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",");
      const row = headers.reduce((obj, header, index) => {
        obj[header] = values[index];
        return obj;
      }, {});

      results.push(row);

      // Report progress every 1000 rows
      if (i % 1000 === 0) {
        self.postMessage({
          type: "PROGRESS",
          progress: (i / lines.length) * 100,
        });
      }
    }

    self.postMessage({
      type: "COMPLETE",
      results,
    });
  }
});

// Component with progress
function CSVParser() {
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const workerRef = useRef(null);

  useEffect(() => {
    workerRef.current = new Worker("/csv-worker.js");

    workerRef.current.onmessage = (e) => {
      if (e.data.type === "PROGRESS") {
        setProgress(e.data.progress);
      } else if (e.data.type === "COMPLETE") {
        setResults(e.data.results);
        setProgress(100);
      }
    };

    return () => workerRef.current?.terminate();
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      workerRef.current.postMessage({
        type: "PARSE_CSV",
        csvText: e.target.result,
      });
    };

    reader.readAsText(file);
  };

  return (
    <div>
      <input type="file" accept=".csv" onChange={handleFileUpload} />

      {progress > 0 && progress < 100 && (
        <div>
          <progress value={progress} max="100" />
          <span>{progress.toFixed(1)}%</span>
        </div>
      )}

      {results && (
        <div>
          <p>Parsed {results.length} rows</p>
          <table>
            <thead>
              <tr>
                {Object.keys(results[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.slice(0, 10).map((row, i) => (
                <tr key={i}>
                  {Object.values(row).map((value, j) => (
                    <td key={j}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Image processing with Worker
// image-worker.js
self.addEventListener("message", (e) => {
  const { imageData, filter } = e.data;
  const pixels = imageData.data;

  switch (filter) {
    case "grayscale":
      for (let i = 0; i < pixels.length; i += 4) {
        const avg = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        pixels[i] = pixels[i + 1] = pixels[i + 2] = avg;
      }
      break;

    case "invert":
      for (let i = 0; i < pixels.length; i += 4) {
        pixels[i] = 255 - pixels[i];
        pixels[i + 1] = 255 - pixels[i + 1];
        pixels[i + 2] = 255 - pixels[i + 2];
      }
      break;

    case "sepia":
      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];

        pixels[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
        pixels[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
        pixels[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
      }
      break;
  }

  self.postMessage({ imageData });
});

// Image editor component
function ImageEditor() {
  const canvasRef = useRef(null);
  const workerRef = useRef(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    workerRef.current = new Worker("/image-worker.js");

    workerRef.current.onmessage = (e) => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      ctx.putImageData(e.data.imageData, 0, 0);
      setProcessing(false);
    };

    return () => workerRef.current?.terminate();
  }, []);

  const applyFilter = (filter) => {
    setProcessing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    workerRef.current.postMessage({ imageData, filter });
  };

  return (
    <div>
      <canvas ref={canvasRef} width={800} height={600} />

      <div>
        <button onClick={() => applyFilter("grayscale")} disabled={processing}>
          Grayscale
        </button>
        <button onClick={() => applyFilter("invert")} disabled={processing}>
          Invert
        </button>
        <button onClick={() => applyFilter("sepia")} disabled={processing}>
          Sepia
        </button>
      </div>

      {processing && <div>Processing...</div>}
    </div>
  );
}

// Shared Worker for cross-tab communication
const sharedWorker = new SharedWorker("/shared-worker.js");

sharedWorker.port.onmessage = (e) => {
  console.log("Message from shared worker:", e.data);
};

sharedWorker.port.postMessage({ type: "SUBSCRIBE" });

// shared-worker.js
const connections = [];

self.onconnect = (e) => {
  const port = e.ports[0];
  connections.push(port);

  port.onmessage = (e) => {
    // Broadcast to all tabs
    connections.forEach((p) => {
      if (p !== port) {
        p.postMessage(e.data);
      }
    });
  };
};
```

---

## Q11. What is React Testing Library and how to write tests?

**Answer:**
React Testing Library is a testing utility that encourages testing components from the user's perspective rather than implementation details. It provides utilities to render components, query elements by accessible roles and text, simulate user interactions, and make assertions about rendered output. RTL promotes writing tests that work the way users interact with your app, making tests more maintainable and resilient to refactoring.

**Example:**
Instead of testing if a component's state changes when clicking a button (implementation detail), RTL tests that clicking the button displays the expected text or behavior (user perspective). When you refactor from class components to hooks, or change state management libraries, these tests still pass because they test what the user sees, not how the code works internally.

**Code Snippet:**

```javascript
// Counter.jsx - Component to test
import { useState } from "react";

export function Counter({ initialCount = 0 }) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <h1>Counter</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Counter.test.jsx - Tests
import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "./Counter";

describe("Counter Component", () => {
  test("renders initial count", () => {
    render(<Counter initialCount={5} />);
    expect(screen.getByText("Count: 5")).toBeInTheDocument();
  });

  test("increments count when increment button is clicked", () => {
    render(<Counter />);

    const incrementButton = screen.getByRole("button", { name: /increment/i });
    fireEvent.click(incrementButton);

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  test("decrements count when decrement button is clicked", () => {
    render(<Counter initialCount={10} />);

    const decrementButton = screen.getByRole("button", { name: /decrement/i });
    fireEvent.click(decrementButton);

    expect(screen.getByText("Count: 9")).toBeInTheDocument();
  });

  test("resets count to zero", () => {
    render(<Counter initialCount={5} />);

    const resetButton = screen.getByRole("button", { name: /reset/i });
    fireEvent.click(resetButton);

    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });
});

// Form.jsx - Form component
export function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format");
      return;
    }

    onSubmit({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label="Email"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        aria-label="Password"
      />

      {error && <div role="alert">{error}</div>}

      <button type="submit">Login</button>
    </form>
  );
}

// Form.test.jsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./Form";

describe("LoginForm", () => {
  test("renders form fields", () => {
    render(<LoginForm onSubmit={jest.fn()} />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  test("shows error for empty fields", async () => {
    render(<LoginForm onSubmit={jest.fn()} />);

    const submitButton = screen.getByRole("button", { name: /login/i });
    fireEvent.click(submitButton);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "All fields are required",
    );
  });

  test("shows error for invalid email", async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={jest.fn()} />);

    await user.type(screen.getByLabelText(/email/i), "invalid-email");
    await user.type(screen.getByLabelText(/password/i), "password123");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email format");
  });

  test("calls onSubmit with form data", async () => {
    const mockSubmit = jest.fn();
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockSubmit} />);

    await user.type(screen.getByLabelText(/email/i), "test@example.com");
    await user.type(screen.getByLabelText(/password/i), "password123");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(mockSubmit).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });
  });
});

// UserList.jsx - Component with API calls
export function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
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
```
