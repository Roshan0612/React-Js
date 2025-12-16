# useState Hook - Complete Guide

## Table of Contents
1. [What is useState?](#what-is-usestate)
2. [Syntax and Basic Usage](#syntax-and-basic-usage)
3. [When to Use useState](#when-to-use-usestate)
4. [When NOT to Use useState](#when-not-to-use-usestate)
5. [useState vs Class Component State](#usestate-vs-class-component-state)
6. [Best Practices](#best-practices)

---

## What is useState?

`useState` is a React Hook that allows you to add state to functional components. It was introduced in React 16.8 and revolutionized how developers write React components by enabling state management in functional components without converting them to class components.

---

## Syntax and Basic Usage

### Basic Syntax
```jsx
const [state, setState] = useState(initialValue);
```

### Parameters
- **initialValue**: The initial value of the state (can be any type: number, string, object, array, etc.)

### Returns
- **state**: The current state value
- **setState**: A function to update the state

### Simple Example
```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

### Multiple useState Hooks
```jsx
function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);

  return (
    <form>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input value={age} onChange={(e) => setAge(e.target.value)} />
    </form>
  );
}
```

---

## When to Use useState

### ✅ Use useState When:

1. **Simple Component State**
   - Managing a single input field value
   - Toggle buttons or visibility states
   - Small, localized state that doesn't need complex logic

```jsx
const [isVisible, setIsVisible] = useState(false);
const [inputValue, setInputValue] = useState('');
```

2. **Form Handling**
   - Managing form input values
   - Tracking form submission state
   - Handling form validation messages

```jsx
function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // validate and submit
  };

  return (
    // form JSX
  );
}
```

3. **UI State**
   - Toggle dropdowns, modals, accordions
   - Active tab tracking
   - Animation states

```jsx
const [activeTab, setActiveTab] = useState('home');
const [modalOpen, setModalOpen] = useState(false);
```

4. **Temporary Data**
   - Search terms
   - Filter options
   - Sorting preferences (if not persisted)

```jsx
const [searchTerm, setSearchTerm] = useState('');
const [sortBy, setSortBy] = useState('date');
```

5. **Async Data Loading States**
   - Loading indicator
   - Error messages
   - Data fetching status

```jsx
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
const [data, setData] = useState(null);
```

---

## When NOT to Use useState

### ❌ Avoid useState When:

1. **Complex State Logic**
   - Multiple related state updates
   - State that depends on previous state in complex ways
   - **Use:** `useReducer` hook instead

```jsx
// ❌ BAD - Multiple related state updates
const [count, setCount] = useState(0);
const [step, setStep] = useState(1);
const [history, setHistory] = useState([]);

// ✅ GOOD - Use useReducer
const [state, dispatch] = useReducer(reducer, initialState);
```

2. **Deep Nested Object State Updates**
   - Managing deeply nested objects or arrays
   - Frequent immutable updates required
   - **Use:** `useReducer` or state management library

```jsx
// ❌ BAD - Complex nested updates
const [user, setUser] = useState({
  profile: {
    address: {
      street: '',
      city: ''
    }
  }
});

// ✅ GOOD - Consider useReducer or separate useState for each level
```

3. **Global/App-Wide State**
   - Sharing state across many components
   - State needed by distant components
   - **Use:** Context API + useContext, Redux, Zustand, etc.

```jsx
// ❌ BAD - Prop drilling
function App() {
  const [user, setUser] = useState(null);
  return <Component1 user={user} setUser={setUser} />;
}

// ✅ GOOD - Use Context API
const UserContext = createContext();
function App() {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Component1 />
    </UserContext.Provider>
  );
}
```

4. **Persistent/Stored Data**
   - Data that should persist across page refreshes
   - User preferences or settings
   - **Use:** localStorage + useState together, or persistence library

```jsx
// ✅ GOOD - Persist to localStorage
const [theme, setTheme] = useState(() => {
  return localStorage.getItem('theme') || 'light';
});

useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);
```

5. **Derived State**
   - State calculated from props or other state
   - **Use:** Direct calculation or useMemo

```jsx
// ❌ BAD - Derived state
function Component({ firstName, lastName }) {
  const [fullName, setFullName] = useState('');
  
  useEffect(() => {
    setFullName(`${firstName} ${lastName}`);
  }, [firstName, lastName]);
  
  return <div>{fullName}</div>;
}

// ✅ GOOD - Calculate directly
function Component({ firstName, lastName }) {
  const fullName = `${firstName} ${lastName}`;
  return <div>{fullName}</div>;
}
```

6. **Expensive Computations**
   - Values requiring expensive recalculations
   - **Use:** `useMemo` hook

```jsx
// ✅ GOOD - Use useMemo
const expensiveValue = useMemo(() => {
  return complexCalculation(data);
}, [data]);
```

---

## useState vs Class Component State

### Syntax Comparison

#### Class Component State
```jsx
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      name: 'John'
    };
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <p>Name: {this.state.name}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}
```

#### Functional Component with useState
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');

  return (
    <div>
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

### Key Differences

| Feature | Class Component | useState Hook |
|---------|-----------------|---------------|
| **Code Readability** | More verbose | Concise and clear |
| **Learning Curve** | Steeper | Easier for beginners |
| **Performance** | Default behavior | Need to optimize with useMemo/useCallback |
| **Code Reuse** | HOC/Render Props | Custom Hooks |
| **State Structure** | Single state object | Multiple individual states or one object |
| **Boilerplate** | Constructor, binding | No boilerplate |
| **Bundle Size** | Slightly larger | Smaller |
| **this keyword** | Required | Not needed |
| **Lifecycle** | componentDidMount, etc. | useEffect |
| **Memory Usage** | Can hold more overhead | Lightweight |

### State Update Comparison

#### Class Component
```jsx
class Counter extends React.Component {
  handleIncrement = () => {
    // setState merges the new state with existing state
    this.setState({ count: this.state.count + 1 });
  }

  handleReset = () => {
    // Both count and name will be preserved
    this.setState({ count: 0 });
  }
}
```

#### Functional Component with useState
```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    // useState replaces state completely (but individual hook state is separate)
    setCount(count + 1);
  };

  const handleReset = () => {
    setCount(0);
  };
}
```

### State Updates with Callback

#### Class Component
```jsx
this.setState({ count: this.state.count + 1 }, () => {
  console.log('State updated!');
});
```

#### Functional Component
```jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Count updated!');
  }, [count]);

  const handleIncrement = () => {
    setCount(count + 1);
  };
}
```

### Performance Optimization

#### Class Component
```jsx
class Parent extends React.Component {
  render() {
    return <Child callback={this.handleCallback} />;
    // Creates new function reference on every render
  }
}
```

#### Functional Component with useState
```jsx
function Parent() {
  const handleCallback = useCallback(() => {
    // optimization logic
  }, [dependencies]);

  return <Child callback={handleCallback} />;
}
```

---

## Best Practices

### 1. Keep State as Simple as Possible
```jsx
// ✅ GOOD
const [name, setName] = useState('');
const [age, setAge] = useState(0);

// ❌ AVOID
const [user, setUser] = useState({ name: '', age: 0, address: {}, etc: {} });
```

### 2. Update State Immutably for Objects/Arrays
```jsx
// ❌ BAD - Direct mutation
const [items, setItems] = useState([]);
items.push(newItem);

// ✅ GOOD - Immutable update
const [items, setItems] = useState([]);
setItems([...items, newItem]);
```

### 3. Use Functional Updates for Dependent Updates
```jsx
// ❌ BAD - May use stale state
setCount(count + 1);
setCount(count + 1);

// ✅ GOOD - Uses latest state
setCount(prev => prev + 1);
setCount(prev => prev + 1);
```

### 4. Initialize State with Lazy Initialization for Expensive Operations
```jsx
// ✅ GOOD - Function runs only on mount
const [state, setState] = useState(() => {
  return expensiveCalculation();
});
```

### 5. Group Related State Together
```jsx
// ✅ GOOD - Related form data together
const [formData, setFormData] = useState({
  email: '',
  password: '',
  rememberMe: false
});
```

---

## Summary

**Use useState for:**
- Simple, localized component state
- Form handling
- UI toggles and visibility
- Temporary data

**Use alternatives for:**
- Complex state logic (useReducer)
- Global state (Context API, Redux)
- Derived values (direct calculation)
- Expensive computations (useMemo)

**Key Advantages over Class Components:**
- Simpler syntax
- Easier to understand
- Better code organization
- Smaller bundle size
- No `this` binding issues

---

## Resources
- [React Official Documentation - useState](https://react.dev/reference/react/useState)
- [React Hooks API Reference](https://react.dev/reference/react)
- [Rules of Hooks](https://react.dev/warnings/invalid-hook-call-warning)
