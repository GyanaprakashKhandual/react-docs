# React Super Advanced - Questions and Answers

## Q1. What is React Compiler and how does it optimize React applications?

**Answer:**
React Compiler is an experimental build-time tool that automatically optimizes React components by analyzing code and applying memoization where needed. It eliminates the need for manual useMemo, useCallback, and React.memo by intelligently determining which values and functions should be memoized. The compiler transforms component code to prevent unnecessary re-renders while maintaining the same behavior, significantly improving performance without developer intervention.

**Example:**
In a component that filters a large list, you normally need useMemo for the filtered result and useCallback for handlers. React Compiler automatically detects these expensive operations and memoizes them during build time. Your code remains clean without manual optimization hooks, yet the runtime performance matches or exceeds manually optimized code.

**Code Snippet:**

```javascript
// Before React Compiler - Manual optimization
function ProductList({ products, category }) {
  const filteredProducts = useMemo(() => {
    return products.filter((p) => p.category === category);
  }, [products, category]);

  const handleClick = useCallback((id) => {
    console.log("Clicked:", id);
  }, []);

  return (
    <div>
      {filteredProducts.map((product) => (
        <Product key={product.id} product={product} onClick={handleClick} />
      ))}
    </div>
  );
}

// After React Compiler - Automatic optimization
function ProductList({ products, category }) {
  // Compiler automatically memoizes this
  const filteredProducts = products.filter((p) => p.category === category);

  // Compiler automatically memoizes this
  const handleClick = (id) => {
    console.log("Clicked:", id);
  };

  return (
    <div>
      {filteredProducts.map((product) => (
        <Product key={product.id} product={product} onClick={handleClick} />
      ))}
    </div>
  );
}

// Complex component with automatic optimization
function Dashboard({ data, filters }) {
  // All these are automatically optimized
  const processedData = data
    .map((item) => ({
      ...item,
      calculated: item.value * 2,
    }))
    .filter((item) => filters.every((f) => f.condition(item)));

  const stats = {
    total: processedData.length,
    average:
      processedData.reduce((sum, item) => sum + item.value, 0) /
      processedData.length,
  };

  const handleUpdate = (id, newValue) => {
    updateItem(id, newValue);
  };

  return (
    <div>
      <Stats data={stats} />
      <DataGrid items={processedData} onUpdate={handleUpdate} />
    </div>
  );
}

// Compiler optimization with React.memo equivalent
function ExpensiveChild({ data, onAction }) {
  // Compiler creates automatic bailout
  const processedValue = data.items.reduce((acc, item) => {
    return acc + expensiveCalculation(item);
  }, 0);

  return <div onClick={() => onAction(processedValue)}>{processedValue}</div>;
}

// Configuration for React Compiler
// babel.config.js
module.exports = {
  plugins: [
    [
      "babel-plugin-react-compiler",
      {
        runtimeModule: "react-compiler-runtime",
      },
    ],
  ],
};
```

---

## Q2. What is React Forget and how does it differ from React Compiler?

**Answer:**
React Forget is the internal codename for React's auto-memoizing compiler that became React Compiler. It automatically inserts memoization boundaries by analyzing component dependencies and data flow. Forget uses static analysis to determine what needs memoization, eliminating the cognitive overhead of manual optimization. It ensures components only re-render when their actual dependencies change, not when parent components re-render.

**Example:**
A dashboard with multiple child components normally requires careful memo wrapping and dependency management. React Forget analyzes the entire component tree, identifies which props actually affect each component, and automatically prevents re-renders when irrelevant props change. A chart component only re-renders when chart data changes, not when unrelated sidebar state updates.

**Code Snippet:**

```javascript
// Traditional approach - Manual memoization
const ChartComponent = React.memo(({ data, theme }) => {
  const chartConfig = useMemo(
    () => ({
      type: "line",
      data: data,
      options: { theme },
    }),
    [data, theme],
  );

  return <Chart config={chartConfig} />;
});

// React Forget - Automatic optimization
function ChartComponent({ data, theme }) {
  // Forget automatically tracks dependencies
  const chartConfig = {
    type: "line",
    data: data,
    options: { theme },
  };

  // Only re-renders when data or theme actually change
  return <Chart config={chartConfig} />;
}

// Complex nested structure
function Dashboard({ user, metrics, settings }) {
  // Forget analyzes entire tree
  const userSection = <UserProfile name={user.name} avatar={user.avatar} />;

  const metricsSection = (
    <MetricsPanel data={metrics} timeRange={settings.timeRange} />
  );

  const controlsSection = (
    <Controls onRefresh={() => fetchMetrics()} settings={settings} />
  );

  // Each section only updates when its dependencies change
  return (
    <div>
      {userSection}
      {metricsSection}
      {controlsSection}
    </div>
  );
}

// Automatic optimization of callbacks
function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul>
      {todos.map((todo) => {
        // Forget memoizes these inline functions
        const handleToggle = () => onToggle(todo.id);
        const handleDelete = () => onDelete(todo.id);

        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        );
      })}
    </ul>
  );
}

// Forget with derived state
function ProductCatalog({ products, searchQuery, filters }) {
  // All automatically memoized
  const filteredProducts = products
    .filter((p) => p.name.includes(searchQuery))
    .filter((p) => filters.every((f) => f.check(p)));

  const grouped = filteredProducts.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(product);
    return acc;
  }, {});

  const stats = Object.entries(grouped).map(([category, items]) => ({
    category,
    count: items.length,
    total: items.reduce((sum, item) => sum + item.price, 0),
  }));

  return (
    <div>
      <ProductStats stats={stats} />
      <ProductGroups groups={grouped} />
    </div>
  );
}
```

---

## Q3. What is Partial Prerendering in Next.js and how does it work?

**Answer:**
Partial Prerendering (PPR) is a Next.js feature that combines static and dynamic rendering in a single page. It prerenders the static shell of a page at build time while marking dynamic sections that render on-demand. The static parts load instantly while dynamic content streams in, providing optimal performance and UX. PPR eliminates the choice between static and dynamic rendering by intelligently doing both.

**Example:**
An e-commerce product page has static content like product description and images, but dynamic content like inventory, personalized recommendations, and user reviews. PPR prerenders the static product details instantly, then streams in the dynamic inventory status and recommendations based on the user's session. Users see the page immediately without waiting for all data.

**Code Snippet:**

```javascript
// app/product/[id]/page.jsx
import { Suspense } from 'react';

// This component is static - prerendered at build time
async function ProductDetails({ id }) {
  const product = await db.product.findUnique({ where: { id } });

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>{product.description}</p>
      <p>${product.price}</p>
    </div>
  );
}

// This component is dynamic - rendered on request
async function InventoryStatus({ id }) {
  const inventory = await db.inventory.findUnique({ where: { id } });

  return (
    <div>
      <p>In Stock: {inventory.quantity}</p>
      <p>Ships in: {inventory.shippingDays} days</p>
    </div>
  );
}

// This component is dynamic - user-specific
async function PersonalizedRecommendations({ userId, productId }) {
  const recommendations = await getRecommendations(userId, productId);

  return (
    <div>
      <h3>Recommended for you</h3>
      {recommendations.map(item => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}

// Main page with PPR
export default async function ProductPage({ params }) {
  return (
    <div>
      {/* Static - prerendered */}
      <ProductDetails id={params.id} />

      {/* Dynamic - streamed in */}
      <Suspense fallback={<InventorySkeleton />}>
        <InventoryStatus id={params.id} />
      </Suspense>

      {/* Dynamic - user-specific */}
      <Suspense fallback={<RecommendationsSkeleton />}>
        <PersonalizedRecommendations
          userId={getUserId()}
          productId={params.id}
        />
      </Suspense>

      {/* Dynamic - real-time reviews */}
      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={params.id} />
      </Suspense>
    </div>
  );
}

// Enable PPR in next.config.js
module.exports = {
  experimental: {
    ppr: true
  }
};

// Advanced PPR with nested suspense
export default async function Dashboard() {
  return (
    <div className="dashboard">
      {/* Static shell */}
      <Header />
      <Sidebar />

      <main>
        {/* Dynamic section with nested streaming */}
        <Suspense fallback={<MetricsSkeleton />}>
          <MetricsOverview>
            <Suspense fallback={<ChartSkeleton />}>
              <RevenueChart />
            </Suspense>

            <Suspense fallback={<ChartSkeleton />}>
              <UserGrowthChart />
            </Suspense>
          </MetricsOverview>
        </Suspense>

        {/* Another dynamic section */}
        <Suspense fallback={<TableSkeleton />}>
          <RecentOrders />
        </Suspense>
      </main>
    </div>
  );
}

// PPR with data fetching patterns
async function OptimizedPage() {
  // Static data - fetched at build time
  const staticData = await fetch('https://api.example.com/static', {
    cache: 'force-cache'
  }).then(r => r.json());

  return (
    <div>
      <StaticContent data={staticData} />

      {/* Dynamic data - fetched on request */}
      <Suspense fallback={<Loading />}>
        <DynamicContent />
      </Suspense>
    </div>
  );
}

async function DynamicContent() {
  // No cache - always fresh
  const data = await fetch('https://api.example.com/dynamic', {
    cache: 'no-store'
  }).then(r => r.json());

  return <div>{data.value}</div>;
}
```

---

## Q4. What is React useActionState and how does it work with Server Actions?

**Answer:**
useActionState is a React 19 hook that manages state transitions for Server Actions. It handles pending states, optimistic updates, and error handling for server-side mutations. The hook returns the current state, a form action function, and a pending boolean. It automatically manages the lifecycle of server requests, making it easy to build responsive forms with server-side validation and processing.

**Example:**
A form that creates a new post sends data to a Server Action. useActionState manages the submission state, shows loading indicators, handles validation errors from the server, and optimistically updates the UI. If the server returns errors, they're automatically displayed. When successful, the form resets and shows confirmation without manual state management.

**Code Snippet:**

```javascript
// actions.js - Server Actions
"use server";

import { db } from "@/lib/database";
import { revalidatePath } from "next/cache";

export async function createPost(prevState, formData) {
  const title = formData.get("title");
  const content = formData.get("content");

  // Validation
  if (!title || title.length < 3) {
    return {
      error: "Title must be at least 3 characters",
      fields: { title, content },
    };
  }

  if (!content || content.length < 10) {
    return {
      error: "Content must be at least 10 characters",
      fields: { title, content },
    };
  }

  try {
    const post = await db.post.create({
      data: { title, content },
    });

    revalidatePath("/posts");

    return {
      success: true,
      post,
      message: "Post created successfully",
    };
  } catch (error) {
    return {
      error: "Failed to create post",
      fields: { title, content },
    };
  }
}

export async function updatePost(prevState, formData) {
  const id = formData.get("id");
  const title = formData.get("title");
  const content = formData.get("content");

  try {
    const post = await db.post.update({
      where: { id },
      data: { title, content },
    });

    revalidatePath(`/posts/${id}`);

    return {
      success: true,
      post,
    };
  } catch (error) {
    return {
      error: "Failed to update post",
    };
  }
}

export async function deletePost(prevState, formData) {
  const id = formData.get("id");

  try {
    await db.post.delete({ where: { id } });
    revalidatePath("/posts");

    return {
      success: true,
      message: "Post deleted",
    };
  } catch (error) {
    return {
      error: "Failed to delete post",
    };
  }
}

// CreatePostForm.jsx - Using useActionState
("use client");

import { useActionState } from "react";
import { createPost } from "./actions";

export function CreatePostForm() {
  const [state, formAction, isPending] = useActionState(createPost, {
    error: null,
    fields: { title: "", content: "" },
  });

  return (
    <form action={formAction}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          defaultValue={state?.fields?.title}
          disabled={isPending}
        />
        {state?.error && state.error.includes("Title") && (
          <p className="error">{state.error}</p>
        )}
      </div>

      <div>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          defaultValue={state?.fields?.content}
          disabled={isPending}
        />
        {state?.error && state.error.includes("Content") && (
          <p className="error">{state.error}</p>
        )}
      </div>

      {state?.error &&
        !state.error.includes("Title") &&
        !state.error.includes("Content") && (
          <p className="error">{state.error}</p>
        )}

      {state?.success && <p className="success">{state.message}</p>}

      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create Post"}
      </button>
    </form>
  );
}

// EditPostForm.jsx - With optimistic updates
("use client");

import { useActionState, useOptimistic } from "react";
import { updatePost } from "./actions";

export function EditPostForm({ post }) {
  const [state, formAction, isPending] = useActionState(updatePost, null);
  const [optimisticPost, setOptimisticPost] = useOptimistic(
    post,
    (currentPost, newData) => ({
      ...currentPost,
      ...newData,
    }),
  );

  async function handleSubmit(formData) {
    const title = formData.get("title");
    const content = formData.get("content");

    // Optimistic update
    setOptimisticPost({ title, content });

    // Server action
    await formAction(formData);
  }

  return (
    <form action={handleSubmit}>
      <input type="hidden" name="id" value={post.id} />

      <input
        name="title"
        defaultValue={optimisticPost.title}
        disabled={isPending}
      />

      <textarea
        name="content"
        defaultValue={optimisticPost.content}
        disabled={isPending}
      />

      {state?.error && <p className="error">{state.error}</p>}

      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}

// DeleteButton.jsx - With confirmation
("use client");

import { useActionState } from "react";
import { deletePost } from "./actions";

export function DeleteButton({ postId }) {
  const [state, formAction, isPending] = useActionState(deletePost, null);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={postId} />

      {state?.error && <p className="error">{state.error}</p>}
      {state?.success && <p className="success">{state.message}</p>}

      <button
        type="submit"
        disabled={isPending}
        onClick={(e) => {
          if (!confirm("Are you sure?")) {
            e.preventDefault();
          }
        }}
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
    </form>
  );
}

// Complex form with multiple actions
export function PostManager({ post }) {
  const [publishState, publishAction, isPublishing] = useActionState(
    publishPost,
    null,
  );
  const [archiveState, archiveAction, isArchiving] = useActionState(
    archivePost,
    null,
  );

  return (
    <div>
      <form action={publishAction}>
        <input type="hidden" name="id" value={post.id} />
        <button type="submit" disabled={isPublishing}>
          {isPublishing ? "Publishing..." : "Publish"}
        </button>
      </form>

      <form action={archiveAction}>
        <input type="hidden" name="id" value={post.id} />
        <button type="submit" disabled={isArchiving}>
          {isArchiving ? "Archiving..." : "Archive"}
        </button>
      </form>
    </div>
  );
}
```

---

## Q5. What is React useOptimistic and how does it improve UX?

**Answer:**
useOptimistic is a React 19 hook that enables optimistic UI updates. It immediately updates the UI with expected results before the server responds, then reconciles with actual server response. This creates instant feedback for user actions, making apps feel faster and more responsive. If the server operation fails, the optimistic update is rolled back automatically.

**Example:**
When a user likes a post, useOptimistic immediately increments the like count and highlights the button, even before the server confirms. If the server request fails, the UI reverts to the original state. Users see instant feedback instead of waiting for network round-trips, creating a native app-like experience in web applications.

**Code Snippet:**

```javascript
"use client";

import { useOptimistic, useTransition } from "react";

// Like button with optimistic updates
function LikeButton({ postId, initialLikes, initialLiked }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticState, setOptimisticState] = useOptimistic(
    { likes: initialLikes, liked: initialLiked },
    (currentState, optimisticValue) => optimisticValue,
  );

  async function handleLike() {
    startTransition(async () => {
      // Optimistic update
      setOptimisticState({
        likes: optimisticState.liked
          ? optimisticState.likes - 1
          : optimisticState.likes + 1,
        liked: !optimisticState.liked,
      });

      // Server action
      const result = await toggleLike(postId);

      // If server fails, React automatically reverts
      if (!result.success) {
        throw new Error("Failed to update like");
      }
    });
  }

  return (
    <button
      onClick={handleLike}
      disabled={isPending}
      className={optimisticState.liked ? "liked" : ""}
    >
      {optimisticState.liked ? "❤️" : "🤍"} {optimisticState.likes}
    </button>
  );
}

// Todo list with optimistic updates
function TodoList({ todos }) {
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (currentTodos, newTodo) => [...currentTodos, newTodo],
  );

  const [isPending, startTransition] = useTransition();

  async function handleAddTodo(formData) {
    const text = formData.get("text");
    const optimisticTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      pending: true,
    };

    startTransition(async () => {
      addOptimisticTodo(optimisticTodo);
      await createTodo(text);
    });
  }

  return (
    <div>
      <form action={handleAddTodo}>
        <input name="text" placeholder="New todo" />
        <button type="submit">Add</button>
      </form>

      <ul>
        {optimisticTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} isPending={todo.pending} />
        ))}
      </ul>
    </div>
  );
}

// Todo item with optimistic toggle
function TodoItem({ todo }) {
  const [optimisticCompleted, setOptimisticCompleted] = useOptimistic(
    todo.completed,
    (current, optimisticValue) => optimisticValue,
  );

  async function handleToggle() {
    startTransition(async () => {
      setOptimisticCompleted(!optimisticCompleted);
      await toggleTodo(todo.id);
    });
  }

  return (
    <li style={{ opacity: todo.pending ? 0.5 : 1 }}>
      <input
        type="checkbox"
        checked={optimisticCompleted}
        onChange={handleToggle}
      />
      <span
        style={{
          textDecoration: optimisticCompleted ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>
    </li>
  );
}

// Shopping cart with optimistic updates
function ShoppingCart({ items }) {
  const [optimisticItems, updateOptimisticItems] = useOptimistic(
    items,
    (currentItems, { action, itemId, quantity }) => {
      switch (action) {
        case "add":
          const existing = currentItems.find((i) => i.id === itemId);
          if (existing) {
            return currentItems.map((i) =>
              i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i,
            );
          }
          return [...currentItems, { id: itemId, quantity }];

        case "remove":
          return currentItems.filter((i) => i.id !== itemId);

        case "update":
          return currentItems.map((i) =>
            i.id === itemId ? { ...i, quantity } : i,
          );

        default:
          return currentItems;
      }
    },
  );

  async function addItem(itemId, quantity) {
    startTransition(async () => {
      updateOptimisticItems({ action: "add", itemId, quantity });
      await addToCart(itemId, quantity);
    });
  }

  async function removeItem(itemId) {
    startTransition(async () => {
      updateOptimisticItems({ action: "remove", itemId });
      await removeFromCart(itemId);
    });
  }

  async function updateQuantity(itemId, quantity) {
    startTransition(async () => {
      updateOptimisticItems({ action: "update", itemId, quantity });
      await updateCartItem(itemId, quantity);
    });
  }

  return (
    <div>
      {optimisticItems.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
        />
      ))}
    </div>
  );
}

// Comment system with nested optimistic updates
function CommentSection({ postId, comments }) {
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (currentComments, newComment) => [...currentComments, newComment],
  );

  async function handleSubmit(formData) {
    const text = formData.get("text");
    const optimisticComment = {
      id: crypto.randomUUID(),
      text,
      author: "You",
      createdAt: new Date().toISOString(),
      pending: true,
    };

    startTransition(async () => {
      addOptimisticComment(optimisticComment);
      await createComment(postId, text);
    });
  }

  return (
    <div>
      <form action={handleSubmit}>
        <textarea name="text" placeholder="Add a comment" />
        <button type="submit">Comment</button>
      </form>

      {optimisticComments.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          isPending={comment.pending}
        />
      ))}
    </div>
  );
}
```

---

## Q6. What is Progressive Enhancement with Server Components?

**Answer:**
Progressive Enhancement with Server Components means building applications that work without JavaScript, then enhancing with client-side interactivity. Server Components render HTML on the server that functions immediately, while Client Components add rich interactions. Forms work with native HTML submission, then upgrade to AJAX. This ensures accessibility, SEO, and functionality even when JavaScript fails or loads slowly.

**Example:**
A search form works with full page refresh if JavaScript is disabled or hasn't loaded yet. Once JavaScript loads, it upgrades to instant client-side filtering. Users on slow connections or with JavaScript disabled still get full functionality, while users with fast connections get an enhanced experience. The same code serves both scenarios.

**Code Snippet:**

```javascript
// app/search/page.jsx - Server Component
export default async function SearchPage({ searchParams }) {
  const query = searchParams.q || "";

  // Works without JavaScript - server-side search
  const results = query ? await searchProducts(query) : [];

  return (
    <div>
      <SearchForm initialQuery={query} />
      <SearchResults results={results} />
    </div>
  );
}

// SearchForm.jsx - Progressive enhancement
("use client");

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition, useState, useEffect } from "react";

export function SearchForm({ initialQuery }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [isPending, startTransition] = useTransition();

  // Progressive enhancement - works without JS
  // Upgrades to instant search with JS
  useEffect(() => {
    if (query !== initialQuery) {
      const timeout = setTimeout(() => {
        startTransition(() => {
          const params = new URLSearchParams(searchParams);
          if (query) {
            params.set("q", query);
          } else {
            params.delete("q");
          }
          router.push(`/search?${params.toString()}`);
        });
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [query, router, searchParams, initialQuery]);

  return (
    <form action="/search" method="GET">
      <input
        type="search"
        name="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
      />
      <button type="submit">Search</button>
      {isPending && <span>Searching...</span>}
    </form>
  );
}

// Filter form with progressive enhancement
export function FilterForm({ initialFilters }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(initialFilters);

  // Works without JavaScript - full page reload
  // Enhanced with JavaScript - instant filtering
  function handleFilterChange(name, value) {
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);

    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      Object.entries(newFilters).forEach(([key, val]) => {
        if (val) {
          params.set(key, val);
        } else {
          params.delete(key);
        }
      });
      router.push(`/products?${params.toString()}`);
    });
  }

  return (
    <form method="GET" action="/products">
      <select
        name="category"
        value={filters.category}
        onChange={(e) => handleFilterChange("category", e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
      </select>

      <select
        name="sort"
        value={filters.sort}
        onChange={(e) => handleFilterChange("sort", e.target.value)}
      >
        <option value="">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>

      <noscript>
        <button type="submit">Apply Filters</button>
      </noscript>
    </form>
  );
}

// Pagination with progressive enhancement
export function Pagination({ currentPage, totalPages }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function navigateToPage(page) {
    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      params.set("page", page.toString());
      router.push(`/products?${params.toString()}`);
    });
  }

  return (
    <nav>
      {/* Works without JavaScript */}
      <a href={`/products?page=${currentPage - 1}`}>
        <button
          disabled={currentPage === 1}
          onClick={(e) => {
            e.preventDefault();
            navigateToPage(currentPage - 1);
          }}
        >
          Previous
        </button>
      </a>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <a href={`/products?page=${currentPage + 1}`}>
        <button
          disabled={currentPage === totalPages}
          onClick={(e) => {
            e.preventDefault();
            navigateToPage(currentPage + 1);
          }}
        >
          Next
        </button>
      </a>
    </nav>
  );
}

// Form submission with progressive enhancement
("use server");

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData) {
  const name = formData.get("name");
  const price = formData.get("price");

  await db.product.create({
    data: { name, price: parseFloat(price) },
  });

  revalidatePath("/products");
  redirect("/products");
}

// Client component
("use client");

export function ProductForm() {
  const [isPending, setIsPending] = useState(false);

  // Works without JavaScript - normal form submission
  // Enhanced with JavaScript - shows pending state
  async function handleSubmit(formData) {
    setIsPending(true);
    await createProduct(formData);
  }

  return (
    <form action={handleSubmit}>
      <input name="name" required />
      <input name="price" type="number" required />

      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create Product"}
      </button>
    </form>
  );
}

// Modal with progressive enhancement
export function Modal({ children, onClose }) {
  const router = useRouter();

  useEffect(() => {
    // Close on escape
    function handleEscape(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <dialog open>
      {children}

      {/* Works without JavaScript - links to previous page */}
      <a href="..">
        <button
          onClick={(e) => {
            e.preventDefault();
            onClose();
            router.back();
          }}
        >
          Close
        </button>
      </a>
    </dialog>
  );
}
```

---

## Q7. What is React Server Components streaming and Suspense boundaries?

**Answer:**
Streaming with Server Components allows sending HTML to the client progressively as it's generated, rather than waiting for everything to render. Suspense boundaries define what can stream independently, letting fast content appear immediately while slower content loads. This eliminates waterfall requests and provides better perceived performance by showing content as soon as it's ready.

**Example:**
A dashboard with user info, recent orders, and analytics can stream the user section immediately while database queries for orders and analytics complete. Users see the shell and fast content instantly, then sections populate as data arrives. Without streaming, they'd wait for all queries to finish before seeing anything.

**Code Snippet:**

```javascript
// app/dashboard/page.jsx - Streaming architecture
import { Suspense } from 'react';

export default async function Dashboard() {
  // Fast - renders immediately
  const userInfo = await getUserInfo(); // 50ms

  return (
    <div>
      {/* Renders immediately */}
      <UserHeader user={userInfo} />

      {/* Streams independently */}
      <Suspense fallback={<MetricsSkeleton />}>
        <Metrics />
      </Suspense>

      {/* Streams independently */}
      <Suspense fallback={<OrdersSkeleton />}>
        <RecentOrders />
      </Suspense>

      {/* Streams independently */}
      <Suspense fallback={<ChartSkeleton />}>
        <AnalyticsChart />
      </Suspense>
    </div>
  );
}

// Slow component - doesn't block others
async function Metrics() {
  // Slow query - 2 seconds
  const metrics = await getMetrics();

  return (
    <div className="metrics">
      <MetricCard title="Revenue" value={metrics.revenue} />
      <MetricCard title="Orders" value={metrics.orders} />
      <MetricCard title="Users" value={metrics.users} />
    </div>
  );
}

async function RecentOrders() {
  // Moderate query - 500ms
  const orders = await getRecentOrders();

  return (
    <table>
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Customer</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {orders.map(order => (
          <tr key={order.id}>
            <td>{order.id}</td>
            <td>{order.customer}</td>
            <td>${order.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

async function AnalyticsChart() {
  // Very slow query - 3 seconds
  const data = await getAnalytics();

  return <Chart data={data} />;
}

// Nested Suspense boundaries
export default async function Page() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <MainContent>
        {/* Sidebar streams independently */}
        <Suspense fallback={<SidebarSkeleton />}>
          <Sidebar>
            {/* Navigation streams first */}
            <Navigation />

            {/* User stats stream separately */}
            <Suspense fallback={<StatsSkeleton />}>
              <UserStats />
            </Suspense>
          </Sidebar>
        </Suspense>

        {/* Content area streams independently */}
        <Suspense fallback={<ContentSkeleton />}>
          <Content>
            <Suspense fallback={<ArticleSkeleton />}>
              <Article />
            </Suspense>

            <Suspense fallback={<CommentsSkeleton />}>
              <Comments />
            </Suspense>
          </Content>
        </Suspense>
      </MainContent>
    </Suspense>
  );
}

// Parallel data fetching with streaming
export default async function ProductPage({ params }) {
  return (
    <div>
      {/* All fetch in parallel, stream as ready */}
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetails id={params.id} />
      </Suspense>

      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={params.id} />
      </Suspense>

      <Suspense fallback={<RelatedSkeleton />}>
        <RelatedProducts productId={params.id} />
      </Suspense>
    </div>
  );
}

async function ProductDetails({ id }) {
  const product = await fetchProduct(id);
  return <div>{product.name}</div>;
}

async function Reviews({ productId }) {
  const reviews = await fetchReviews(productId);
  return (
    <div>
      {reviews.map(review => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}

async function RelatedProducts({ productId }) {
  const related = await fetchRelated(productId);
  return (
    <div>
      {related.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// Waterfall prevention with streaming
// Bad - Sequential waterfall
async function BadDashboard() {
  const user = await fetchUser(); // Wait
  const posts = await fetchPosts(user.id); // Wait
  const comments = await fetchComments(posts.map(p => p.id)); // Wait

  return <div>...</div>;
}

// Good - Parallel streaming
export default function GoodDashboard() {
  return (
    <div>
      <Suspense fallback={<UserSkeleton />}>
        <UserSection />
      </Suspense>

      <Suspense fallback={<PostsSkeleton />}>
        <PostsSection />
      </Suspense>

      <Suspense fallback={<CommentsSkeleton />}>
        <CommentsSection />
      </Suspense>
    </div>
  );
}

// Error boundaries with streaming
import { ErrorBoundary } from 'react-error-boundary';

export default function PageWithErrors() {
  return (
    <div>
      <ErrorBoundary fallback={<div>Failed to load metrics</div>}>
        <Suspense fallback={<MetricsSkeleton />}>
          <Metrics />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={<div>Failed to load orders</div>}>
        <Suspense fallback={<OrdersSkeleton />}>
          <Orders />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

// Loading states with streaming
export function LoadingStates() {
  return (
    <Suspense
      fallback={
        <div className="skeleton">
          <div className="skeleton-header" />
          <div className="skeleton-content" />
          <div className="skeleton-footer" />
        </div>
      }
    >
      <ActualContent />
    </Suspense>
  );
}
```

---

## Q8. What is React Taint API and how does it prevent data leaks?

**Answer:**
The Taint API marks sensitive data to prevent it from being sent to the client in Server Components. When data is tainted, React throws errors if you try to pass it to Client Components, preventing accidental exposure of API keys, tokens, or private user data. This ensures sensitive server-side data never leaves the server, even accidentally.

**Example:**
A server component fetches user data including email, hashed password, and API keys. The Taint API marks the password and keys as tainted. If a developer tries to pass the full user object to a Client Component, React throws an error at build time, preventing the password from being sent to the browser where it could be exposed.

**Code Snippet:**

```javascript
// app/user/page.jsx - Server Component with Taint API
import { experimental_taintObjectReference } from 'react';

export default async function UserProfile({ userId }) {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      credentials: true,
      apiKeys: true
    }
  });

  // Taint sensitive data
  experimental_taintObjectReference(
    'Do not pass credentials to client',
    user.credentials
  );

  experimental_taintObjectReference(
    'Do not pass API keys to client',
    user.apiKeys
  );

  // Safe to use on server
  const hasActiveSubscription = checkSubscription(user.credentials);

  return (
    <div>
      {/* Safe - only non-sensitive data */}
      <UserInfo
        name={user.name}
        email={user.email}
        avatar={user.avatar}
      />

      {/* Error! Cannot pass tainted object to Client Component */}
      {/* <ClientComponent user={user} /> */}

      {/* Safe - derived data, not tainted object */}
      <SubscriptionBadge isActive={hasActiveSubscription} />
    </div>
  );
}

// Taint specific fields
import { experimental_taintUniqueValue } from 'react';

async function getUser(id) {
  const user = await db.user.findUnique({ where: { id } });

  // Taint the password hash
  experimental_taintUniqueValue(
    'Do not pass password to client',
    user,
    user.passwordHash
  );

  // Taint the API key
  experimental_taintUniqueValue(
    'Do not pass API key to client',
    user,
    user.apiKey
  );

  return user;
}

// Safe usage - server only
export default async function Dashboard() {
  const user = await getUser(123);

  // Safe - server-side only
  const apiResponse = await fetch('https://api.example.com/data', {
    headers: {
      Authorization: `Bearer ${user.apiKey}` // Tainted but server-side
    }
  });

  // Safe - passing safe subset
  return (
    <ClientDashboard
      userName={user.name}
      userEmail={user.email}
    />
  );
}

// Using taint with database queries
async function getUserWithSecrets(id) {
  const user = await db.user.findUnique({
    where: { id },
    include: {
      secretToken: true,
      privateSettings: true
    }
  });

  // Taint entire nested objects
  experimental_taintObjectReference(
    'Secret token cannot be sent to client',
    user.secretToken
  );

  experimental_taintObjectReference(
    'Private settings cannot be sent to client',
    user.privateSettings
  );

  return user;
}

export default async function AdminPanel() {
  const user = await getUserWithSecrets(123);

  // Safe - server-side operation using tainted data
  await auditLog(user.secretToken.value);

  // Safe - filtered data
  const safeUserData = {
    id: user.id,
    name: user.name,
    email: user.email
    // secretToken and privateSettings excluded
  };

  return <ClientPanel user={safeUserData} />;
}

// Taint environment variables
const secrets = {
  apiKey: process.env.API_KEY,
  dbPassword: process.env.DB_PASSWORD,
  jwtSecret: process.env.JWT_SECRET
};

experimental_taintObjectReference(
  'Environment secrets cannot be sent to client',
  secrets
);

// Use secrets server-side only
export default async function ServerComponent() {
  const data = await fetch('https://api.example.com', {
    headers: {
      'X-API-Key': secrets.apiKey // Safe on server
    }
  });

  // Cannot do this - would error:
  // return <ClientComponent secrets={secrets} />

  return <ClientComponent data={data} />;
}

// Taint third-party API responses
async function fetchSensitiveData() {
  const response = await fetch('https://api.partner.com/user', {
    headers: {
      Authorization: `Bearer ${process.env.PARTNER_TOKEN}`
    }
  });

  const data = await response.json();

  // Taint entire response
  experimental_taintObjectReference(
    'Partner API response contains sensitive data',
    data
  );

  return data;
}

export default async function Page() {
  const sensitiveData = await fetchSensitiveData();

  // Safe - extract only public data
  const publicData = {
    userId: sensitiveData.user.id,
    displayName: sensitiveData.user.displayName
  };

  // Safe - can pass public data
  return <UserDisplay data={publicData} />;
}

// Conditional tainting
async function getUserData(userId, includeSecrets = false) {
  const user = await db.user.findUnique({
    where: { id: userId }
  });

  if (includeSecrets) {
    // Include secrets for server-side processing
    user.secrets = await db.secrets.findMany({
      where: { userId }
    });

    // Taint the secrets
    experimental_taintObjectReference(
      'Secrets cannot be sent to client',
      user.secrets
    );
  }

  return user;
}

// Admin route - can use secrets server-side
export default async function AdminRoute() {
  const user = await getUserData(123, true);

  // Process secrets server-side
  await validateSecrets(user.secrets);

  return <AdminView userName={user.name} />;
}

// Public route - no secrets
export default async function PublicRoute() {
  const user = await getUserData(123, false);

  // No secrets to worry about
  return <PublicView user={user} />;
}
```

---

## Q9. What is Islands Architecture and how does it work with React?

**Answer:**
Islands Architecture isolates interactive components (islands) in a sea of static HTML. Most of the page is server-rendered static content, with small interactive React components hydrated on the client. This reduces JavaScript bundle size dramatically since only interactive portions ship client-side code. Frameworks like Astro implement this pattern, allowing you to use React for specific islands while keeping the rest static.

**Example:**
A blog post page is mostly static content - title, article text, images. Only the comments section, like button, and share widget need interactivity. Islands Architecture renders the static content as HTML with zero JavaScript, then hydrates only the three interactive components. Users download 95% less JavaScript while getting full functionality.

**Code Snippet:**

```javascript
// Astro with React Islands
// src/pages/blog/[slug].astro
---
import { getPost, getRelatedPosts } from '../lib/api';
import Layout from '../layouts/Layout.astro';
import LikeButton from '../components/LikeButton.jsx';
import CommentSection from '../components/CommentSection.jsx';
import ShareButton from '../components/ShareButton.jsx';

const { slug } = Astro.params;
const post = await getPost(slug);
const related = await getRelatedPosts(slug);
---

<Layout title={post.title}>
  <!-- Static HTML - No JavaScript -->
  <article>
    <h1>{post.title}</h1>
    <p class="author">By {post.author}</p>
    <time>{post.date}</time>

    <!-- Static content -->
    <div set:html={post.content} />

    <!-- Interactive island - React hydrated -->
    <LikeButton
      client:visible
      postId={post.id}
      initialLikes={post.likes}
    />

    <!-- Interactive island - React hydrated -->
    <ShareButton
      client:idle
      url={post.url}
      title={post.title}
    />
  </article>

  <!-- Static related posts -->
  <aside>
    <h2>Related Posts</h2>
    <ul>
      {related.map(p => (
        <li><a href={`/blog/${p.slug}`}>{p.title}</a></li>
      ))}
    </ul>
  </aside>

  <!-- Interactive island - React hydrated -->
  <CommentSection
    client:load
    postId={post.id}
  />
</Layout>

// LikeButton.jsx - React Island
import { useState } from 'react';

export default function LikeButton({ postId, initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  async function handleLike() {
    if (liked) return;

    setLiked(true);
    setLikes(likes + 1);

    await fetch(`/api/like/${postId}`, { method: 'POST' });
  }

  return (
    <button
      onClick={handleLike}
      className={liked ? 'liked' : ''}
    >
      ❤️ {likes}
    </button>
  );
}

// CommentSection.jsx - React Island
import { useState, useEffect } from 'react';

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/comments/${postId}`)
      .then(r => r.json())
      .then(data => {
        setComments(data);
        setLoading(false);
      });
  }, [postId]);

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const text = formData.get('text');

    const response = await fetch(`/api/comments/${postId}`, {
      method: 'POST',
      body: JSON.stringify({ text })
    });

    const newComment = await response.json();
    setComments([newComment, ...comments]);
    e.target.reset();
  }

  if (loading) return <div>Loading comments...</div>;

  return (
    <div className="comments">
      <h3>Comments</h3>

      <form onSubmit={handleSubmit}>
        <textarea name="text" placeholder="Add a comment" />
        <button type="submit">Post</button>
      </form>

      <div className="comment-list">
        {comments.map(comment => (
          <div key={comment.id} className="comment">
            <p>{comment.author}</p>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ShareButton.jsx - React Island
export default function ShareButton({ url, title }) {
  async function handleShare() {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert('Link copied!');
    }
  }

  return (
    <button onClick={handleShare}>
      Share
    </button>
  );
}

// Hydration strategies in Astro
// client:load - Hydrate immediately
<SearchBar client:load />

// client:idle - Hydrate when browser idle
<Newsletter client:idle />

// client:visible - Hydrate when in viewport
<VideoPlayer client:visible />

// client:media - Hydrate based on media query
<MobileMenu client:media="(max-width: 768px)" />

// client:only - Never SSR, client-side only
<ThirdPartyWidget client:only="react" />

// Next.js with Islands using React Server Components
// app/blog/[slug]/page.jsx
export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);

  return (
    <article>
      {/* Static Server Component */}
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />

      {/* Interactive Client Component - Island */}
      <LikeButton postId={post.id} initialLikes={post.likes} />

      {/* Static Server Component */}
      <RelatedPosts slug={params.slug} />

      {/* Interactive Client Component - Island */}
      <CommentSection postId={post.id} />
    </article>
  );
}

// Selective hydration with lazy loading
import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));
const InteractiveMap = lazy(() => import('./InteractiveMap'));

export default function Dashboard() {
  return (
    <div>
      {/* Static content */}
      <h1>Dashboard</h1>

      {/* Interactive island - lazy loaded */}
      <Suspense fallback={<ChartSkeleton />}>
        <HeavyChart />
      </Suspense>

      {/* Static content */}
      <div className="stats">...</div>

      {/* Interactive island - lazy loaded */}
      <Suspense fallback={<MapSkeleton />}>
        <InteractiveMap />
      </Suspense>
    </div>
  );
}

// Mixing frameworks in islands
// Astro allows different framework islands
---
import ReactCounter from './ReactCounter.jsx';
import VueCalendar from './VueCalendar.vue';
import SvelteChart from './SvelteChart.svelte';
---

<div>
  <!-- Static HTML -->
  <h1>Dashboard</h1>

  <!-- React island -->
  <ReactCounter client:visible />

  <!-- Vue island -->
  <VueCalendar client:idle />

  <!-- Svelte island -->
  <SvelteChart client:load />
</div>
```

---

## Q10. What is Zero-Bundle-Size React Server Components?

**Answer:**
Zero-Bundle-Size Server Components execute only on the server and ship no JavaScript to the client. They can directly access databases, file systems, and server-only APIs without exposing credentials. The component's code never reaches the browser, eliminating the need for API routes and reducing client bundle size. Only the rendered HTML output is sent to users.

**Example:**
A product listing component queries the database directly in the component code, processes data, and renders HTML. The database query code, ORM libraries, and business logic stay on the server. The client receives only the final HTML, dramatically reducing the JavaScript bundle since database libraries, data processing code, and server logic never download.

**Code Snippet:**

```javascript
// app/products/page.jsx - Zero-bundle Server Component
import { db } from '@/lib/database';
import { processProductData } from '@/lib/server-utils';

// This entire component has zero client bundle
export default async function ProductsPage() {
  // Direct database access - code stays on server
  const products = await db.product.findMany({
    where: { active: true },
    include: {
      category: true,
      reviews: {
        take: 5,
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  // Server-side processing - code stays on server
  const processed = processProductData(products);

  // Complex calculations - code stays on server
  const analytics = products.reduce((acc, product) => {
    acc.totalValue += product.price * product.inventory;
    acc.avgRating += product.rating;
    return acc;
  }, { totalValue: 0, avgRating: 0 });

  analytics.avgRating /= products.length;

  // Only HTML is sent to client, no JS
  return (
    <div>
      <h1>Products</h1>
      <div>Total Inventory Value: ${analytics.totalValue}</div>
      <div>Average Rating: {analytics.avgRating.toFixed(2)}</div>

      <div className="products">
        {processed.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

// Nested Server Components - all zero-bundle
async function ProductCard({ product }) {
  // This code also stays on server
  const discount = calculateDiscount(product);
  const availability = await checkInventory(product.id);

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>${product.price - discount}</p>
      {discount > 0 && <span>Save ${discount}</span>}
      <AvailabilityBadge status={availability} />
      <ReviewSummary reviews={product.reviews} />
    </div>
  );
}

// Server-only utilities - never bundled for client
// lib/server-utils.js - marked as server-only
import 'server-only';
import { calculateTax, applyBusinessRules } from './calculations';

export function processProductData(products) {
  // Complex server logic that never goes to client
  return products.map(product => ({
    ...product,
    taxAmount: calculateTax(product.price),
    finalPrice: applyBusinessRules(product),
    enrichedData: fetchThirdPartyData(product.sku)
  }));
}

// Direct file system access - server only
import fs from 'fs/promises';
import path from 'path';

export default async function ConfigPage() {
  // Read from file system - impossible in client bundle
  const configPath = path.join(process.cwd(), 'config', 'app.json');
  const config = JSON.parse(await fs.readFile(configPath, 'utf-8'));

  return (
    <div>
      <h1>Application Configuration</h1>
      <pre>{JSON.stringify(config, null, 2)}</pre>
    </div>
  );
}

// Environment variables - server only
export default async function AdminPanel() {
  // Access env vars directly - never exposed to client
  const apiKey = process.env.ADMIN_API_KEY;
  const dbUrl = process.env.DATABASE_URL;

  // Use for server operations
  const data = await fetch('https://admin-api.com/stats', {
    headers: { 'X-API-Key': apiKey }
  }).then(r => r.json());

  // Only results sent to client, not the API key
  return (
    <div>
      <h1>Admin Stats</h1>
      <p>Total Users: {data.users}</p>
      <p>Revenue: ${data.revenue}</p>
    </div>
  );
}

// Server-only dependencies - zero client impact
import Stripe from 'stripe'; // Never in client bundle
import nodemailer from 'nodemailer'; // Never in client bundle

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export default async function OrderConfirmation({ orderId }) {
  // Server-side payment processing
  const payment = await stripe.paymentIntents.retrieve(orderId);

  // Server-side email sending
  if (payment.status === 'succeeded') {
    await mailer.sendMail({
      to: payment.receipt_email,
      subject: 'Order Confirmation',
      html: `<p>Your order ${orderId} is confirmed!</p>`
    });
  }

  // Only confirmation UI sent to client
  return (
    <div>
      <h1>Order Confirmed!</h1>
      <p>Order ID: {orderId}</p>
      <p>Status: {payment.status}</p>
    </div>
  );
}

// Compare bundle sizes
// Traditional Client Component - ALL code goes to client
'use client';

import { useState, useEffect } from 'react';
import Stripe from 'stripe'; // 100KB+ added to client bundle

export function ClientProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Need API route, more code
    fetch('/api/products').then(r => r.json()).then(setProducts);
  }, []);

  return <div>{/* render products */}</div>;
}

// Server Component - ZERO client bundle
export default async function ServerProducts() {
  // Stripe never in client bundle
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const products = await stripe.products.list();

  // Only HTML sent to client
  return <div>{/* render products */}</div>;
}

// Combining Server and Client Components
// Server Component wrapper
export default async function Page() {
  const data = await fetchDataFromDatabase();

  return (
    <div>
      {/* Server Component - zero bundle */}
      <StaticContent data={data} />

      {/* Client Component - only this ships JS */}
      <InteractiveWidget initialData={data} />
    </div>
  );
}

// lib/server-only.js - Ensure server-only code
import 'server-only';

export const SECRET_KEY = process.env.SECRET_KEY;

export async function sensitiveOperation() {
  // This can never accidentally run on client
  return await dangerousServerOperation(SECRET_KEY);
}
```

---
