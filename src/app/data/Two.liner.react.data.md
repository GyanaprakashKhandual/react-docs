# React Interview Guide - 2 Years Experience

## Core Concepts

**What is React?**
A JavaScript library for building user interfaces using a component-based architecture. Developed by Facebook, it uses a virtual DOM for efficient updates and declarative programming patterns.

**Virtual DOM**
A lightweight JavaScript representation of the actual DOM that React uses to optimize updates. React compares the virtual DOM with the real DOM and only updates what changed, improving performance.

**JSX**
JavaScript XML syntax extension that allows writing HTML-like code within JavaScript files. It gets compiled to React.createElement() calls and makes component structure more readable and intuitive.

**Components**
Independent, reusable pieces of UI that accept inputs (props) and return React elements describing what should appear on screen. Can be functional or class-based, with functional components now being the standard approach.

**Props vs State**
Props are immutable data passed from parent to child components, while state is mutable data managed within a component. Props flow down the component tree, state triggers re-renders when updated.

**Controlled vs Uncontrolled Components**
Controlled components have their form data handled by React state, making React the single source of truth. Uncontrolled components store their data in the DOM itself, accessed through refs when needed.

## Hooks

**useState**
Hook for adding state to functional components, returns current state value and updater function. State updates trigger component re-renders, and updates can be synchronous or batched by React.

**useEffect**
Hook for performing side effects in functional components like data fetching, subscriptions, or DOM manipulation. Runs after render by default, with cleanup function support and optional dependency array for optimization.

**useContext**
Hook for consuming context values without wrapping components in Context.Consumer or prop drilling. Accepts a context object and returns the current context value from the nearest Provider above.

**useReducer**
Alternative to useState for managing complex state logic using a reducer function similar to Redux. Takes a reducer and initial state, returns current state and dispatch function for actions.

**useCallback**
Returns a memoized version of a callback function that only changes when dependencies change. Prevents unnecessary re-renders of child components that depend on reference equality for optimization.

**useMemo**
Returns a memoized value from an expensive computation, only recalculating when dependencies change. Used for performance optimization to avoid unnecessary calculations on every render.

**useRef**
Creates a mutable ref object that persists across renders without causing re-renders when changed. Commonly used for accessing DOM elements directly or storing mutable values that don't need re-renders.

**Custom Hooks**
Functions that extract and reuse stateful logic across multiple components, following naming convention starting with "use". Can call other hooks and return any values, enabling clean separation of concerns.

**Rules of Hooks**
Must be called at the top level of components or custom hooks, never inside conditions, loops, or nested functions. Must only be called from React functional components or custom hooks to ensure consistent state ordering.

## Component Lifecycle

**Mounting Phase**
When a component is created and inserted into the DOM, including constructor, render, and componentDidMount (or useEffect with empty deps). Initial props and state are set, and side effects can be performed after first render.

**Updating Phase**
When a component re-renders due to props or state changes, including shouldComponentUpdate, render, and componentDidUpdate. Occurs when parent re-renders, setState is called, or forceUpdate is used.

**Unmounting Phase**
When a component is removed from the DOM, calling componentWillUnmount (or useEffect cleanup function). Used for cleanup like canceling network requests, removing event listeners, or clearing timers.

**useEffect Lifecycle Equivalents**
Empty dependency array mimics componentDidMount, no array mimics componentDidMount + componentDidUpdate. Return function mimics componentWillUnmount for cleanup, combining all lifecycle phases in one hook.

## Performance Optimization

**React.memo**
Higher-order component that prevents functional component re-renders if props haven't changed, using shallow comparison. Custom comparison function can be provided as second argument for complex equality checks.

**useMemo vs useCallback**
useMemo memoizes computed values to avoid expensive recalculations, useCallback memoizes function references to prevent child re-renders. Both accept dependency arrays to control when memoization is recalculated.

**Code Splitting**
Technique to split application into smaller chunks loaded on demand using React.lazy and Suspense. Reduces initial bundle size and improves load time by only loading code when needed.

**Key Prop**
Unique identifier for list items that helps React identify which items changed, were added, or removed. Should be stable, predictable, and unique among siblings, avoiding array indexes when order can change.

**shouldComponentUpdate**
Lifecycle method in class components that determines if component should re-render based on props/state comparison. Returning false prevents render, used for performance optimization in class components.

**PureComponent**
Class component that implements shouldComponentUpdate with shallow prop and state comparison automatically. Prevents unnecessary re-renders when props and state haven't changed at shallow level.

## State Management

**Lifting State Up**
Moving state to the closest common ancestor when multiple components need to share state. Allows parent to pass state down as props and callbacks up for state updates, enabling sibling communication.

**Prop Drilling**
Passing props through multiple levels of components to reach deeply nested children that need the data. Can be solved using Context API, component composition, or state management libraries.

**Context API**
React's built-in solution for sharing global state across component tree without prop drilling. Consists of React.createContext, Provider component, and Consumer pattern or useContext hook.

**Redux**
Predictable state container with single source of truth (store), actions describing changes, and reducers specifying how state updates. Uses unidirectional data flow and enables time-travel debugging and middleware support.

**Redux Toolkit**
Official, opinionated Redux framework that simplifies store setup, reducers, and async logic using createSlice and configureStore. Includes built-in middleware, Immer for immutable updates, and RTK Query for data fetching.

## Routing

**React Router**
Declarative routing library for single-page applications using components like BrowserRouter, Route, Link, and Switch. Enables dynamic routing, nested routes, and programmatic navigation with history object.

**useNavigate**
Hook that returns a function for programmatic navigation, replacing useHistory in React Router v6. Accepts path string or delta number, with options for state and replace behavior.

**useParams**
Hook that returns an object of URL parameters from current route, enabling dynamic routing patterns. Extracts parameter values defined in Route path like "/users/:id", commonly used for detail pages.

**Route Protection**
Pattern for restricting access to routes based on authentication or authorization status using conditional rendering or redirects. Typically implemented with wrapper components that check auth state before rendering route component.

## Event Handling

**Synthetic Events**
React's cross-browser wrapper around native browser events with same interface for consistency. Events are pooled for performance, and accessing event properties asynchronously requires event.persist() in older React versions.

**Event Binding in Class Components**
Methods used as event handlers in class components must be bound to instance to access 'this' correctly. Common patterns include binding in constructor, arrow function properties, or arrow functions in JSX.

**Event Delegation**
React automatically uses event delegation by attaching event handlers to the root of document rather than each element. Improves performance by reducing memory usage and simplifying event handling.

## Forms

**Controlled Inputs**
Form inputs whose value is controlled by React state, updated through onChange handlers. React state becomes single source of truth, enabling validation, formatting, and conditional logic on input changes.

**Uncontrolled Inputs**
Form inputs that maintain their own internal state in the DOM, accessed through refs when needed. Simpler for basic forms without complex validation, but less control over input behavior.

**Form Validation**
Client-side validation using state, refs, or validation libraries to provide immediate feedback on input errors. Can be synchronous (on change/blur) or asynchronous (server validation), with error message display patterns.

## Advanced Patterns

**Higher-Order Components (HOC)**
Functions that take a component and return a new enhanced component with additional props or behavior. Used for cross-cutting concerns like authentication, logging, or data fetching, following the decorator pattern.

**Render Props**
Pattern where a component accepts a function prop that returns React elements, sharing code between components. Provides flexibility in what gets rendered while reusing stateful logic, replaced largely by hooks.

**Compound Components**
Related components that work together to form a complete UI, sharing state implicitly through Context. Provides flexible, expressive API where components communicate without explicit prop passing.

**Error Boundaries**
Class components with componentDidCatch or static getDerivedStateFromError that catch JavaScript errors in child tree. Prevent entire app crashes by catching errors, logging them, and displaying fallback UI.

**Portals**
Method to render children into a DOM node outside the parent component's DOM hierarchy using ReactDOM.createPortal. Useful for modals, tooltips, and dropdowns that need to escape overflow/z-index constraints.

**Fragments**
Component that groups multiple children without adding extra DOM nodes, using <React.Fragment> or shorthand <>. Reduces unnecessary wrapper divs and keeps DOM structure clean and semantic.

**forwardRef**
Function that allows functional components to forward refs to child components or DOM elements. Enables parent components to access DOM nodes or imperative methods of child components.

**React.lazy**
Function for code-splitting that dynamically imports components only when needed, used with Suspense. Reduces initial bundle size by loading components on demand, improving application load performance.

**Suspense**
Component that displays fallback content while waiting for lazy-loaded components or data to load. Enables declarative loading states and will support data fetching in future React versions.

## Data Fetching

**useEffect for Data Fetching**
Common pattern using useEffect with async functions to fetch data after component mounts. Includes cleanup for request cancellation, loading states, error handling, and dependency array considerations.

**Fetch API vs Axios**
Fetch is native browser API returning promises, Axios is third-party library with interceptors and auto-JSON transformation. Axios provides better error handling, request cancellation, and broader browser support.

**React Query**
Server state management library that handles caching, background updates, stale data, and request deduplication automatically. Reduces boilerplate for data fetching with hooks like useQuery and useMutation.

**SWR**
Data fetching library using stale-while-revalidate strategy, showing cached data while fetching fresh data. Provides automatic revalidation, focus revalidation, and interval polling out of the box.

## Testing

**React Testing Library**
Testing library that encourages testing components from user perspective rather than implementation details. Uses queries like getByRole, getByText that mirror how users interact with the application.

**Jest**
JavaScript testing framework with built-in assertions, mocking, and snapshot testing capabilities. Commonly used with React Testing Library for component testing with zero configuration in CRA.

**Snapshot Testing**
Testing technique that captures component output as JSON and compares against saved reference snapshots. Catches unintended changes in component structure but should be used sparingly to avoid brittle tests.

**Mocking**
Replacing modules, functions, or API calls with test implementations to isolate component under test. Jest provides jest.mock() and jest.fn() for creating mock functions and modules.

**User Event Simulation**
Testing user interactions using @testing-library/user-event library for more realistic event simulation than fireEvent. Provides methods like click, type, hover that trigger multiple events just like real users.

## TypeScript with React

**Typing Props**
Defining interface or type for component props to enable type checking and autocomplete. Can use interface or type alias, with interface being more common for object shapes.

**Typing State**
Providing type argument to useState hook for type-safe state management: useState<string>('initial'). TypeScript can often infer state type from initial value, but explicit typing prevents errors.

**Event Types**
Using React's event types like React.MouseEvent, React.ChangeEvent for type-safe event handling. Proper event typing catches errors and provides autocomplete for event properties.

**Generic Components**
Creating reusable components that work with different data types using TypeScript generics. Enables type-safe components that adapt to the data they receive while maintaining type safety.

## Common Interview Questions

**Reconciliation**
Algorithm React uses to diff virtual DOM trees and determine minimal DOM operations needed for updates. Uses heuristics like keys and component types to efficiently calculate changes and update UI.

**Fiber Architecture**
React's core algorithm rewrite enabling incremental rendering and prioritization of updates for better user experience. Allows React to pause work, assign priority to updates, and reuse previously completed work.

**Strict Mode**
Development tool that activates additional checks and warnings for components wrapped in <React.StrictMode>. Detects unsafe lifecycles, legacy API usage, and unexpected side effects by double-invoking certain methods.

**Why Hooks over Class Components**
Hooks provide better code reuse without HOCs or render props, eliminate 'this' binding confusion, and organize related logic together. Allow functional components to have state and lifecycle features, resulting in cleaner code.

**Difference Between Element and Component**
Element is a plain object describing a component instance or DOM node, created by React.createElement or JSX. Component is a function or class that returns elements, defining the structure and behavior.

**Server-Side Rendering (SSR)**
Rendering React components on the server to HTML, sending fully rendered page to browser for faster initial load. Improves SEO, perceived performance, and enables content visibility before JavaScript loads.

**Hydration**
Process of attaching React to server-rendered HTML markup to make it interactive without re-rendering. React reuses existing DOM nodes and attaches event handlers, preserving server-rendered content.

**Batching**
React's automatic grouping of multiple state updates into a single re-render for performance optimization. React 18 extends automatic batching to all updates including promises, setTimeout, and native event handlers.

**Concurrent Rendering**
React 18 feature allowing React to prepare multiple versions of UI simultaneously and interrupt rendering if needed. Enables features like transitions, suspense boundaries, and responsive user interactions.

**useLayoutEffect vs useEffect**
useLayoutEffect fires synchronously after DOM mutations but before browser paint, useEffect fires asynchronously after paint. Use useLayoutEffect for measurements or DOM mutations that must happen before visual updates.
