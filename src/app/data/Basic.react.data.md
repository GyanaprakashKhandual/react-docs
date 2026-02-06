# React Basics - Questions and Answers

## Q1. What is React and why do we use it?

**Answer:**
React is a JavaScript library for building user interfaces, developed by Facebook. It allows developers to create reusable UI components and manage the state of applications efficiently. React uses a virtual DOM to optimize rendering performance and follows a component-based architecture. We use React because it makes building interactive UIs simpler, provides better performance, and promotes code reusability.

**Example:**
React is commonly used for building single-page applications (SPAs) like Facebook, Instagram, and Netflix. Instead of reloading entire pages, React updates only the parts of the page that change, providing a smooth user experience.

**Code Snippet:**

```javascript
import React from "react";

function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>This is my first React component</p>
    </div>
  );
}

export default App;
```

---

## Q2. What is JSX?

**Answer:**
JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript. JSX makes it easier to create React elements and visualize the UI structure. Under the hood, JSX gets compiled to regular JavaScript function calls by tools like Babel.

**Example:**
Instead of using React.createElement() to create elements, JSX allows you to write HTML-like syntax directly in your JavaScript code, making the code more readable and maintainable.

**Code Snippet:**

```javascript
// With JSX
const element = <h1>Hello, World!</h1>;

// Without JSX (what JSX compiles to)
const element = React.createElement("h1", null, "Hello, World!");

// JSX with expressions
const name = "John";
const greeting = <h1>Hello, {name}!</h1>;
```

---

## Q3. What are Components in React?

**Answer:**
Components are the building blocks of a React application. They are reusable, independent pieces of UI that can have their own logic and styling. Components can be either functional (using functions) or class-based (using ES6 classes). Modern React development primarily uses functional components with hooks.

**Example:**
Think of components like LEGO blocks - you can create individual pieces (like a Header, Footer, Button) and combine them to build a complete application. Each component manages its own content and behavior.

**Code Snippet:**

```javascript
// Functional Component
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

// Using the component
function App() {
  return (
    <div>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
      <Welcome name="Charlie" />
    </div>
  );
}
```

---

## Q4. What is the difference between Functional and Class Components?

**Answer:**
Functional components are JavaScript functions that return JSX, while class components are ES6 classes that extend React.Component. Before React 16.8, class components were needed for state and lifecycle methods, but with hooks, functional components can now handle everything. Functional components are simpler, have less boilerplate code, and are the recommended approach in modern React.

**Example:**
A counter component can be built using either approach, but the functional component with hooks is cleaner and easier to read. Class components require more code with constructor, this binding, and lifecycle methods.

**Code Snippet:**

```javascript
// Functional Component (Modern approach)
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Class Component (Legacy approach)
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}
```

---

## Q5. What are Props in React?

**Answer:**
Props (short for properties) are arguments passed from a parent component to a child component. They are read-only and cannot be modified by the child component. Props allow you to pass data and event handlers down the component tree, making components reusable and configurable.

**Example:**
Imagine creating a Button component that can display different text and colors. Instead of creating separate components for each variation, you can pass the text and color as props to a single Button component.

**Code Snippet:**

```javascript
// Child Component
function Button(props) {
  return <button style={{ backgroundColor: props.color }}>{props.text}</button>;
}

// Parent Component
function App() {
  return (
    <div>
      <Button text="Submit" color="blue" />
      <Button text="Cancel" color="red" />
      <Button text="Reset" color="gray" />
    </div>
  );
}

// With destructuring
function Button({ text, color }) {
  return <button style={{ backgroundColor: color }}>{text}</button>;
}
```

---

## Q6. What is State in React?

**Answer:**
State is an object that holds data that may change over the lifetime of a component. When state changes, React re-renders the component to reflect the new data. Unlike props, state is managed within the component and can be updated using setState (class components) or useState hook (functional components).

**Example:**
A form input field is a perfect example of state. As the user types, the input value changes, and the component needs to track and display the current value. This changing value is stored in the component's state.

**Code Snippet:**

```javascript
import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}
```

---

## Q7. What is the useState hook?

**Answer:**
useState is a React hook that allows functional components to have state. It returns an array with two elements: the current state value and a function to update it. useState can be called multiple times in a component to manage different pieces of state independently.

**Example:**
When building a toggle switch, you need to track whether it's ON or OFF. useState allows you to create a boolean state variable and a function to toggle between true and false.

**Code Snippet:**

```javascript
import { useState } from "react";

function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div>
      <p>The switch is {isOn ? "ON" : "OFF"}</p>
      <button onClick={() => setIsOn(!isOn)}>Toggle</button>
    </div>
  );
}

// Multiple state variables
function UserProfile() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [isActive, setIsActive] = useState(true);

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? "Deactivate" : "Activate"}
      </button>
    </div>
  );
}
```

---

## Q8. What is the useEffect hook and why do we use it?

**Answer:**
useEffect is a React hook that handles side effects in functional components. Side effects include data fetching, subscriptions, timers, and manual DOM manipulations. It runs after the component renders and can optionally clean up when the component unmounts or before re-running. useEffect replaces lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount.

**Example:**
When you need to fetch user data from an API when a component loads, or update the document title based on state changes, you use useEffect. It ensures these operations happen at the right time in the component lifecycle.

**Code Snippet:**

```javascript
import { useState, useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  // Runs after every render (no dependency array)
  useEffect(() => {
    console.log("Component rendered");
  });

  // Runs only once on mount (empty dependency array)
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  // Runs when userId changes
  useEffect(() => {
    fetch(`https://api.example.com/users/${userId}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [userId]);

  // With cleanup function
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Tick");
    }, 1000);

    // Cleanup function
    return () => clearInterval(timer);
  }, []);

  return <div>{user ? user.name : "Loading..."}</div>;
}
```

---

## Q9. What is conditional rendering in React?

**Answer:**
Conditional rendering is the process of displaying different UI elements based on certain conditions. In React, you can use JavaScript operators like if statements, ternary operators, and logical AND (&&) to conditionally render components or elements based on state, props, or any other condition.

**Example:**
Showing a login button when a user is not authenticated and a logout button when they are authenticated is conditional rendering. The UI changes based on the authentication state.

**Code Snippet:**

```javascript
function UserGreeting({ isLoggedIn, username }) {
  // Using if-else
  if (isLoggedIn) {
    return <h1>Welcome back, {username}!</h1>;
  } else {
    return <h1>Please sign in</h1>;
  }
}

// Using ternary operator
function Dashboard({ isLoggedIn }) {
  return (
    <div>{isLoggedIn ? <button>Logout</button> : <button>Login</button>}</div>
  );
}

// Using logical AND (&&)
function Notifications({ messages }) {
  return (
    <div>
      <h1>Inbox</h1>
      {messages.length > 0 && <p>You have {messages.length} unread messages</p>}
    </div>
  );
}
```

---

## Q10. What is list rendering and the key prop?

**Answer:**
List rendering is the process of displaying multiple similar elements from an array of data. When rendering lists in React, each element needs a unique "key" prop to help React identify which items have changed, been added, or removed. Keys should be stable, predictable, and unique among siblings.

**Example:**
Displaying a list of products from an array, showing a todo list, or rendering a list of user comments are all examples of list rendering. Each item needs a key to optimize React's rendering process.

**Code Snippet:**

```javascript
function ProductList() {
  const products = [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Phone", price: 699 },
    { id: 3, name: "Tablet", price: 499 },
  ];

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  );
}

// With additional rendering logic
function TodoList() {
  const todos = [
    { id: 1, text: "Learn React", completed: true },
    { id: 2, text: "Build a project", completed: false },
    { id: 3, text: "Deploy to production", completed: false },
  ];

  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
}
```

---

## Q11. What is event handling in React?

**Answer:**
Event handling in React is similar to handling events in regular HTML, but with some syntax differences. React events are named using camelCase (onClick instead of onclick), and you pass a function as the event handler rather than a string. Event handlers receive a synthetic event object that wraps the native browser event.

**Example:**
Handling button clicks, form submissions, input changes, and mouse movements are all examples of event handling. For instance, when a user clicks a button to add an item to a cart or submits a form to create an account.

**Code Snippet:**

```javascript
function EventExamples() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  const handleInputChange = (e) => {
    console.log("Input value:", e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  const handleMouseEnter = () => {
    console.log("Mouse entered");
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>

      <input
        type="text"
        onChange={handleInputChange}
        placeholder="Type something"
      />

      <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </form>

      <div onMouseEnter={handleMouseEnter}>Hover over me</div>

      {/* Inline event handler with arrow function */}
      <button onClick={() => console.log("Inline click")}>
        Inline Handler
      </button>
    </div>
  );
}
```

---

## Q12. What are controlled components?

**Answer:**
Controlled components are form elements whose values are controlled by React state. The component's state becomes the single source of truth, and every state change triggers a re-render. Input values are set via the value prop, and changes are handled via onChange event handlers that update the state.

**Example:**
A login form where the email and password fields are controlled by React state. As the user types, the state updates, and the input displays the current state value, giving React full control over the form data.

**Code Snippet:**

```javascript
import { useState } from "react";

function ControlledForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    age: "",
    country: "USA",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
      />

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <input
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
        placeholder="Age"
      />

      <select name="country" value={formData.country} onChange={handleChange}>
        <option value="USA">USA</option>
        <option value="UK">UK</option>
        <option value="Canada">Canada</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## Q13. What is the Virtual DOM?

**Answer:**
The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React maintains a virtual copy of the DOM in memory and uses a diffing algorithm to compare the virtual DOM with the previous version when state changes. It then updates only the parts of the real DOM that have changed, making updates efficient and fast.

**Example:**
When you update a single item in a list of 1000 items, React doesn't re-render the entire list. It compares the virtual DOM, identifies the one changed item, and updates only that specific element in the real DOM.

**Code Snippet:**

```javascript
import { useState } from "react";

function VirtualDOMExample() {
  const [items, setItems] = useState([
    { id: 1, text: "Item 1" },
    { id: 2, text: "Item 2" },
    { id: 3, text: "Item 3" },
  ]);

  const updateItem = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, text: `Updated Item ${id}` } : item,
      ),
    );
    // React will only update the changed item in the real DOM
  };

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          <p>{item.text}</p>
          <button onClick={() => updateItem(item.id)}>Update</button>
        </div>
      ))}
    </div>
  );
}
```

---

## Q14. What is prop drilling and how to avoid it?

**Answer:**
Prop drilling is the process of passing props through multiple levels of components to reach a deeply nested child component. This can make code hard to maintain and understand. It can be avoided using Context API, composition patterns, or state management libraries like Redux or Zustand.

**Example:**
Passing user authentication data from the App component through Header, Navigation, and finally to a UserProfile component requires passing props through all intermediate components, even if they don't need the data themselves.

**Code Snippet:**

```javascript
// Prop Drilling Problem
function App() {
  const [user, setUser] = useState({ name: "John", role: "Admin" });

  return <Header user={user} />;
}

function Header({ user }) {
  return <Navigation user={user} />;
}

function Navigation({ user }) {
  return <UserProfile user={user} />;
}

function UserProfile({ user }) {
  return (
    <div>
      {user.name} - {user.role}
    </div>
  );
}

// Solution using Context API
import { createContext, useContext } from "react";

const UserContext = createContext();

function App() {
  const [user, setUser] = useState({ name: "John", role: "Admin" });

  return (
    <UserContext.Provider value={user}>
      <Header />
    </UserContext.Provider>
  );
}

function Header() {
  return <Navigation />;
}

function Navigation() {
  return <UserProfile />;
}

function UserProfile() {
  const user = useContext(UserContext);
  return (
    <div>
      {user.name} - {user.role}
    </div>
  );
}
```

---

## Q15. What is the children prop?

**Answer:**
The children prop is a special prop that allows you to pass components or elements as children to other components. It's automatically passed to every component and contains the content between the opening and closing tags. This enables composition and creating wrapper components.

**Example:**
Creating a Card component that can wrap any content, or a Modal component that displays different content each time it's used. The children prop makes these components reusable with different content.

**Code Snippet:**

```javascript
// Card component using children
function Card({ children, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-content">{children}</div>
    </div>
  );
}

// Usage
function App() {
  return (
    <div>
      <Card title="User Profile">
        <p>Name: John Doe</p>
        <p>Email: john@example.com</p>
        <button>Edit Profile</button>
      </Card>

      <Card title="Statistics">
        <ul>
          <li>Users: 1000</li>
          <li>Posts: 5000</li>
          <li>Comments: 15000</li>
        </ul>
      </Card>
    </div>
  );
}

// Container component
function Container({ children }) {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      {children}
    </div>
  );
}
```

---

## Q16. What are React Fragments?

**Answer:**
React Fragments allow you to group multiple elements without adding an extra node to the DOM. Normally, React components must return a single parent element, but Fragments let you return multiple elements without creating unnecessary wrapper divs. You can use <React.Fragment> or the shorthand <> </>.

**Example:**
When rendering a list of table rows or multiple sibling elements, wrapping them in a div would create invalid HTML structure. Fragments solve this by grouping elements without adding extra DOM nodes.

**Code Snippet:**

```javascript
// Without Fragment (adds extra div)
function TableRows() {
  return (
    <div>
      <tr>
        <td>Row 1</td>
      </tr>
      <tr>
        <td>Row 2</td>
      </tr>
    </div>
  );
}

// With Fragment (no extra DOM node)
function TableRows() {
  return (
    <React.Fragment>
      <tr>
        <td>Row 1</td>
      </tr>
      <tr>
        <td>Row 2</td>
      </tr>
    </React.Fragment>
  );
}

// Shorthand syntax
function TableRows() {
  return (
    <>
      <tr>
        <td>Row 1</td>
      </tr>
      <tr>
        <td>Row 2</td>
      </tr>
    </>
  );
}

// Fragment with key (useful in lists)
function DescriptionList({ items }) {
  return (
    <dl>
      {items.map((item) => (
        <React.Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
```

---

## Q17. What is the difference between state and props?

**Answer:**
State is internal data managed within a component that can change over time, while props are external data passed from parent to child components and are read-only. State is mutable and controlled by the component itself, whereas props are immutable from the child component's perspective. State changes trigger re-renders, and props allow parent-to-child communication.

**Example:**
A parent component might pass a user's name as a prop to a child component (immutable). The child component might have its own state to track whether a dropdown is open or closed (mutable and internal).

**Code Snippet:**

```javascript
// Parent component with state
function ParentComponent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Parent Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <ChildComponent count={count} message="Hello from parent" />
    </div>
  );
}

// Child component receiving props
function ChildComponent({ count, message }) {
  const [isVisible, setIsVisible] = useState(true);

  // count and message are props (read-only)
  // isVisible is state (can be modified)

  return (
    <div>
      <p>{message}</p>
      <p>Received count from parent: {count}</p>

      <button onClick={() => setIsVisible(!isVisible)}>
        Toggle Visibility
      </button>

      {isVisible && <p>This is controlled by local state</p>}
    </div>
  );
}
```

---

## Q18. What is component lifecycle?

**Answer:**
Component lifecycle refers to the phases a component goes through from creation to removal from the DOM. The three main phases are Mounting (component is created and inserted), Updating (component re-renders due to state/prop changes), and Unmounting (component is removed). In functional components, useEffect hook handles lifecycle events.

**Example:**
When a user navigates to a profile page, the component mounts and fetches user data. When they edit their profile, the component updates. When they navigate away, the component unmounts and cleans up any subscriptions or timers.

**Code Snippet:**

```javascript
import { useState, useEffect } from "react";

function LifecycleExample({ userId }) {
  const [data, setData] = useState(null);

  // Mounting: Runs once when component mounts
  useEffect(() => {
    console.log("Component mounted");

    // Cleanup function runs on unmount
    return () => {
      console.log("Component will unmount");
    };
  }, []);

  // Updating: Runs when userId changes
  useEffect(() => {
    console.log("userId changed:", userId);
    fetchUserData(userId);
  }, [userId]);

  // Runs after every render
  useEffect(() => {
    console.log("Component rendered/updated");
  });

  const fetchUserData = async (id) => {
    const response = await fetch(`/api/users/${id}`);
    const userData = await response.json();
    setData(userData);
  };

  return <div>{data ? <p>{data.name}</p> : <p>Loading...</p>}</div>;
}
```

---

## Q19. What is the useRef hook?

**Answer:**
useRef is a React hook that creates a mutable reference that persists across re-renders without causing re-renders when updated. It's commonly used to access DOM elements directly, store mutable values that don't need to trigger re-renders, and keep track of previous values. The ref object has a .current property that can be modified.

**Example:**
Focusing an input field when a component mounts, measuring the dimensions of an element, storing a timer ID, or keeping track of the previous value of a state are all use cases for useRef.

**Code Snippet:**

```javascript
import { useRef, useEffect } from "react";

function RefExamples() {
  const inputRef = useRef(null);
  const countRef = useRef(0);

  // Focus input on mount
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleClick = () => {
    // Accessing DOM element
    console.log("Input value:", inputRef.current.value);
    inputRef.current.style.backgroundColor = "yellow";
  };

  const incrementWithoutRerender = () => {
    // This doesn't trigger re-render
    countRef.current = countRef.current + 1;
    console.log("Count:", countRef.current);
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Get Value</button>
      <button onClick={incrementWithoutRerender}>
        Increment (no re-render)
      </button>
    </div>
  );
}

// Storing previous value
function PreviousValue({ value }) {
  const prevValueRef = useRef();

  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  return (
    <div>
      <p>Current: {value}</p>
      <p>Previous: {prevValueRef.current}</p>
    </div>
  );
}
```

---

## Q20. What is React Router and why do we use it?

**Answer:**
React Router is a library that enables navigation and routing in React applications. It allows you to create single-page applications with multiple views and URLs without page reloads. React Router manages the browser history and renders different components based on the current URL path, enabling a seamless navigation experience.

**Example:**
In a website with Home, About, and Contact pages, React Router allows users to navigate between these pages without full page reloads. The URL changes to reflect the current page, and users can use browser back/forward buttons.

**Code Snippet:**

```javascript
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/user/123">User Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user/:id" element={<UserProfile />} />
        <Route path="*" element={<NotFound />} />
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

function UserProfile() {
  const { id } = useParams();
  return <h1>User Profile ID: {id}</h1>;
}

function NotFound() {
  return <h1>404 - Page Not Found</h1>;
}
```

---

## Q21. What is the Context API?

**Answer:**
The Context API is a React feature that allows you to share data across the component tree without passing props manually at every level. It creates a global state that can be accessed by any component, eliminating prop drilling. Context consists of a Provider that supplies the data and Consumers (or useContext hook) that access the data.

**Example:**
Managing user authentication state, theme preferences (light/dark mode), or language settings across an entire application without passing props through every component in the tree.

**Code Snippet:**

```javascript
import { createContext, useContext, useState } from "react";

// Create Context
const ThemeContext = createContext();

// Provider Component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Consumer Component using useContext
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
      }}
    >
      Current Theme: {theme}
    </button>
  );
}

// App Component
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
```

---

## Q22. What are Higher Order Components (HOC)?

**Answer:**
A Higher Order Component is a function that takes a component as an argument and returns a new enhanced component with additional props or functionality. HOCs are a pattern for reusing component logic without modifying the original component. They follow the principle of composition over inheritance.

**Example:**
Creating a withAuth HOC that wraps components and checks if a user is authenticated before rendering them, or a withLoading HOC that shows a loading spinner while data is being fetched.

**Code Snippet:**

```javascript
// HOC that adds loading functionality
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}

// Original Component
function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Enhanced Component
const UserListWithLoading = withLoading(UserList);

// Usage
function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchUsers().then((data) => {
      setUsers(data);
      setIsLoading(false);
    });
  }, []);

  return <UserListWithLoading isLoading={isLoading} users={users} />;
}

// HOC with authentication
function withAuth(Component) {
  return function AuthComponent(props) {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
      return <div>Please log in</div>;
    }

    return <Component {...props} />;
  };
}

const ProtectedPage = withAuth(Dashboard);
```

---

## Q23. What is the difference between controlled and uncontrolled components?

**Answer:**
Controlled components have their form data managed by React state, with values set via props and changes handled via onChange. Uncontrolled components store their own state internally in the DOM, and you access their values using refs. Controlled components give React full control, while uncontrolled components rely on traditional DOM behavior.

**Example:**
A controlled input field has its value tied to React state and updates on every keystroke. An uncontrolled input manages its own value, and you only read it when needed (like on form submit) using a ref.

**Code Snippet:**

```javascript
import { useState, useRef } from "react";

// Controlled Component
function ControlledInput() {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Controlled value:", value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Submit</button>
      <p>Current value: {value}</p>
    </form>
  );
}

// Uncontrolled Component
function UncontrolledInput() {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Uncontrolled value:", inputRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" ref={inputRef} defaultValue="Initial value" />
      <button type="submit">Submit</button>
    </form>
  );
}

// Mixed example
function MixedForm() {
  const [email, setEmail] = useState("");
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email (controlled):", email);
    console.log("Password (uncontrolled):", passwordRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input type="password" ref={passwordRef} />
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## Q24. What is memo and when should we use it?

**Answer:**
React.memo is a higher-order component that memoizes a component, preventing unnecessary re-renders when props haven't changed. It performs a shallow comparison of props and only re-renders if props are different. Use memo for components that render often with the same props, especially in performance-critical scenarios with expensive rendering operations.

**Example:**
A list of 1000 items where each item is a component. Without memo, all items re-render when the parent state changes. With memo, only items with changed props re-render, significantly improving performance.

**Code Snippet:**

```javascript
import { memo, useState } from "react";

// Component without memo (re-renders on every parent update)
function ExpensiveComponent({ value, onUpdate }) {
  console.log("Rendering ExpensiveComponent");
  return <div>{value}</div>;
}

// Component with memo (only re-renders when props change)
const MemoizedComponent = memo(function ExpensiveComponent({
  value,
  onUpdate,
}) {
  console.log("Rendering MemoizedComponent");
  return <div>{value}</div>;
});

// Custom comparison function
const MemoizedWithCustomComparison = memo(
  function Component({ user }) {
    return <div>{user.name}</div>;
  },
  (prevProps, nextProps) => {
    // Return true if props are equal (don't re-render)
    return prevProps.user.id === nextProps.user.id;
  },
);

// Usage example
function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("Hello");

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Increment Count: {count}
      </button>

      {/* This will re-render every time count changes */}
      <ExpensiveComponent value={text} />

      {/* This won't re-render because text prop hasn't changed */}
      <MemoizedComponent value={text} />
    </div>
  );
}
```

---

## Q25. What is the StrictMode in React?

**Answer:**
StrictMode is a tool for highlighting potential problems in a React application during development. It activates additional checks and warnings for its descendants, helping identify unsafe lifecycles, legacy APIs, and unexpected side effects. StrictMode only runs in development mode and doesn't affect the production build. It deliberately double-invokes certain functions to detect side effects.

**Example:**
Wrapping your entire app or specific components in StrictMode helps catch issues like components with side effects in render, deprecated lifecycle methods, or components that don't work properly when re-rendered.

**Code Snippet:**

```javascript
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";

// Wrapping entire app
ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Wrapping specific components
function App() {
  return (
    <div>
      <Header />
      <StrictMode>
        <UserDashboard />
      </StrictMode>
      <Footer />
    </div>
  );
}

// Example: StrictMode will warn about this
function ProblematicComponent() {
  // This side effect in render will be flagged
  console.log("Rendering"); // Will log twice in StrictMode

  return <div>Component</div>;
}

// Correct approach
function CorrectComponent() {
  useEffect(() => {
    // Side effects belong in useEffect
    console.log("Component mounted");
  }, []);

  return <div>Component</div>;
}
```

---
