# Redux Complete Guide - Basic to Advanced

## Table of Contents

1. [Redux Basics](#redux-basics)
2. [Core Concepts](#core-concepts)
3. [React-Redux Integration](#react-redux-integration)
4. [Advanced Patterns](#advanced-patterns)
5. [Middleware](#middleware)
6. [Redux Toolkit](#redux-toolkit)
7. [Best Practices](#best-practices)

---

## Redux Basics

### Q1. What is Redux?

**Ans:** Redux is a predictable state container for JavaScript applications. It helps you write applications that behave consistently, run in different environments (client, server, and native), and are easy to test. Redux centralizes your application's state and logic, making it easier to manage and debug.

**Ex:** Imagine you have a shopping cart application where multiple components need to access cart data. Instead of passing props through many levels (prop drilling), Redux provides a central store that any component can access directly.

**Code Snippet:**

```javascript
// Redux follows three fundamental principles:
// 1. Single source of truth - One store for entire application
// 2. State is read-only - Only way to change state is to dispatch an action
// 3. Changes are made with pure functions - Reducers are pure functions

import { createStore } from "redux";

// Initial state
const initialState = {
  count: 0,
};

// Reducer function
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// Create store
const store = createStore(counterReducer);

// Subscribe to changes
store.subscribe(() => console.log(store.getState()));

// Dispatch actions
store.dispatch({ type: "INCREMENT" }); // { count: 1 }
store.dispatch({ type: "INCREMENT" }); // { count: 2 }
store.dispatch({ type: "DECREMENT" }); // { count: 1 }
```

---

### Q2. Why use Redux?

**Ans:** Redux is beneficial when you have a large amount of application state needed in many places, the app state is updated frequently, the logic to update state is complex, or you have a medium to large codebase with many developers. It provides predictable state management, easier debugging with DevTools, and better testing capabilities.

**Ex:** In a social media application, user authentication status, posts, comments, notifications, and user profiles all need to be accessible across different components. Redux manages this complexity efficiently.

**Code Snippet:**

```javascript
// Without Redux - Prop drilling problem
function App() {
  const [user, setUser] = useState(null);
  return ;
}

function Dashboard({ user }) {
  return ;
}

function Sidebar({ user }) {
  return ;
}

// With Redux - Direct access from any component
import { useSelector } from 'react-redux';

function UserProfile() {
  const user = useSelector(state => state.user);
  return {user.name};
}
```

---

### Q3. What are the core principles of Redux?

**Ans:** Redux has three fundamental principles: (1) Single Source of Truth - The global state of your application is stored in a single object tree within a single store. (2) State is Read-Only - The only way to change the state is to emit an action, an object describing what happened. (3) Changes are Made with Pure Functions - To specify how the state tree is transformed by actions, you write pure reducers.

**Ex:** These principles ensure predictability. If you dispatch the same action with the same state, you'll always get the same result, making debugging and testing easier.

**Code Snippet:**

```javascript
// Principle 1: Single Source of Truth
const store = createStore(rootReducer);
console.log(store.getState()); // Entire app state in one object

// Principle 2: State is Read-Only
// ❌ Wrong - Direct mutation
state.count = 5;

// ✅ Correct - Dispatch action
store.dispatch({ type: "SET_COUNT", payload: 5 });

// Principle 3: Pure Functions (Reducers)
function pureReducer(state = initialState, action) {
  // Always returns new state, never mutates
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    default:
      return state;
  }
}
```

---

## Core Concepts

### Q4. What is a Store in Redux?

**Ans:** The Store is the central hub that holds the entire state tree of your application. It has several responsibilities: holds application state, allows access to state via getState(), allows state to be updated via dispatch(action), and registers listeners via subscribe(listener).

**Ex:** Think of the store as a database for your frontend application. Just like a database holds all your data, the Redux store holds all your application state.

**Code Snippet:**

```javascript
import { createStore } from "redux";

const store = createStore(rootReducer);

// Access state
const currentState = store.getState();

// Dispatch actions to update state
store.dispatch({ type: "ADD_USER", payload: { id: 1, name: "John" } });

// Subscribe to state changes
const unsubscribe = store.subscribe(() => {
  console.log("State changed:", store.getState());
});

// Unsubscribe when needed
unsubscribe();

// Complete store setup with enhancers
import { createStore, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk)),
);
```

---

### Q5. What are Actions in Redux?

**Ans:** Actions are plain JavaScript objects that describe what happened in your application. They are the only source of information for the store. Every action must have a type property that indicates the type of action being performed. Actions can also carry additional data through a payload property.

**Ex:** If a user clicks a "Like" button on a post, you dispatch a "LIKE_POST" action with the post ID as payload. This action describes the intent to like a post.

**Code Snippet:**

```javascript
// Simple action
const incrementAction = {
  type: "INCREMENT",
};

// Action with payload
const addTodoAction = {
  type: "ADD_TODO",
  payload: {
    id: 1,
    text: "Learn Redux",
    completed: false,
  },
};

// Action creators - functions that return actions
function increment() {
  return {
    type: "INCREMENT",
  };
}

function addTodo(text) {
  return {
    type: "ADD_TODO",
    payload: {
      id: Date.now(),
      text,
      completed: false,
    },
  };
}

// Using action creators
store.dispatch(increment());
store.dispatch(addTodo("Learn React"));

// Action types as constants (best practice)
const ActionTypes = {
  ADD_TODO: "ADD_TODO",
  REMOVE_TODO: "REMOVE_TODO",
  TOGGLE_TODO: "TOGGLE_TODO",
};

function toggleTodo(id) {
  return {
    type: ActionTypes.TOGGLE_TODO,
    payload: id,
  };
}
```

---

### Q6. What are Reducers in Redux?

**Ans:** Reducers are pure functions that take the current state and an action, and return a new state. They specify how the application's state changes in response to actions. Reducers must be pure, meaning they should not mutate the state, should not have side effects, and should return the same output for the same input.

**Ex:** A reducer is like a event handler that decides how to update the state based on the action type. If action is "ADD_TODO", it creates a new state with the todo added.

**Code Snippet:**

```javascript
// Basic reducer
const initialState = {
  todos: [],
  filter: "ALL",
};

function todosReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };

    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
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

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}

// ❌ Never mutate state directly
function badReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TODO":
      state.todos.push(action.payload); // WRONG - mutates state
      return state;
    default:
      return state;
  }
}

// ✅ Always return new objects
function goodReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload], // Creates new array
      };
    default:
      return state;
  }
}
```

---

### Q7. What is the Dispatch function?

**Ans:** Dispatch is a store method that is used to send actions to the Redux store. It is the only way to trigger a state change. When you call dispatch with an action, Redux calls the reducer function with the current state and the action, and stores the new state returned by the reducer.

**Ex:** When a user clicks a button to add an item to the cart, you call dispatch with an ADD_TO_CART action. Redux then updates the cart state accordingly.

**Code Snippet:**

```javascript
import { createStore } from 'redux';

const store = createStore(reducer);

// Basic dispatch
store.dispatch({ type: 'INCREMENT' });

// Dispatch with action creator
const addItem = (item) => ({
  type: 'ADD_ITEM',
  payload: item
});

store.dispatch(addItem({ id: 1, name: 'Apple' }));

// In React component
import { useDispatch } from 'react-redux';

function AddTodoButton() {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch({
      type: 'ADD_TODO',
      payload: { id: Date.now(), text: 'New Todo' }
    });
  };

  return Add Todo;
}

// Dispatching multiple actions
function addUserWithNotification(user) {
  return (dispatch) => {
    dispatch({ type: 'ADD_USER', payload: user });
    dispatch({ type: 'SHOW_NOTIFICATION', payload: 'User added!' });
  };
}
```

---

### Q8. What are Selectors in Redux?

**Ans:** Selectors are functions that extract specific pieces of data from the Redux store state. They encapsulate the logic for reading values from the store, making your components cleaner and more maintainable. Selectors can also compute derived data, allowing Redux to store the minimal possible state.

**Ex:** Instead of accessing state.users.filter(u => u.active) in every component, you create a selector getActiveUsers that does this, promoting reusability and easier refactoring.

**Code Snippet:**

```javascript
// Basic selectors
const selectTodos = (state) => state.todos;
const selectUser = (state) => state.user;
const selectFilter = (state) => state.filter;

// Selector with derived data
const selectCompletedTodos = (state) => {
  return state.todos.filter(todo => todo.completed);
};

const selectActiveTodos = (state) => {
  return state.todos.filter(todo => !todo.completed);
};

// Using selectors in components
import { useSelector } from 'react-redux';

function TodoList() {
  const todos = useSelector(selectTodos);
  const completedTodos = useSelector(selectCompletedTodos);

  return (

      Total: {todos.length}
      Completed: {completedTodos.length}

  );
}

// Parameterized selectors
const selectTodoById = (state, todoId) => {
  return state.todos.find(todo => todo.id === todoId);
};

function TodoItem({ id }) {
  const todo = useSelector(state => selectTodoById(state, id));
  return {todo.text};
}

// Reselect library for memoized selectors
import { createSelector } from 'reselect';

const selectTodosState = state => state.todos;
const selectFilterState = state => state.filter;

const selectFilteredTodos = createSelector(
  [selectTodosState, selectFilterState],
  (todos, filter) => {
    switch (filter) {
      case 'COMPLETED':
        return todos.filter(t => t.completed);
      case 'ACTIVE':
        return todos.filter(t => !t.completed);
      default:
        return todos;
    }
  }
);
```

---

### Q9. What is combineReducers?

**Ans:** combineReducers is a utility function that combines multiple reducer functions into a single reducer function. This is useful for splitting your state logic into separate functions, each managing independent parts of the state. Each reducer manages its own slice of the global state.

**Ex:** In an e-commerce app, you might have separate reducers for products, cart, user, and orders. combineReducers merges them into one root reducer.

**Code Snippet:**

```javascript
import { combineReducers, createStore } from "redux";

// Individual reducers for different state slices
function usersReducer(state = [], action) {
  switch (action.type) {
    case "ADD_USER":
      return [...state, action.payload];
    case "REMOVE_USER":
      return state.filter((user) => user.id !== action.payload);
    default:
      return state;
  }
}

function postsReducer(state = [], action) {
  switch (action.type) {
    case "ADD_POST":
      return [...state, action.payload];
    case "DELETE_POST":
      return state.filter((post) => post.id !== action.payload);
    default:
      return state;
  }
}

function authReducer(state = { isLoggedIn: false, user: null }, action) {
  switch (action.type) {
    case "LOGIN":
      return { isLoggedIn: true, user: action.payload };
    case "LOGOUT":
      return { isLoggedIn: false, user: null };
    default:
      return state;
  }
}

// Combine all reducers
const rootReducer = combineReducers({
  users: usersReducer,
  posts: postsReducer,
  auth: authReducer,
});

// Resulting state structure:
// {
//   users: [],
//   posts: [],
//   auth: { isLoggedIn: false, user: null }
// }

const store = createStore(rootReducer);

// Nested combineReducers
const userReducer = combineReducers({
  profile: userProfileReducer,
  settings: userSettingsReducer,
  preferences: userPreferencesReducer,
});

const finalRootReducer = combineReducers({
  user: userReducer,
  posts: postsReducer,
  comments: commentsReducer,
});
```

---

## React-Redux Integration

### Q10. How to integrate Redux with React?

**Ans:** To integrate Redux with React, you use the react-redux library which provides bindings between React and Redux. The Provider component makes the Redux store available to all nested components, and hooks like useSelector and useDispatch allow components to interact with the store.

**Ex:** You wrap your entire React app with Provider and pass the store to it. Then any component can use useSelector to read state and useDispatch to dispatch actions.

**Code Snippet:**

```javascript
// store.js
import { createStore } from 'redux';
import rootReducer from './reducers';

const store = createStore(rootReducer);
export default store;

// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';

ReactDOM.render(


  ,
  document.getElementById('root')
);

// App.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

function App() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const addTodo = () => {
    dispatch({
      type: 'ADD_TODO',
      payload: { id: Date.now(), text: 'New Todo', completed: false }
    });
  };

  return (

      Todos: {todos.length}
      Add Todo

  );
}

export default App;
```

---

### Q11. What is the Provider component?

**Ans:** Provider is a React component from react-redux that makes the Redux store available to all nested components in your application. You wrap your root component with Provider and pass the store as a prop. This eliminates the need to manually pass the store through every component.

**Ex:** Provider uses React Context API under the hood to make the store accessible anywhere in the component tree without prop drilling.

**Code Snippet:**

```javascript
import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import rootReducer from './reducers';
import App from './App';

const store = createStore(rootReducer);

// Provider makes store available to all components
ReactDOM.render(


  ,
  document.getElementById('root')
);

// Multiple providers (not common, but possible)
const store1 = createStore(reducer1);
const store2 = createStore(reducer2);

ReactDOM.render(




  ,
  document.getElementById('root')
);

// Provider with React 18
import { createRoot } from 'react-dom/client';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(



);
```

---

### Q12. What is useSelector hook?

**Ans:** useSelector is a React hook that allows you to extract data from the Redux store state. It takes a selector function as an argument, which receives the entire store state and returns the specific data you need. The component will automatically re-render when the selected data changes.

**Ex:** Instead of accessing the entire state, useSelector lets you pick only the data your component needs, optimizing performance by preventing unnecessary re-renders.

**Code Snippet:**

```javascript
import { useSelector } from 'react-redux';

function TodoList() {
  // Basic usage
  const todos = useSelector(state => state.todos);

  // Selecting nested data
  const userName = useSelector(state => state.user.profile.name);

  // Selecting with derived data
  const completedCount = useSelector(state =>
    state.todos.filter(todo => todo.completed).length
  );

  return (

      {userName}'s Todos
      Total: {todos.length}
      Completed: {completedCount}

  );
}

// Multiple selectors
function Dashboard() {
  const user = useSelector(state => state.user);
  const posts = useSelector(state => state.posts);
  const notifications = useSelector(state => state.notifications);

  return (





  );
}

// Equality comparison (avoiding unnecessary re-renders)
import { shallowEqual } from 'react-redux';

function UserProfile() {
  // Re-renders only if user object reference changes
  const user = useSelector(state => state.user);

  // Re-renders only if user properties change (shallow comparison)
  const user2 = useSelector(state => state.user, shallowEqual);

  // Custom equality function
  const user3 = useSelector(
    state => state.user,
    (prev, next) => prev.id === next.id
  );

  return {user.name};
}

// Using with selectors
const selectActiveTodos = state =>
  state.todos.filter(todo => !todo.completed);

function ActiveTodoList() {
  const activeTodos = useSelector(selectActiveTodos);

  return (

      {activeTodos.map(todo => (
        {todo.text}
      ))}

  );
}
```

---

### Q13. What is useDispatch hook?

**Ans:** useDispatch is a React hook that returns a reference to the dispatch function from the Redux store. You can use it to dispatch actions from your React components. This hook doesn't take any arguments and returns the same dispatch function reference for the lifetime of the component.

**Ex:** When a user clicks a button to add an item, you use the dispatch function from useDispatch to send the action to Redux.

**Code Snippet:**

```javascript
import { useDispatch } from 'react-redux';

function AddTodoForm() {
  const dispatch = useDispatch();
  const [text, setText] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Dispatch action
    dispatch({
      type: 'ADD_TODO',
      payload: { id: Date.now(), text, completed: false }
    });

    setText('');
  };

  return (

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      Add

  );
}

// Using with action creators
import { addTodo, removeTodo, toggleTodo } from './actions';

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (

      <span
        onClick={() => dispatch(toggleTodo(todo.id))}
        style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
      >
        {todo.text}

      <button onClick={() => dispatch(removeTodo(todo.id))}>
        Delete


  );
}

// Dispatching multiple actions
function LoginButton({ credentials }) {
  const dispatch = useDispatch();

  const handleLogin = async () => {
    dispatch({ type: 'LOGIN_REQUEST' });

    try {
      const user = await loginAPI(credentials);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      dispatch({ type: 'SHOW_NOTIFICATION', payload: 'Logged in successfully' });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
    }
  };

  return Login;
}

// Using dispatch in useEffect
function AutoSaveForm() {
  const dispatch = useDispatch();
  const formData = useSelector(state => state.form);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: 'AUTO_SAVE', payload: formData });
    }, 2000);

    return () => clearTimeout(timer);
  }, [formData, dispatch]);

  return Form auto-saves...;
}
```

---

### Q14. What is useStore hook?

**Ans:** useStore is a React hook that returns a reference to the Redux store instance. This hook should be used sparingly as it's generally better to use useSelector and useDispatch. It's useful when you need direct access to the store for advanced use cases like replacing reducers or accessing the store outside of React.

**Ex:** You might use useStore when integrating with non-React code or libraries that need direct store access.

**Code Snippet:**

```javascript
import { useStore } from 'react-redux';

function StoreInfo() {
  const store = useStore();

  // Get current state (use useSelector instead for normal cases)
  const state = store.getState();

  // Subscribe to changes manually (use useSelector instead)
  React.useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      console.log('State changed:', store.getState());
    });

    return unsubscribe;
  }, [store]);

  return Check console for state changes;
}

// Advanced: Dynamic reducer injection
function DynamicFeature() {
  const store = useStore();

  React.useEffect(() => {
    // Inject reducer for this feature dynamically
    const newReducer = combineReducers({
      ...store.getState(),
      dynamicFeature: dynamicFeatureReducer
    });

    store.replaceReducer(newReducer);

    return () => {
      // Cleanup: remove the reducer when component unmounts
      const cleanedReducer = combineReducers({
        // Remove dynamicFeature
      });
      store.replaceReducer(cleanedReducer);
    };
  }, [store]);

  return Dynamic Feature;
}

// Accessing store in non-React code
import { useStore } from 'react-redux';

function IntegrationComponent() {
  const store = useStore();

  React.useEffect(() => {
    // Pass store to external library
    externalLibrary.init(store);

    return () => {
      externalLibrary.cleanup();
    };
  }, [store]);

  return External Integration;
}

// Note: Prefer useSelector and useDispatch for normal cases
function PreferredApproach() {
  // ✅ Better approach
  const data = useSelector(state => state.data);
  const dispatch = useDispatch();

  // ❌ Avoid unless necessary
  const store = useStore();
  const data2 = store.getState().data;

  return {data};
}
```

---

## Advanced Patterns

### Q15. What are Async Actions and how to handle them?

**Ans:** Redux itself is synchronous, but real applications need to handle asynchronous operations like API calls. Async actions are handled using middleware like Redux Thunk or Redux Saga. Thunk allows action creators to return functions instead of action objects, enabling you to dispatch actions asynchronously.

**Ex:** When fetching user data from an API, you dispatch a loading action, make the API call, then dispatch success or failure actions based on the result.

**Code Snippet:**

```javascript
// Install: npm install redux-thunk

// Setup with Redux Thunk
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from './reducers';

const store = createStore(rootReducer, applyMiddleware(thunk));

// Action types
const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE';

// Async action creator (thunk)
function fetchUsers() {
  return async (dispatch) => {
    // Dispatch loading state
    dispatch({ type: FETCH_USERS_REQUEST });

    try {
      const response = await fetch('https://api.example.com/users');
      const data = await response.json();

      // Dispatch success
      dispatch({
        type: FETCH_USERS_SUCCESS,
        payload: data
      });
    } catch (error) {
      // Dispatch failure
      dispatch({
        type: FETCH_USERS_FAILURE,
        payload: error.message
      });
    }
  };
}

// Reducer
const initialState = {
  users: [],
  loading: false,
  error: null
};

function usersReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_USERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };

    case FETCH_USERS_SUCCESS:
      return {
        ...state,
        loading: false,
        users: action.payload
      };

    case FETCH_USERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
}

// Using in component
import { useDispatch, useSelector } from 'react-redux';

function UsersList() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector(state => state.users);

  React.useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return Loading...;
  if (error) return Error: {error};

  return (

      {users.map(user => (
        {user.name}
      ))}

  );
}

// Thunk with parameters
function fetchUserById(userId) {
  return async (dispatch, getState) => {
    const { users } = getState();

    // Check if already in state
    if (users.find(u => u.id === userId)) {
      return;
    }

    dispatch({ type: 'FETCH_USER_REQUEST' });

    try {
      const response = await fetch(`https://api.example.com/users/${userId}`);
      const user = await response.json();

      dispatch({ type: 'FETCH_USER_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_FAILURE', payload: error.message });
    }
  };
}
```

---

### Q16. What is Redux Thunk?

**Ans:** Redux Thunk is middleware that allows you to write action creators that return a function instead of an action object. The thunk can be used to delay the dispatch of an action, or to dispatch only if a certain condition is met. The inner function receives the store methods dispatch and getState as parameters.

**Ex:** Thunk is perfect for handling API calls where you need to dispatch multiple actions (loading, success, error) based on the async operation result.

**Code Snippet:**

```javascript
import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";

const store = createStore(rootReducer, applyMiddleware(thunk));

// Basic thunk
function incrementAsync() {
  return (dispatch) => {
    setTimeout(() => {
      dispatch({ type: "INCREMENT" });
    }, 1000);
  };
}

// Thunk with conditions
function incrementIfOdd() {
  return (dispatch, getState) => {
    const { count } = getState();

    if (count % 2 !== 0) {
      dispatch({ type: "INCREMENT" });
    }
  };
}

// Complex thunk with multiple dispatches
function loginUser(credentials) {
  return async (dispatch, getState) => {
    dispatch({ type: "LOGIN_REQUEST" });

    try {
      // First API call - login
      const authResponse = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      const authData = await authResponse.json();

      dispatch({ type: "LOGIN_SUCCESS", payload: authData });

      // Second API call - fetch user profile
      const profileResponse = await fetch("/api/profile", {
        headers: { Authorization: `Bearer ${authData.token}` },
      });
      const profileData = await profileResponse.json();

      dispatch({ type: "PROFILE_SUCCESS", payload: profileData });

      // Third action - show notification
      dispatch({
        type: "SHOW_NOTIFICATION",
        payload: "Login successful!",
      });
    } catch (error) {
      dispatch({ type: "LOGIN_FAILURE", payload: error.message });
    }
  };
}

// Thunk returning a value
function fetchUserIfNeeded(userId) {
  return (dispatch, getState) => {
    const { users } = getState();

    if (shouldFetchUser(users, userId)) {
      return dispatch(fetchUser(userId));
    } else {
      return Promise.resolve();
    }
  };
}

function shouldFetchUser(users, userId) {
  const user = users[userId];
  if (!user) return true;
  if (user.isFetching) return false;
  return user.didInvalidate;
}

// Thunk with custom arguments
const customThunkMiddleware =
  ({ dispatch, getState }) =>
  (next) =>
  (action) => {
    if (typeof action === "function") {
      return action(dispatch, getState, { api, services });
    }
    return next(action);
  };

function fetchWithCustomArg() {
  return (dispatch, getState, { api }) => {
    return api.get("/users").then((users) => {
      dispatch({ type: "FETCH_SUCCESS", payload: users });
    });
  };
}
```

---

### Q17. What is Redux Saga?

**Ans:** Redux Saga is a middleware library that aims to make application side effects (async operations, API calls) easier to manage, more efficient to execute, and better at handling failures. It uses ES6 Generators to make asynchronous flows easy to read, write, and test. Sagas are implemented as Generator functions that yield objects to the redux-saga middleware.

**Ex:** Saga is like a separate thread in your application that's solely responsible for side effects. It listens for specific actions and executes corresponding async logic.

**Code Snippet:**

```javascript
// Install: npm install redux-saga

import { call, put, takeEvery, takeLatest, all } from "redux-saga/effects";

// Worker saga: performs the async operation
function* fetchUsersSaga() {
  try {
    // put is equivalent to dispatch
    yield put({ type: "FETCH_USERS_REQUEST" });

    // call makes the API call
    const response = yield call(fetch, "https://api.example.com/users");
    const users = yield call([response, "json"]);

    yield put({ type: "FETCH_USERS_SUCCESS", payload: users });
  } catch (error) {
    yield put({ type: "FETCH_USERS_FAILURE", payload: error.message });
  }
}

// Watcher saga: watches for actions
function* watchFetchUsers() {
  // takeEvery runs fetchUsersSaga for every FETCH_USERS action
  yield takeEvery("FETCH_USERS", fetchUsersSaga);
}

// Root saga
function* rootSaga() {
  yield all([watchFetchUsers(), watchDeleteUser(), watchUpdateUser()]);
}

// Setup with store
import createSagaMiddleware from "redux-saga";
import { createStore, applyMiddleware } from "redux";

const sagaMiddleware = createSagaMiddleware();
const store = createStore(rootReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(rootSaga);

// takeLatest - cancels previous if new action dispatched
function* watchSearchUsers() {
  yield takeLatest("SEARCH_USERS", searchUsersSaga);
}

function* searchUsersSaga(action) {
  try {
    const results = yield call(api.searchUsers, action.payload);
    yield put({ type: "SEARCH_SUCCESS", payload: results });
  } catch (error) {
    yield put({ type: "SEARCH_FAILURE", payload: error.message });
  }
}

// Advanced: Race effect
import { race, delay } from "redux-saga/effects";

function* fetchWithTimeout() {
  const { response, timeout } = yield race({
    response: call(fetchUsers),
    timeout: delay(5000),
  });

  if (timeout) {
    yield put({ type: "FETCH_TIMEOUT" });
  } else {
    yield put({ type: "FETCH_SUCCESS", payload: response });
  }
}

// Advanced: Channels for event-based communication
import { take, actionChannel } from "redux-saga/effects";

function* watchRequests() {
  const requestChannel = yield actionChannel("REQUEST");

  while (true) {
    const action = yield take(requestChannel);
    yield call(handleRequest, action.payload);
  }
}

// Error handling
function* handleErrors() {
  try {
    yield call(riskyOperation);
  } catch (error) {
    yield put({ type: "ERROR_OCCURRED", payload: error });
  } finally {
    // Always executes
    yield call(cleanup);
  }
}
```

---

### Q18. What is the difference between Redux Thunk and Redux Saga?

**Ans:** Redux Thunk is simpler and uses functions for async logic, making it easier to learn and suitable for most applications. Redux Saga is more powerful and uses generator functions, providing better control over complex async flows, cancellation, racing, and testing. Thunk is imperative while Saga is declarative.

**Ex:** Use Thunk for simple API calls. Use Saga when you need to cancel requests, debounce actions, handle complex async flows, or need more testability.

**Code Snippet:**

```javascript
// REDUX THUNK
// Pros: Simple, easy to learn, straightforward
// Cons: Hard to test, harder to cancel, imperative

function fetchUserThunk(userId) {
  return async (dispatch) => {
    dispatch({ type: "FETCH_REQUEST" });

    try {
      const response = await fetch(`/api/users/${userId}`);
      const user = await response.json();
      dispatch({ type: "FETCH_SUCCESS", payload: user });
    } catch (error) {
      dispatch({ type: "FETCH_FAILURE", payload: error.message });
    }
  };
}

// Usage
dispatch(fetchUserThunk(123));

// REDUX SAGA
// Pros: Testable, cancellable, powerful, declarative
// Cons: Steeper learning curve, more boilerplate

function* fetchUserSaga(action) {
  try {
    yield put({ type: "FETCH_REQUEST" });

    const user = yield call(fetch, `/api/users/${action.payload}`);
    const userData = yield call([user, "json"]);

    yield put({ type: "FETCH_SUCCESS", payload: userData });
  } catch (error) {
    yield put({ type: "FETCH_FAILURE", payload: error.message });
  }
}

function* watchFetchUser() {
  yield takeLatest("FETCH_USER", fetchUserSaga);
}

// Usage
dispatch({ type: "FETCH_USER", payload: 123 });

// COMPARISON: Debouncing

// Thunk - requires external library or manual implementation
import debounce from "lodash.debounce";

const debouncedSearch = debounce((dispatch, query) => {
  dispatch(searchUsers(query));
}, 500);

// Saga - built-in support
import { debounce } from "redux-saga/effects";

function* watchSearchDebounced() {
  yield debounce(500, "SEARCH_USERS", searchUsersSaga);
}

// COMPARISON: Cancellation

// Thunk - difficult, requires AbortController
let abortController;

function searchThunk(query) {
  return async (dispatch) => {
    if (abortController) {
      abortController.abort();
    }

    abortController = new AbortController();

    try {
      const response = await fetch(`/api/search?q=${query}`, {
        signal: abortController.signal,
      });
      const results = await response.json();
      dispatch({ type: "SEARCH_SUCCESS", payload: results });
    } catch (error) {
      if (error.name !== "AbortError") {
        dispatch({ type: "SEARCH_FAILURE", payload: error.message });
      }
    }
  };
}

// Saga - built-in with takeLatest
function* watchSearch() {
  // Automatically cancels previous search
  yield takeLatest("SEARCH", searchSaga);
}

// COMPARISON: Testing

// Thunk testing - requires mocking
import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";

const mockStore = configureMockStore([thunk]);

it("fetches users", async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ json: () => Promise.resolve([]) }),
  );

  const store = mockStore({});
  await store.dispatch(fetchUsers());

  expect(store.getActions()).toEqual([
    { type: "FETCH_REQUEST" },
    { type: "FETCH_SUCCESS", payload: [] },
  ]);
});

// Saga testing - pure functions, no mocking needed
import { call, put } from "redux-saga/effects";

it("fetches users", () => {
  const gen = fetchUsersSaga();

  expect(gen.next().value).toEqual(put({ type: "FETCH_REQUEST" }));
  expect(gen.next().value).toEqual(call(fetch, "/api/users"));

  const users = [{ id: 1 }];
  expect(gen.next(users).value).toEqual(
    put({ type: "FETCH_SUCCESS", payload: users }),
  );
});
```

---

### Q19. What is Normalized State?

**Ans:** Normalized state means structuring your Redux state like a database, where items are stored by ID in objects rather than arrays. This prevents data duplication, makes updates easier, and improves performance. Instead of nested data, you store flat collections with references between them.

**Ex:** Instead of storing posts with nested author objects, you store posts and authors separately, with posts referencing author IDs. This way, updating an author updates it everywhere.

**Code Snippet:**

```javascript
// ❌ Non-normalized state (BAD)
const state = {
  posts: [
    {
      id: 1,
      title: "Hello",
      author: {
        id: 1,
        name: "John",
        email: "john@example.com",
      },
      comments: [
        {
          id: 1,
          text: "Great!",
          author: {
            id: 2,
            name: "Jane",
            email: "jane@example.com",
          },
        },
      ],
    },
  ],
};

// Problems:
// 1. Data duplication (author appears multiple times)
// 2. Hard to update (if John changes email, update everywhere)
// 3. Complex nested structure

// ✅ Normalized state (GOOD)
const normalizedState = {
  users: {
    byId: {
      1: { id: 1, name: "John", email: "john@example.com" },
      2: { id: 2, name: "Jane", email: "jane@example.com" },
    },
    allIds: [1, 2],
  },
  posts: {
    byId: {
      1: { id: 1, title: "Hello", authorId: 1, commentIds: [1] },
    },
    allIds: [1],
  },
  comments: {
    byId: {
      1: { id: 1, text: "Great!", authorId: 2, postId: 1 },
    },
    allIds: [1],
  },
};

// Benefits:
// 1. No duplication
// 2. Easy updates
// 3. Fast lookups by ID

// Reducer for normalized state
function postsReducer(state = { byId: {}, allIds: [] }, action) {
  switch (action.type) {
    case "ADD_POST":
      const { id } = action.payload;
      return {
        byId: {
          ...state.byId,
          [id]: action.payload,
        },
        allIds: [...state.allIds, id],
      };

    case "UPDATE_POST":
      return {
        ...state,
        byId: {
          ...state.byId,
          [action.payload.id]: {
            ...state.byId[action.payload.id],
            ...action.payload,
          },
        },
      };

    case "DELETE_POST":
      const { [action.payload]: deleted, ...remainingPosts } = state.byId;
      return {
        byId: remainingPosts,
        allIds: state.allIds.filter((id) => id !== action.payload),
      };

    default:
      return state;
  }
}

// Using normalizr library
import { normalize, schema } from "normalizr";

// Define schemas
const user = new schema.Entity("users");
const comment = new schema.Entity("comments", {
  author: user,
});
const post = new schema.Entity("posts", {
  author: user,
  comments: [comment],
});

// Original API response
const originalData = {
  id: 1,
  title: "Hello",
  author: { id: 1, name: "John" },
  comments: [{ id: 1, text: "Great!", author: { id: 2, name: "Jane" } }],
};

// Normalize
const normalizedData = normalize(originalData, post);

// Result:
// {
//   entities: {
//     users: { 1: { id: 1, name: 'John' }, 2: { id: 2, name: 'Jane' } },
//     comments: { 1: { id: 1, text: 'Great!', author: 2 } },
//     posts: { 1: { id: 1, title: 'Hello', author: 1, comments: [1] } }
//   },
//   result: 1
// }

// Selectors for normalized state
const selectPost = (state, postId) => state.posts.byId[postId];

const selectPostWithAuthor = (state, postId) => {
  const post = state.posts.byId[postId];
  const author = state.users.byId[post.authorId];
  return { ...post, author };
};

const selectAllPosts = (state) => {
  return state.posts.allIds.map((id) => state.posts.byId[id]);
};
```

---

### Q20. What is Immer and how does it help with Redux?

**Ans:** Immer is a library that allows you to work with immutable state in a more convenient way by using "draft" state. It lets you write code that appears to mutate state directly, but actually creates immutable updates behind the scenes. This makes reducers easier to write and read.

**Ex:** Instead of spreading objects and arrays to create new references, you can directly modify the draft state and Immer handles immutability for you.

**Code Snippet:**

```javascript
// Install: npm install immer

import produce from "immer";

// ❌ Without Immer - Complex nested updates
function todosReducer(state = initialState, action) {
  switch (action.type) {
    case "UPDATE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.updates }
            : todo,
        ),
      };

    case "ADD_TAG_TO_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.todoId
            ? {
                ...todo,
                tags: [...todo.tags, action.payload.tag],
              }
            : todo,
        ),
      };

    default:
      return state;
  }
}

// ✅ With Immer - Much simpler
function todosReducer(state = initialState, action) {
  return produce(state, (draft) => {
    switch (action.type) {
      case "UPDATE_TODO":
        const todo = draft.todos.find((t) => t.id === action.payload.id);
        if (todo) {
          Object.assign(todo, action.payload.updates);
        }
        break;

      case "ADD_TAG_TO_TODO":
        const todoToTag = draft.todos.find(
          (t) => t.id === action.payload.todoId,
        );
        if (todoToTag) {
          todoToTag.tags.push(action.payload.tag);
        }
        break;
    }
  });
}

// Immer with Redux Toolkit (built-in)
import { createSlice } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",
  initialState: { todos: [] },
  reducers: {
    updateTodo(state, action) {
      // Looks like mutation, but Immer handles it
      const todo = state.todos.find((t) => t.id === action.payload.id);
      if (todo) {
        Object.assign(todo, action.payload.updates);
      }
    },

    addTagToTodo(state, action) {
      const todo = state.todos.find((t) => t.id === action.payload.todoId);
      if (todo) {
        todo.tags.push(action.payload.tag);
      }
    },
  },
});

// Complex nested state updates
const complexState = {
  users: {
    byId: {
      1: {
        id: 1,
        name: "John",
        preferences: { theme: "dark", notifications: [] },
      },
    },
  },
};

// Without Immer
function updateUserTheme(state, userId, theme) {
  return {
    ...state,
    users: {
      ...state.users,
      byId: {
        ...state.users.byId,
        [userId]: {
          ...state.users.byId[userId],
          preferences: {
            ...state.users.byId[userId].preferences,
            theme,
          },
        },
      },
    },
  };
}

// With Immer
function updateUserTheme(state, userId, theme) {
  return produce(state, (draft) => {
    draft.users.byId[userId].preferences.theme = theme;
  });
}

// Immer with array operations
function arrayOperations(state, action) {
  return produce(state, (draft) => {
    // Push
    draft.items.push(action.payload);

    // Filter
    draft.items = draft.items.filter((item) => item.id !== action.payload);

    // Sort
    draft.items.sort((a, b) => a.name.localeCompare(b.name));

    // Splice
    draft.items.splice(action.payload.index, 1);

    // Unshift
    draft.items.unshift(action.payload);
  });
}

// Returning new state explicitly (escaping Immer)
function mixedReducer(state, action) {
  return produce(state, (draft) => {
    if (action.type === "RESET") {
      // Return new state instead of modifying draft
      return initialState;
    }

    // Normal Immer mutations
    draft.count += 1;
  });
}
```

---

## Middleware

### Q21. What is Middleware in Redux?

**Ans:** Middleware in Redux provides a third-party extension point between dispatching an action and the moment it reaches the reducer. It's a way to extend Redux with custom functionality. Middleware can log actions, perform async operations, route actions, or modify actions before they reach reducers.

**Ex:** Logging middleware can log every action and state change, helping with debugging. Thunk middleware enables async action creators.

**Code Snippet:**

```javascript
// Basic middleware structure
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action);
  console.log("Previous State:", store.getState());

  const result = next(action);

  console.log("Next State:", store.getState());
  return result;
};

// Applying middleware
import { createStore, applyMiddleware } from "redux";

const store = createStore(rootReducer, applyMiddleware(loggerMiddleware));

// Multiple middleware
import thunk from "redux-thunk";
import logger from "redux-logger";

const store = createStore(rootReducer, applyMiddleware(thunk, logger));

// Custom async middleware
const asyncMiddleware = (store) => (next) => (action) => {
  if (typeof action === "function") {
    return action(store.dispatch, store.getState);
  }
  return next(action);
};

// Error handling middleware
const errorMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error("Error in reducer:", error);
    store.dispatch({ type: "ERROR_OCCURRED", payload: error.message });
    throw error;
  }
};

// Analytics middleware
const analyticsMiddleware = (store) => (next) => (action) => {
  // Send to analytics
  if (action.type.startsWith("USER_")) {
    analytics.track(action.type, action.payload);
  }

  return next(action);
};

// API middleware
const apiMiddleware = (store) => (next) => (action) => {
  if (action.type !== "API_REQUEST") {
    return next(action);
  }

  const { endpoint, method, body, onSuccess, onFailure } = action.payload;

  fetch(endpoint, { method, body: JSON.stringify(body) })
    .then((res) => res.json())
    .then((data) => store.dispatch({ type: onSuccess, payload: data }))
    .catch((error) => store.dispatch({ type: onFailure, payload: error }));
};

// Usage
store.dispatch({
  type: "API_REQUEST",
  payload: {
    endpoint: "/api/users",
    method: "GET",
    onSuccess: "FETCH_USERS_SUCCESS",
    onFailure: "FETCH_USERS_FAILURE",
  },
});

// Conditional middleware
const conditionalMiddleware = (store) => (next) => (action) => {
  const state = store.getState();

  // Only allow certain actions when authenticated
  if (action.type.startsWith("ADMIN_") && !state.auth.isAdmin) {
    console.warn("Unauthorized action blocked:", action.type);
    return;
  }

  return next(action);
};

// Middleware composition
import { applyMiddleware, compose } from "redux";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  composeEnhancers(
    applyMiddleware(
      thunk,
      loggerMiddleware,
      errorMiddleware,
      analyticsMiddleware,
    ),
  ),
);
```

---

### Q22. What is redux-logger?

**Ans:** redux-logger is a logging middleware for Redux that logs actions and state changes to the console. It shows the previous state, the action that was dispatched, and the next state after the reducer processed the action. This is extremely helpful for debugging and understanding how your state changes over time.

**Ex:** When you dispatch an action to add a todo, redux-logger shows you the complete state before and after, along with the action details, making it easy to track state changes.

**Code Snippet:**

```javascript
// Install: npm install redux-logger

import { createStore, applyMiddleware } from "redux";
import logger from "redux-logger";

// Basic setup
const store = createStore(rootReducer, applyMiddleware(logger));

// With other middleware (logger should be last)
import thunk from "redux-thunk";

const store = createStore(rootReducer, applyMiddleware(thunk, logger));

// Custom logger configuration
import { createLogger } from "redux-logger";

const loggerConfig = createLogger({
  // Collapse log groups
  collapsed: true,

  // Only log in development
  predicate: (getState, action) => process.env.NODE_ENV === "development",

  // Custom colors
  colors: {
    title: () => "blue",
    prevState: () => "gray",
    action: () => "green",
    nextState: () => "gray",
    error: () => "red",
  },

  // Filter actions
  predicate: (getState, action) => !action.type.includes("@@"),

  // Transform state before logging
  stateTransformer: (state) => {
    return {
      ...state,
      password: "***", // Hide sensitive data
    };
  },

  // Custom action formatting
  actionTransformer: (action) => {
    if (action.type === "SET_PASSWORD") {
      return { ...action, payload: "***" };
    }
    return action;
  },

  // Show diff between states
  diff: true,

  // Log duration
  duration: true,

  // Log timestamp
  timestamp: true,
});

const store = createStore(rootReducer, applyMiddleware(thunk, loggerConfig));

// Production setup - disable logger
const middlewares = [thunk];

if (process.env.NODE_ENV === "development") {
  middlewares.push(logger);
}

const store = createStore(rootReducer, applyMiddleware(...middlewares));

// Custom simple logger (if you don't want redux-logger)
const simpleLogger = (store) => (next) => (action) => {
  console.group(action.type);
  console.info("dispatching", action);
  let result = next(action);
  console.log("next state", store.getState());
  console.groupEnd();
  return result;
};

// Advanced: Conditional logging
const conditionalLogger = createLogger({
  predicate: (getState, action) => {
    const state = getState();
    // Only log user-related actions when user is admin
    if (action.type.startsWith("USER_")) {
      return state.auth.isAdmin;
    }
    return true;
  },
});
```

---

### Q23. How to create custom middleware?

**Ans:** Custom middleware in Redux is created as a curried function that takes store, next, and action as parameters. The middleware can inspect actions, dispatch additional actions, perform side effects, or modify actions before they reach the reducer. It follows the pattern: store => next => action => { /_ logic _/ }.

**Ex:** You might create middleware to automatically save state to localStorage, validate actions, or implement undo/redo functionality.

**Code Snippet:**

```javascript
// Basic custom middleware template
const myMiddleware = (store) => (next) => (action) => {
  // Before action reaches reducer
  // You have access to:
  // - store.getState() - current state
  // - store.dispatch - dispatch function
  // - action - the action being dispatched

  // Pass action to next middleware or reducer
  const result = next(action);

  // After action processed by reducer
  // store.getState() now has updated state

  return result;
};

// LocalStorage sync middleware
const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  // Save to localStorage after every action
  const state = store.getState();
  localStorage.setItem("reduxState", JSON.stringify(state));

  return result;
};

// Action validation middleware
const validationMiddleware = (store) => (next) => (action) => {
  // Ensure all actions have type
  if (!action.type) {
    console.error("Action must have a type:", action);
    return;
  }

  // Validate payload
  if (action.type === "ADD_TODO" && !action.payload.text) {
    console.error("ADD_TODO requires text in payload");
    return;
  }

  return next(action);
};

// Crash reporter middleware
const crashReporter = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error("Error in action:", action);
    console.error("Error details:", error);

    // Send to error tracking service
    errorTrackingService.logError({
      action,
      state: store.getState(),
      error: error.message,
    });

    throw error;
  }
};

// Debounce middleware
const debounceMiddleware = (store) => {
  const timers = {};

  return (next) => (action) => {
    const { type, meta } = action;

    if (!meta || !meta.debounce) {
      return next(action);
    }

    if (timers[type]) {
      clearTimeout(timers[type]);
    }

    timers[type] = setTimeout(() => {
      next(action);
      delete timers[type];
    }, meta.debounce);
  };
};

// Usage
dispatch({
  type: "SEARCH_USERS",
  payload: query,
  meta: { debounce: 500 },
});

// Undo/Redo middleware
const undoRedoMiddleware = (store) => {
  let history = [];
  let currentIndex = -1;

  return (next) => (action) => {
    if (action.type === "UNDO") {
      if (currentIndex > 0) {
        currentIndex--;
        return { type: "SET_STATE", payload: history[currentIndex] };
      }
      return;
    }

    if (action.type === "REDO") {
      if (currentIndex < history.length - 1) {
        currentIndex++;
        return { type: "SET_STATE", payload: history[currentIndex] };
      }
      return;
    }

    const result = next(action);

    // Save state to history
    const newState = store.getState();
    history = history.slice(0, currentIndex + 1);
    history.push(newState);
    currentIndex++;

    return result;
  };
};

// Rate limiting middleware
const rateLimitMiddleware = (store) => {
  const limits = new Map();

  return (next) => (action) => {
    const { type, meta } = action;

    if (!meta || !meta.rateLimit) {
      return next(action);
    }

    const now = Date.now();
    const lastCall = limits.get(type);

    if (lastCall && now - lastCall < meta.rateLimit) {
      console.warn(`Action ${type} rate limited`);
      return;
    }

    limits.set(type, now);
    return next(action);
  };
};

// Async middleware (similar to thunk)
const customAsyncMiddleware = (store) => (next) => (action) => {
  if (typeof action === "function") {
    return action(store.dispatch, store.getState);
  }

  if (action.promise) {
    return action.promise
      .then((result) => store.dispatch({ ...action, payload: result }))
      .catch((error) =>
        store.dispatch({ ...action, error: true, payload: error }),
      );
  }

  return next(action);
};

// Combining middleware
import { createStore, applyMiddleware } from "redux";

const store = createStore(
  rootReducer,
  applyMiddleware(
    crashReporter,
    validationMiddleware,
    debounceMiddleware,
    rateLimitMiddleware,
    localStorageMiddleware,
  ),
);
```

---

## Redux Toolkit

### Q24. What is Redux Toolkit?

**Ans:** Redux Toolkit (RTK) is the official, opinionated, batteries-included toolset for efficient Redux development. It includes utilities to simplify common Redux use cases like store setup, creating reducers and actions, and handling immutable updates. It's designed to be the standard way to write Redux logic and addresses common concerns about Redux being too complicated.

**Ex:** Instead of writing action types, action creators, and reducers separately, RTK's createSlice does it all in one place with less boilerplate.

**Code Snippet:**

```javascript
// Install: npm install @reduxjs/toolkit react-redux

// Traditional Redux - lots of boilerplate
// Action types
const ADD_TODO = 'ADD_TODO';
const TOGGLE_TODO = 'TOGGLE_TODO';

// Action creators
const addTodo = (text) => ({ type: ADD_TODO, payload: { text } });
const toggleTodo = (id) => ({ type: TOGGLE_TODO, payload: id });

// Reducer
function todosReducer(state = [], action) {
  switch (action.type) {
    case ADD_TODO:
      return [...state, { id: Date.now(), text: action.payload.text, completed: false }];
    case TOGGLE_TODO:
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    default:
      return state;
  }
}

// Redux Toolkit - much simpler
import { createSlice, configureStore } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      // Direct mutation works with Immer
      state.push({
        id: Date.now(),
        text: action.payload.text,
        completed: false
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    }
  }
});

// Export actions and reducer
export const { addTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;

// Store setup - traditional Redux
import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';

const rootReducer = combineReducers({
  todos: todosReducer,
  users: usersReducer
});

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk))
);

// Store setup - Redux Toolkit
import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './features/todos/todosSlice';
import usersReducer from './features/users/usersSlice';

const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer
  }
  // Automatically includes thunk, devtools, and serialization checks
});

// Using in React component
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo } from './features/todos/todosSlice';

function TodoApp() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    dispatch(addTodo({ text: 'New Todo' }));
  };

  return (

      Add Todo
      {todos.map(todo => (
        <div key={todo.id} onClick={() => dispatch(toggleTodo(todo.id))}>
          {todo.text}

      ))}

  );
}
```

---

### Q25. What is createSlice in Redux Toolkit?

**Ans:** createSlice is a function that accepts an initial state, an object of reducer functions, and a slice name, and automatically generates action creators and action types. It uses Immer internally, allowing you to write "mutating" immutable update logic. createSlice simplifies the most common Redux use case pattern.

**Ex:** Instead of separately writing action types, action creators, and switch-case reducers, createSlice generates all of them from a single configuration object.

**Code Snippet:**

```javascript
import { createSlice } from '@reduxjs/toolkit';

// Basic slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    }
  }
});

// Auto-generated actions
export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// Auto-generated reducer
export default counterSlice.reducer;

// Usage
dispatch(increment());
dispatch(incrementByAmount(5));

// Complex slice with nested state
const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    settings: {
      theme: 'light',
      notifications: true
    },
    loading: false,
    error: null
  },
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    updateSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    setTheme: (state, action) => {
      state.settings.theme = action.payload;
    },
    toggleNotifications: (state) => {
      state.settings.notifications = !state.settings.notifications;
    }
  }
});

// Prepare callback for action payload
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (text) => {
        return {
          payload: {
            id: Date.now(),
            text,
            completed: false,
            createdAt: new Date().toISOString()
          }
        };
      }
    }
  }
});

// Now dispatch just needs text
dispatch(addTodo('Learn Redux Toolkit'));

// Multiple prepare arguments
const postsSlice = createSlice({
  name: 'posts',
  initialState: [],
  reducers: {
    addPost: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (title, content, userId) => {
        return {
          payload: {
            id: Date.now(),
            title,
            content,
            userId,
            createdAt: new Date().toISOString(),
            likes: 0
          }
        };
      }
    }
  }
});

dispatch(addPost('Title', 'Content', 123));

// ExtraReducers for handling actions from other slices
const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: [],
  reducers: {
    addNotification: (state, action) => {
      state.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTodo, (state, action) => {
        state.push({
          id: Date.now(),
          message: `Todo added: ${action.payload.text}`
        });
      })
      .addCase(userSlice.actions.setProfile, (state, action) => {
        state.push({
          id: Date.now(),
          message: `Profile updated for ${action.payload.name}`
        });
      });
  }
});

// Real-world example - Shopping cart
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    total: 0
  },
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.total += action.payload.price;
    },
    removeItem: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        state.total -= item.price * item.quantity;
        state.items = state.items.filter(item => item.id !== action.payload);
      }
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        const diff = quantity - item.quantity;
        item.quantity = quantity;
        state.total += item.price * diff;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    }
  }
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
```

---

### Q26. What is createAsyncThunk?

**Ans:** createAsyncThunk is a function that generates thunks for handling async logic. It generates promise lifecycle action types (pending, fulfilled, rejected) and dispatches them automatically based on the promise you return. This eliminates the need to manually dispatch loading, success, and error actions.

**Ex:** For a user login API call, createAsyncThunk automatically dispatches pending when started, fulfilled when successful, and rejected when failed, along with the appropriate payloads.

**Code Snippet:**

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Basic async thunk
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    const response = await fetch('https://api.example.com/users');
    return response.json();
  }
);

// Automatically generates these action types:
// - users/fetchUsers/pending
// - users/fetchUsers/fulfilled
// - users/fetchUsers/rejected

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    entities: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.entities = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

// Usage in component
function UsersList() {
  const dispatch = useDispatch();
  const { entities, loading, error } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return Loading...;
  if (error) return Error: {error};

  return {entities.map(user => {user.name})};
}

// Async thunk with parameters
export const fetchUserById = createAsyncThunk(
  'users/fetchUserById',
  async (userId) => {
    const response = await fetch(`https://api.example.com/users/${userId}`);
    return response.json();
  }
);

// dispatch(fetchUserById(123));

// Async thunk with multiple parameters
export const updateUser = createAsyncThunk(
  'users/updateUser',
  async ({ userId, updates }) => {
    const response = await fetch(`https://api.example.com/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return response.json();
  }
);

// dispatch(updateUser({ userId: 123, updates: { name: 'John' } }));

// Accessing state and dispatch in thunk
export const fetchUserIfNeeded = createAsyncThunk(
  'users/fetchUserIfNeeded',
  async (userId, { getState, dispatch }) => {
    const state = getState();
    const existingUser = state.users.entities.find(u => u.id === userId);

    if (existingUser) {
      return existingUser;
    }

    const response = await fetch(`https://api.example.com/users/${userId}`);
    return response.json();
  }
);

// Error handling
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch('https://api.example.com/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });

      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(error.message);
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; // Custom error message
      });
  }
});

// Conditional execution
export const fetchUserData = createAsyncThunk(
  'users/fetchUserData',
  async (userId, { getState, requestId }) => {
    const { currentRequestId, loading } = getState().users;

    if (loading !== 'pending' || requestId !== currentRequestId) {
      return;
    }

    const response = await fetch(`/api/users/${userId}`);
    return response.json();
  },
  {
    condition: (userId, { getState }) => {
      const { loading } = getState().users;
      if (loading === 'pending') {
        return false; // Don't fetch if already loading
      }
    }
  }
);

// Real-world example - E-commerce
export const placeOrder = createAsyncThunk(
  'orders/placeOrder',
  async (orderData, { getState, dispatch, rejectWithValue }) => {
    try {
      dispatch({ type: 'orders/orderPlacing' });

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        throw new Error('Failed to place order');
      }

      const order = await response.json();

      // Clear cart after successful order
      dispatch({ type: 'cart/clearCart' });

      // Show notification
      dispatch({ type: 'notifications/add', payload: 'Order placed successfully!' });

      return order;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

---

### Q27. What is configureStore in Redux Toolkit?

**Ans:** configureStore wraps createStore to provide simplified configuration options and good defaults. It automatically sets up the Redux DevTools Extension, adds thunk middleware by default, and includes development-only checks for common mistakes like mutating state or using non-serializable values. It combines multiple reducers automatically.

**Ex:** Instead of manually setting up middleware, DevTools, and combining reducers, configureStore does it all with sensible defaults.

**Code Snippet:**

```javascript
import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./features/todos/todosSlice";
import usersReducer from "./features/users/usersSlice";

// Basic configuration
const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer,
  },
});

// Automatically includes:
// 1. Redux Thunk middleware
// 2. Redux DevTools Extension
// 3. Development checks for mutations and serializability

// Advanced configuration
const store = configureStore({
  reducer: {
    todos: todosReducer,
    users: usersReducer,
    auth: authReducer,
  },

  // Add custom middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware, apiMiddleware),

  // Disable DevTools in production
  devTools: process.env.NODE_ENV !== "production",

  // Preloaded state
  preloadedState: {
    todos: JSON.parse(localStorage.getItem("todos")) || [],
  },

  // Enhancers
  enhancers: (defaultEnhancers) =>
    defaultEnhancers.concat(monitorReducersEnhancer),
});

// Customize middleware options
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Disable serializable check for specific actions
      serializableCheck: {
        ignoredActions: ["your/action/type"],
        ignoredActionPaths: ["meta.arg", "payload.timestamp"],
        ignoredPaths: ["items.dates"],
      },

      // Customize immutability check
      immutableCheck: {
        ignoredPaths: ["ignoredPath"],
      },

      // Add thunk extra argument
      thunk: {
        extraArgument: { api, services },
      },
    }),
});

// Using thunk extra argument
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (arg, { extra }) => {
    const { api } = extra;
    return await api.get("/users");
  },
);

// Conditional middleware based on environment
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    const middlewares = getDefaultMiddleware();

    if (process.env.NODE_ENV === "development") {
      const logger = require("redux-logger").default;
      middlewares.push(logger);
    }

    return middlewares;
  },
});

// Multiple stores (not common)
const adminStore = configureStore({
  reducer: adminReducer,
});

const userStore = configureStore({
  reducer: userReducer,
});

// With persistence
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "settings"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);

// Dynamic reducer injection
const staticReducers = {
  users: usersReducer,
};

function createReducer(asyncReducers = {}) {
  return combineReducers({
    ...staticReducers,
    ...asyncReducers,
  });
}

const store = configureStore({
  reducer: createReducer(),
});

// Inject reducer dynamically
store.asyncReducers = {};

export function injectReducer(key, asyncReducer) {
  store.asyncReducers[key] = asyncReducer;
  store.replaceReducer(createReducer(store.asyncReducers));
}

// Usage
injectReducer("posts", postsReducer);
```

---

### Q28. What is createEntityAdapter?

**Ans:** createEntityAdapter generates a set of prebuilt reducers and selectors for performing CRUD operations on normalized state. It manages collections of items (entities) with unique IDs, providing standardized methods like addOne, addMany, updateOne, removeOne, etc. This eliminates repetitive code for managing normalized data.

**Ex:** Instead of manually writing reducers to add, update, or remove users from a normalized state structure, createEntityAdapter provides these operations out of the box.

**Code Snippet:**

```javascript
import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

// Create entity adapter
const usersAdapter = createEntityAdapter({
  // Optional: Select ID field (default is 'id')
  selectId: (user) => user.userId,

  // Optional: Sort entities
  sortComparer: (a, b) => a.name.localeCompare(b.name)
});

// Initial state
// {
//   ids: [],
//   entities: {}
// }
const initialState = usersAdapter.getInitialState({
  loading: false,
  error: null
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // Use adapter methods
    userAdded: usersAdapter.addOne,
    usersReceived: usersAdapter.setAll,
    userUpdated: usersAdapter.updateOne,
    userRemoved: usersAdapter.removeOne
  }
});

// Generated state structure:
// {
//   ids: [1, 2, 3],
//   entities: {
//     1: { id: 1, name: 'John' },
//     2: { id: 2, name: 'Jane' },
//     3: { id: 3, name: 'Bob' }
//   },
//   loading: false,
//   error: null
// }

// All adapter methods
const slice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // Add
    addOne: usersAdapter.addOne,
    addMany: usersAdapter.addMany,

    // Set
    setOne: usersAdapter.setOne,
    setMany: usersAdapter.setMany,
    setAll: usersAdapter.setAll,

    // Update
    updateOne: usersAdapter.updateOne,
    updateMany: usersAdapter.updateMany,

    // Upsert (update if exists, add if not)
    upsertOne: usersAdapter.upsertOne,
    upsertMany: usersAdapter.upsertMany,

    // Remove
    removeOne: usersAdapter.removeOne,
    removeMany: usersAdapter.removeMany,
    removeAll: usersAdapter.removeAll
  }
});

// Usage in components
dispatch(userAdded({ id: 1, name: 'John', email: 'john@example.com' }));

dispatch(usersReceived([
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' }
]));

dispatch(userUpdated({ id: 1, changes: { name: 'John Doe' } }));

dispatch(userRemoved(1));

// Selectors
const usersSelectors = usersAdapter.getSelectors((state) => state.users);

// Available selectors:
// - selectIds: (state) => state.ids
// - selectEntities: (state) => state.entities
// - selectAll: (state) => array of all entities
// - selectTotal: (state) => total count
// - selectById: (state, id) => entity or undefined

function UsersList() {
  const allUsers = useSelector(usersSelectors.selectAll);
  const userIds = useSelector(usersSelectors.selectIds);
  const userEntities = useSelector(usersSelectors.selectEntities);
  const totalUsers = useSelector(usersSelectors.selectTotal);

  return (

      Total Users: {totalUsers}
      {allUsers.map(user => (
        {user.name}
      ))}

  );
}

function UserProfile({ userId }) {
  const user = useSelector(state => usersSelectors.selectById(state, userId));

  if (!user) return User not found;

  return {user.name};
}

// With async thunks
const usersSlice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState({ loading: false }),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        usersAdapter.setAll(state, action.payload);
      })
      .addCase(addUser.fulfilled, usersAdapter.addOne)
      .addCase(updateUser.fulfilled, (state, action) => {
        usersAdapter.updateOne(state, {
          id: action.payload.id,
          changes: action.payload
        });
      })
      .addCase(deleteUser.fulfilled, usersAdapter.removeOne);
  }
});

// Complex example - Posts with comments
const postsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.date.localeCompare(a.date)
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: postsAdapter.getInitialState(),
  reducers: {
    addPost: postsAdapter.addOne,
    updatePost: postsAdapter.updateOne,
    deletePost: postsAdapter.removeOne,

    addComment: (state, action) => {
      const { postId, comment } = action.payload;
      const post = state.entities[postId];
      if (post) {
        post.comments.push(comment);
      }
    },

    likePost: (state, action) => {
      const post = state.entities[action.payload];
      if (post) {
        post.likes += 1;
      }
    }
  }
});

// Custom additional state
const usersAdapter = createEntityAdapter();

const initialState = usersAdapter.getInitialState({
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 0
});
```

---

## Best Practices

### Q29. What are Redux best practices?

**Ans:** Redux best practices include keeping state normalized, using Redux Toolkit for simpler code, splitting logic into slices, avoiding mutations, using selectors for derived data, keeping reducers pure, handling side effects with middleware, using TypeScript for type safety, organizing files by feature, and avoiding storing derived or computed data in state.

**Ex:** Instead of storing filtered todos in state, store all todos and use selectors to compute filtered lists on the fly.

**Code Snippet:**

```javascript
// ✅ GOOD PRACTICES

// 1. Use Redux Toolkit
import { createSlice } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    }
  }
});

// 2. Normalize state shape
const state = {
  users: {
    byId: { 1: { id: 1, name: 'John' } },
    allIds: [1]
  },
  posts: {
    byId: { 1: { id: 1, title: 'Hello', authorId: 1 } },
    allIds: [1]
  }
};

// 3. Use selectors for derived data
import { createSelector } from 'reselect';

const selectTodos = state => state.todos;
const selectFilter = state => state.filter;

const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => {
    switch (filter) {
      case 'COMPLETED':
        return todos.filter(t => t.completed);
      case 'ACTIVE':
        return todos.filter(t => !t.completed);
      default:
        return todos;
    }
  }
);

// 4. Keep reducers pure
// ✅ Pure - no side effects
function todosReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload];
    default:
      return state;
  }
}

// ❌ Impure - has side effects
function badReducer(state = [], action) {
  switch (action.type) {
    case 'ADD_TODO':
      localStorage.setItem('todos', JSON.stringify(state)); // Side effect!

```
