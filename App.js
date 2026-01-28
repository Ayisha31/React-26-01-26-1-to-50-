
import React, { useState, useEffect } from 'react';
import './App.css';

// 1. Todo App
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  
  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, done: false }]);
      setInput('');
    }
  };
  
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };
  
  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };
  
  const saveEdit = () => {
    setTodos(todos.map(todo => 
      todo.id === editId ? { ...todo, text: editText } : todo
    ));
    setEditId(null);
  };
  
  return (
    <div className="app-box">
      <h3>1. Todo App</h3>
      <div className="input-group">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Add todo" />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} />
            {editId === todo.id ? (
              <>
                <input value={editText} onChange={e => setEditText(e.target.value)} />
                <button onClick={saveEdit}>Save</button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button onClick={() => startEdit(todo)}>Edit</button>
              </>
            )}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 2. Login/Logout
function LoginLogout() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const handleLogin = () => {
    if (username && password) setLoggedIn(true);
  };
  
  const handleLogout = () => {
    setLoggedIn(false);
    setUsername('');
    setPassword('');
  };
  
  return (
    <div className="app-box">
      <h3>2. Login/Logout</h3>
      {loggedIn ? (
        <div>
          <p>Welcome {username}!</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  );
}

// 3. Searchable Product List
function SearchableList() {
  const [search, setSearch] = useState('');
  const products = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes'];
  const filtered = products.filter(p => p.toLowerCase().includes(search.toLowerCase()));
  
  return (
    <div className="app-box">
      <h3>3. Searchable Product List</h3>
      <input placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)} />
      <ul>
        {filtered.map(p => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}

// 4. Counter with Undo/Redo
function CounterUndoRedo() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);
  const [index, setIndex] = useState(0);
  
  const update = (newCount) => {
    const newHistory = history.slice(0, index + 1);
    newHistory.push(newCount);
    setHistory(newHistory);
    setCount(newCount);
    setIndex(newHistory.length - 1);
  };
  
  return (
    <div className="app-box">
      <h3>4. Counter with Undo/Redo</h3>
      <p>Count: {count}</p>
      <button onClick={() => update(count + 1)}>+</button>
      <button onClick={() => update(count - 1)}>-</button>
      <button onClick={() => {
        if (index > 0) {
          setIndex(index - 1);
          setCount(history[index - 1]);
        }
      }}>Undo</button>
      <button onClick={() => {
        if (index < history.length - 1) {
          setIndex(index + 1);
          setCount(history[index + 1]);
        }
      }}>Redo</button>
    </div>
  );
}

// 5. Theme Switcher
function ThemeSwitcher() {
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark');
  
  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  
  return (
    <div className="app-box" style={{
      background: dark ? '#333' : '#fff',
      color: dark ? '#fff' : '#000'
    }}>
      <h3>5. Theme Switcher</h3>
      <button onClick={() => setDark(!dark)}>
        Switch to {dark ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}

// 6. Reusable Modal
function Modal({ show, onClose, children }) {
  if (!show) return null;
  
  return (
    <div className="modal-overlay">
      <div className="modal">
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function ModalDemo() {
  const [show, setShow] = useState(false);
  
  return (
    <div className="app-box">
      <h3>6. Reusable Modal</h3>
      <button onClick={() => setShow(true)}>Open Modal</button>
      <Modal show={show} onClose={() => setShow(false)}>
        <h3>Modal Title</h3>
        <p>This is a reusable modal component!</p>
      </Modal>
    </div>
  );
}

// 7. Pagination
function Pagination() {
  const items = Array.from({length: 12}, (_, i) => `Item ${i + 1}`);
  const [page, setPage] = useState(1);
  const perPage = 3;
  const start = (page - 1) * perPage;
  const totalPages = Math.ceil(items.length / perPage);
  
  return (
    <div className="app-box">
      <h3>7. Pagination</h3>
      <ul>
        {items.slice(start, start + perPage).map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span> Page {page} of {totalPages} </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

// 8. Form with Validation
function FormValidation() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  
  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = 'Email is required';
    if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      alert('Form submitted successfully!');
    } else {
      setErrors(validationErrors);
    }
  };
  
  return (
    <div className="app-box">
      <h3>8. Form with Validation</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div>
          <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

// 9. Tab Navigation
function TabNavigation() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Tab 1', 'Tab 2', 'Tab 3'];
  
  return (
    <div className="app-box">
      <h3>9. Tab Navigation</h3>
      <div className="tabs">
        {tabs.map((tab, i) => (
          <button 
            key={i} 
            onClick={() => setActiveTab(i)}
            className={i === activeTab ? 'active' : ''}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-content">
        <p>Content for {tabs[activeTab]}</p>
      </div>
    </div>
  );
}

// 10. Star Rating
function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  
  return (
    <div className="app-box">
      <h3>10. Star Rating</h3>
      <div>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            className="star"
            style={{color: star <= (hover || rating) ? 'gold' : 'gray'}}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </span>
        ))}
      </div>
      <p>Rating: {rating} / 5</p>
    </div>
  );
}

// 11. Shopping Cart
function ShoppingCart() {
  const [cart, setCart] = useState([]);
  const products = [
    { id: 1, name: 'Product 1', price: 10 },
    { id: 2, name: 'Product 2', price: 20 },
    { id: 3, name: 'Product 3', price: 30 }
  ];
  
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <div className="app-box">
      <h3>11. Shopping Cart</h3>
      <div className="cart-info">
        <p>🛒 Items in cart: {cart.length} | Total: ${total}</p>
      </div>
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product-item">
            <span>{product.name} - ${product.price}</span>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <div className="cart-items">
        <h4>Cart Items:</h4>
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            {item.name} - ${item.price}
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 12. Password Strength
function PasswordStrength() {
  const [password, setPassword] = useState('');
  
  const getStrength = (pass) => {
    if (pass.length === 0) return {text: 'None', color: 'gray'};
    if (pass.length < 4) return {text: 'Weak', color: 'red'};
    if (pass.length < 8) return {text: 'Medium', color: 'orange'};
    return {text: 'Strong', color: 'green'};
  };
  
  const strength = getStrength(password);
  
  return (
    <div className="app-box">
      <h3>12. Password Strength</h3>
      <input 
        type="password" 
        placeholder="Enter password" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
      />
      <div style={{marginTop: '10px'}}>
        <span style={{color: strength.color, fontWeight: 'bold'}}>
          Strength: {strength.text}
        </span>
      </div>
    </div>
  );
}

// 13. Timer App
function TimerApp() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);
  
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const secsRemaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${secsRemaining.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="app-box">
      <h3>13. Timer App</h3>
      <div className="timer-display">{formatTime(seconds)}</div>
      <div className="timer-controls">
        <button onClick={() => setIsActive(!isActive)}>
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button onClick={() => { setSeconds(0); setIsActive(false); }}>Reset</button>
      </div>
    </div>
  );
}

// 14. Accordion FAQ
function AccordionFAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { question: 'What is React?', answer: 'A JavaScript library for building user interfaces' },
    { question: 'What is JSX?', answer: 'Syntax extension for JavaScript' },
    { question: 'What are hooks?', answer: 'Functions that let you use React features' }
  ];
  
  return (
    <div className="app-box">
      <h3>14. Accordion FAQ</h3>
      {faqs.map((faq, index) => (
        <div key={index} className="accordion-item">
          <div
            className="accordion-header"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            {faq.question}
            <span>{openIndex === index ? '▲' : '▼'}</span>
          </div>
          {openIndex === index && (
            <div className="accordion-content">{faq.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
}

// 15. Dynamic Dropdown
function DynamicDropdown() {
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  
  const citiesByCountry = {
    USA: ['New York', 'Los Angeles', 'Chicago'],
    India: ['Mumbai', 'Delhi', 'Bangalore'],
    Japan: ['Tokyo', 'Osaka', 'Kyoto']
  };
  
  return (
    <div className="app-box">
      <h3>15. Dynamic Dropdown</h3>
      <div>
        <select value={country} onChange={e => { setCountry(e.target.value); setCity(''); }}>
          <option value="">Select Country</option>
          <option value="USA">USA</option>
          <option value="India">India</option>
          <option value="Japan">Japan</option>
        </select>
      </div>
      <div>
        <select value={city} onChange={e => setCity(e.target.value)} disabled={!country}>
          <option value="">Select City</option>
          {citiesByCountry[country]?.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>
      {country && city && (
        <p>Selected: {city}, {country}</p>
      )}
    </div>
  );
}

// 16. Reusable Input Component
function InputField({ label, type = 'text', error, ...props }) {
  return (
    <div className="input-field">
      <label>{label}</label>
      <input type={type} {...props} />
      {error && <span className="error">{error}</span>}
    </div>
  );
}

function ReusableInputDemo() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  
  const handleSubmit = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = 'Name is required';
    if (!form.email.includes('@')) newErrors.email = 'Invalid email';
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      alert('Form submitted!');
    }
  };
  
  return (
    <div className="app-box">
      <h3>16. Reusable Input Component</h3>
      <InputField
        label="Name:"
        value={form.name}
        onChange={e => setForm({...form, name: e.target.value})}
        error={errors.name}
      />
      <InputField
        label="Email:"
        type="email"
        value={form.email}
        onChange={e => setForm({...form, email: e.target.value})}
        error={errors.email}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

// 17. Notification System
function NotificationSystem() {
  const [notifications, setNotifications] = useState([]);
  
  const addNotification = (message) => {
    const id = Date.now();
    setNotifications([...notifications, { id, message }]);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };
  
  return (
    <div className="app-box">
      <h3>17. Notification System</h3>
      <button onClick={() => addNotification('New notification!')}>
        Show Notification
      </button>
      <button onClick={() => addNotification('Another message!')}>
        Show Another
      </button>
      <div className="notification-container">
        {notifications.map(notification => (
          <div key={notification.id} className="notification">
            {notification.message}
          </div>
        ))}
      </div>
    </div>
  );
}

// 18. Controlled Form
function ControlledForm() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: ''
  });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(form, null, 2));
  };
  
  return (
    <div className="app-box">
      <h3>18. Controlled Form</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="First Name" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
        <input placeholder="Last Name" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Age" type="number" value={form.age} onChange={e => setForm({...form, age: e.target.value})} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

// 19. Search Bar with Highlight
function SearchHighlight() {
  const [search, setSearch] = useState('');
  const text = "React is a JavaScript library for building user interfaces";
  
  const highlightText = (text, search) => {
    if (!search) return text;
    
    const regex = new RegExp(`(${search})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, i) => 
      regex.test(part) ? <mark key={i}>{part}</mark> : part
    );
  };
  
  return (
    <div className="app-box">
      <h3>19. Search Bar with Highlight</h3>
      <input placeholder="Search in text" value={search} onChange={e => setSearch(e.target.value)} />
      <p>{highlightText(text, search)}</p>
    </div>
  );
}

// 20. Sidebar Toggle
function SidebarToggle() {
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <div className="app-box">
      <h3>20. Sidebar Toggle</h3>
      <div className="sidebar-layout">
        {!collapsed && (
          <div className="sidebar">
            <h4>Sidebar</h4>
            <ul>
              <li>Menu 1</li>
              <li>Menu 2</li>
              <li>Menu 3</li>
            </ul>
          </div>
        )}
        <div className="main-content">
          <button onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? 'Show' : 'Hide'} Sidebar
          </button>
          <h4>Main Content</h4>
          <p>This is the main content area.</p>
        </div>
      </div>
    </div>
  );
}

// 21. Dashboard with Cards
function Dashboard() {
  const cards = [
    { title: 'Users', value: '1,234', icon: '👥' },
    { title: 'Sales', value: '$5,678', icon: '💰' },
    { title: 'Orders', value: '89', icon: '📦' },
    { title: 'Growth', value: '12%', icon: '📈' }
  ];
  
  return (
    <div className="app-box">
      <h3>21. Dashboard with Cards</h3>
      <div className="dashboard-cards">
        {cards.map(card => (
          <div key={card.title} className="dashboard-card">
            <div className="card-icon">{card.icon}</div>
            <h3>{card.value}</h3>
            <p>{card.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 22. Character Counter
function CharacterCounter() {
  const [text, setText] = useState('');
  const maxLength = 100;
  
  return (
    <div className="app-box">
      <h3>22. Character Counter</h3>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something..."
        rows="4"
      />
      <p className={`char-count ${text.length > maxLength ? 'error' : ''}`}>
        {text.length} / {maxLength} characters
        {text.length > maxLength && <span> - Over limit!</span>}
      </p>
    </div>
  );
}

// 23. File Upload
function FileUpload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };
  
  return (
    <div className="app-box">
      <h3>23. File Upload with Preview</h3>
      <input type="file" onChange={handleFileChange} />
      {file && <p>Selected: {file.name}</p>}
      {preview && (
        <div className="file-preview">
          <img src={preview} alt="Preview" />
        </div>
      )}
    </div>
  );
}

// 24. Checkbox List with Select All
function CheckboxList() {
  const [items, setItems] = useState([
    { id: 1, text: 'Item 1', checked: false },
    { id: 2, text: 'Item 2', checked: false },
    { id: 3, text: 'Item 3', checked: false },
    { id: 4, text: 'Item 4', checked: false }
  ]);
  
  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };
  
  const selectAll = () => {
    const allChecked = items.every(item => item.checked);
    setItems(items.map(item => ({ ...item, checked: !allChecked })));
  };
  
  return (
    <div className="app-box">
      <h3>24. Checkbox List with Select All</h3>
      <div className="select-all">
        <label>
          <input 
            type="checkbox" 
            checked={items.every(item => item.checked)} 
            onChange={selectAll} 
          />
          Select All
        </label>
      </div>
      {items.map(item => (
        <div key={item.id} className="checkbox-item">
          <label>
            <input 
              type="checkbox" 
              checked={item.checked} 
              onChange={() => toggleItem(item.id)} 
            />
            {item.text}
          </label>
        </div>
      ))}
      <p>Selected: {items.filter(item => item.checked).length} items</p>
    </div>
  );
}

// 25. Stepper Component
function Stepper() {
  const [step, setStep] = useState(1);
  const steps = ['Step 1', 'Step 2', 'Step 3', 'Step 4'];
  
  return (
    <div className="app-box">
      <h3>25. Stepper Component</h3>
      <div className="stepper">
        {steps.map((s, index) => (
          <div key={s} className="step">
            <div className={`step-circle ${step > index ? 'completed' : ''} ${step === index + 1 ? 'active' : ''}`}>
              {index + 1}
            </div>
            <div className="step-label">{s}</div>
          </div>
        ))}
      </div>
      <div className="step-content">
        <p>Content for {steps[step - 1]}</p>
      </div>
      <div className="step-controls">
        <button disabled={step === 1} onClick={() => setStep(step - 1)}>
          Previous
        </button>
        <button disabled={step === steps.length} onClick={() => setStep(step + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

// 26. Currency Converter
function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  
  const rates = {
    USD: { EUR: 0.85, INR: 75, JPY: 110 },
    EUR: { USD: 1.18, INR: 88, JPY: 129 },
    INR: { USD: 0.013, EUR: 0.011, JPY: 1.47 },
    JPY: { USD: 0.0091, EUR: 0.0078, INR: 0.68 }
  };
  
  const convertedAmount = amount * (rates[fromCurrency]?.[toCurrency] || 1);
  
  return (
    <div className="app-box">
      <h3>26. Currency Converter</h3>
      <div className="currency-converter">
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} />
        <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="INR">INR</option>
          <option value="JPY">JPY</option>
        </select>
        <span>→</span>
        <select value={toCurrency} onChange={e => setToCurrency(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="INR">INR</option>
          <option value="JPY">JPY</option>
        </select>
      </div>
      <div className="conversion-result">
        {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
      </div>
    </div>
  );
}

// 27. Toggle Switch
function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);
  
  return (
    <div className="app-box">
      <h3>27. Toggle Switch</h3>
      <div 
        className={`toggle-switch ${isOn ? 'on' : 'off'}`}
        onClick={() => setIsOn(!isOn)}
      >
        <div className="toggle-slider"></div>
      </div>
      <p>Status: {isOn ? 'ON' : 'OFF'}</p>
    </div>
  );
}

// 28. List Sorting
function ListSorting() {
  const [items, setItems] = useState(['Banana', 'Apple', 'Orange', 'Mango']);
  const [sortOrder, setSortOrder] = useState('asc');
  
  const sortedItems = [...items].sort();
  if (sortOrder === 'desc') sortedItems.reverse();
  
  return (
    <div className="app-box">
      <h3>28. List Sorting</h3>
      <div className="sort-controls">
        <button onClick={() => setSortOrder('asc')}>A-Z</button>
        <button onClick={() => setSortOrder('desc')}>Z-A</button>
      </div>
      <ul>
        {sortedItems.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// 29. Quiz App
function QuizApp() {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  
  const questions = [
    {
      question: 'What is 2 + 2?',
      answers: ['3', '4', '5', '6'],
      correct: 1
    },
    {
      question: 'What is the capital of France?',
      answers: ['London', 'Berlin', 'Paris', 'Madrid'],
      correct: 2
    },
    {
      question: 'Which language is React based on?',
      answers: ['Java', 'Python', 'JavaScript', 'C++'],
      correct: 2
    }
  ];
  
  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };
  
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };
  
  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };
  
  return (
    <div className="app-box">
      <h3>29. Quiz App</h3>
      {showResult ? (
        <div className="quiz-result">
          <h4>Quiz Completed!</h4>
          <p>Your score: {score} / {questions.length}</p>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz">
          <h4>Question {currentQuestion + 1}</h4>
          <p>{questions[currentQuestion].question}</p>
          <div className="quiz-options">
            {questions[currentQuestion].answers.map((answer, index) => (
              <button
                key={index}
                className={`quiz-option ${selectedAnswer === index ? 'selected' : ''}`}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                {answer}
              </button>
            ))}
          </div>
          {selectedAnswer !== null && (
            <div className="quiz-feedback">
              <p>
                {selectedAnswer === questions[currentQuestion].correct 
                  ? 'Correct! ✅' 
                  : 'Wrong! ❌'}
              </p>
              <button onClick={nextQuestion}>
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// 30. Reusable Button Component
function Button({ children, variant = 'primary', onClick, disabled = false }) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger',
    success: 'btn-success'
  };
  
  return (
    <button 
      className={`btn ${variants[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function ButtonDemo() {
  return (
    <div className="app-box">
      <h3>30. Reusable Button Component</h3>
      <div className="button-demo">
        <Button variant="primary" onClick={() => alert('Primary clicked!')}>
          Primary Button
        </Button>
        <Button variant="secondary" onClick={() => alert('Secondary clicked!')}>
          Secondary Button
        </Button>
        <Button variant="danger" onClick={() => alert('Danger clicked!')}>
          Danger Button
        </Button>
        <Button variant="success" onClick={() => alert('Success clicked!')}>
          Success Button
        </Button>
        <Button disabled>Disabled Button</Button>
      </div>
    </div>
  );
}

// 31. Search + Filter
function SearchFilter() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  
  const items = [
    { id: 1, name: 'Apple', category: 'fruit', price: 1 },
    { id: 2, name: 'Banana', category: 'fruit', price: 0.5 },
    { id: 3, name: 'Carrot', category: 'vegetable', price: 0.8 },
    { id: 4, name: 'Broccoli', category: 'vegetable', price: 1.2 },
    { id: 5, name: 'Chicken', category: 'meat', price: 5 }
  ];
  
  const filtered = items.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'all' || item.category === category)
  );
  
  return (
    <div className="app-box">
      <h3>31. Search + Filter</h3>
      <div className="search-filter-controls">
        <input 
          placeholder="Search products..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="fruit">Fruits</option>
          <option value="vegetable">Vegetables</option>
          <option value="meat">Meat</option>
        </select>
      </div>
      <div className="search-results">
        {filtered.map(item => (
          <div key={item.id} className="product-card">
            <h4>{item.name}</h4>
            <p>Category: {item.category}</p>
            <p>Price: ${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 32. Data Table
function DataTable() {
  const [columns, setColumns] = useState({
    name: true,
    age: true,
    email: true,
    city: true
  });
  
  const data = [
    { id: 1, name: 'John Doe', age: 28, email: 'john@example.com', city: 'New York' },
    { id: 2, name: 'Jane Smith', age: 32, email: 'jane@example.com', city: 'London' },
    { id: 3, name: 'Bob Johnson', age: 45, email: 'bob@example.com', city: 'Tokyo' }
  ];
  
  const toggleColumn = (col) => {
    setColumns({...columns, [col]: !columns[col]});
  };
  
  return (
    <div className="app-box">
      <h3>32. Data Table</h3>
      <div className="column-toggle">
        <h4>Show/Hide Columns:</h4>
        {Object.keys(columns).map(col => (
          <label key={col}>
            <input 
              type="checkbox" 
              checked={columns[col]} 
              onChange={() => toggleColumn(col)} 
            />
            {col}
          </label>
        ))}
      </div>
      <table className="data-table">
        <thead>
          <tr>
            {columns.name && <th>Name</th>}
            {columns.age && <th>Age</th>}
            {columns.email && <th>Email</th>}
            {columns.city && <th>City</th>}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.id}>
              {columns.name && <td>{row.name}</td>}
              {columns.age && <td>{row.age}</td>}
              {columns.email && <td>{row.email}</td>}
              {columns.city && <td>{row.city}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 33. Countdown Timer
function CountdownTimer() {
  const [time, setTime] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  
  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime(t => t - 1);
      }, 1000);
    } else if (time === 0) {
      setIsRunning(false);
      alert('Time\'s up!');
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="app-box">
      <h3>33. Countdown Timer</h3>
      <div className="countdown-display">{formatTime(time)}</div>
      <div className="countdown-controls">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={() => { setTime(60); setIsRunning(false); }}>Reset</button>
      </div>
      <div className="time-setter">
        <input 
          type="number" 
          min="1" 
          max="3600" 
          value={time}
          onChange={e => setTime(parseInt(e.target.value) || 0)}
          disabled={isRunning}
        />
        <span> seconds</span>
      </div>
    </div>
  );
}

// 34. Form Reset & Clear
function FormReset() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [submittedData, setSubmittedData] = useState(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData({...form});
  };
  
  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setSubmittedData(null);
  };
  
  return (
    <div className="app-box">
      <h3>34. Form Reset & Clear</h3>
      <form onSubmit={handleSubmit}>
        <input 
          placeholder="Name" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
        />
        <input 
          placeholder="Email" 
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
        />
        <textarea 
          placeholder="Message" 
          value={form.message} 
          onChange={e => setForm({...form, message: e.target.value})} 
          rows="4"
        />
        <div className="form-buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleReset}>Reset Form</button>
        </div>
      </form>
      {submittedData && (
        <div className="submitted-data">
          <h4>Submitted Data:</h4>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Message: {submittedData.message}</p>
        </div>
      )}
    </div>
  );
}

// 35. Like/Dislike
function LikeDislike() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [userVote, setUserVote] = useState(null); // 'like', 'dislike', or null
  
  const handleLike = () => {
    if (userVote === 'like') {
      setLikes(likes - 1);
      setUserVote(null);
    } else {
      if (userVote === 'dislike') setDislikes(dislikes - 1);
      setLikes(likes + 1);
      setUserVote('like');
    }
  };
  
  const handleDislike = () => {
    if (userVote === 'dislike') {
      setDislikes(dislikes - 1);
      setUserVote(null);
    } else {
      if (userVote === 'like') setLikes(likes - 1);
      setDislikes(dislikes + 1);
      setUserVote('dislike');
    }
  };
  
  return (
    <div className="app-box">
      <h3>35. Like/Dislike</h3>
      <div className="vote-container">
        <button 
          className={`vote-btn ${userVote === 'like' ? 'active' : ''}`}
          onClick={handleLike}
        >
          👍 {likes}
        </button>
        <button 
          className={`vote-btn ${userVote === 'dislike' ? 'active' : ''}`}
          onClick={handleDislike}
        >
          👎 {dislikes}
        </button>
      </div>
      <p>Total votes: {likes + dislikes}</p>
    </div>
  );
}

// 36. Loading Spinner
function LoadingSpinner() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  
  const fetchData = () => {
    setLoading(true);
    setData(null);
    
    // Simulate API call
    setTimeout(() => {
      setData({
        message: 'Data loaded successfully!',
        timestamp: new Date().toLocaleTimeString()
      });
      setLoading(false);
    }, 2000);
  };
  
  return (
    <div className="app-box">
      <h3>36. Loading Spinner</h3>
      <button onClick={fetchData} disabled={loading}>
        {loading ? 'Loading...' : 'Load Data'}
      </button>
      
      {loading && (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading data...</p>
        </div>
      )}
      
      {data && !loading && (
        <div className="loaded-data">
          <h4>✅ Data Loaded!</h4>
          <p>{data.message}</p>
          <p>Time: {data.timestamp}</p>
        </div>
      )}
    </div>
  );
}

// 37. Tooltip Component
function Tooltip({ text, children }) {
  const [show, setShow] = useState(false);
  
  return (
    <div className="tooltip-container">
      <div 
        className="tooltip-trigger"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        {children}
      </div>
      {show && (
        <div className="tooltip">
          {text}
        </div>
      )}
    </div>
  );
}

function TooltipDemo() {
  return (
    <div className="app-box">
      <h3>37. Tooltip Component</h3>
      <div className="tooltip-demo">
        <Tooltip text="This is a helpful tooltip">
          <button>Hover me for tooltip</button>
        </Tooltip>
        
        <Tooltip text="Tooltip on text">
          <span style={{textDecoration: 'underline', cursor: 'pointer'}}>
            Hover over this text
          </span>
        </Tooltip>
        
        <Tooltip text="More information">
          <div className="info-box">
            ℹ️ Information
          </div>
        </Tooltip>
      </div>
    </div>
  );
}

// 38. Breadcrumb Navigation
function Breadcrumb() {
  const [path, setPath] = useState(['Home', 'Products', 'Electronics', 'Phones']);
  
  const navigateTo = (index) => {
    setPath(path.slice(0, index + 1));
  };
  
  return (
    <div className="app-box">
      <h3>38. Breadcrumb Navigation</h3>
      <div className="breadcrumb">
        {path.map((item, index) => (
          <span key={item} className="breadcrumb-item">
            {index > 0 && <span className="separator">›</span>}
            <button 
              onClick={() => navigateTo(index)}
              className={index === path.length - 1 ? 'active' : ''}
            >
              {item}
            </button>
          </span>
        ))}
      </div>
      <div className="breadcrumb-content">
        <h4>Current Page: {path[path.length - 1]}</h4>
        <p>You are here: {path.join(' > ')}</p>
      </div>
    </div>
  );
}

// 39. Image Slider/Carousel
function ImageSlider() {
  const images = [
    'https://picsum.photos/300/200?1',
    'https://picsum.photos/300/200?2', 
    'https://picsum.photos/300/200?3',
    'https://picsum.photos/300/200?4'
  ];
  
  const [current, setCurrent] = useState(0);
  
  const next = () => {
    setCurrent((current + 1) % images.length);
  };
  
  const prev = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };
  
  return (
    <div className="app-box">
      <h3>39. Image Slider/Carousel</h3>
      <div className="image-slider">
        <button className="slider-btn prev" onClick={prev}>‹</button>
        
        <div className="slide-container">
          <img src={images[current]} alt={`Slide ${current + 1}`} />
        </div>
        
        <button className="slider-btn next" onClick={next}>›</button>
      </div>
      <div className="slider-info">
        <p>Image {current + 1} of {images.length}</p>
      </div>
      <div className="slider-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          >
            •
          </button>
        ))}
      </div>
    </div>
  );
}

// 40. Responsive Navbar
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  
  const links = ['Home', 'About', 'Services', 'Portfolio', 'Contact'];
  
  return (
    <div className="app-box">
      <h3>40. Responsive Navbar</h3>
      <nav className="navbar">
        <div className="nav-brand">MyApp</div>
        
        <button 
          className="nav-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(link => (
            <a
              key={link}
              href="#"
              className={activeLink === link ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault();
                setActiveLink(link);
                setMenuOpen(false);
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </nav>
      <div className="navbar-content">
        <p>Current page: {activeLink}</p>
        <p>Navbar is {menuOpen ? 'expanded' : 'collapsed'}</p>
      </div>
    </div>
  );
}

// 41. Notes App with localStorage
function NotesApp() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [newNote, setNewNote] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);
  
  const addNote = () => {
    if (newNote.trim()) {
      setNotes([...notes, { id: Date.now(), text: newNote }]);
      setNewNote('');
    }
  };
  
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };
  
  const startEdit = (note) => {
    setEditId(note.id);
    setEditText(note.text);
  };
  
  const saveEdit = () => {
    setNotes(notes.map(note => 
      note.id === editId ? { ...note, text: editText } : note
    ));
    setEditId(null);
  };
  
  return (
    <div className="app-box">
      <h3>41. Notes App (localStorage)</h3>
      <div className="note-input">
        <textarea
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          placeholder="Add a new note..."
          rows="3"
        />
        <button onClick={addNote}>Add Note</button>
      </div>
      
      <div className="notes-list">
        {notes.map(note => (
          <div key={note.id} className="note-item">
            {editId === note.id ? (
              <div className="note-edit">
                <textarea
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  rows="2"
                />
                <button onClick={saveEdit}>Save</button>
              </div>
            ) : (
              <>
                <div className="note-text">{note.text}</div>
                <div className="note-actions">
                  <button onClick={() => startEdit(note)}>Edit</button>
                  <button onClick={() => deleteNote(note.id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      
      {notes.length === 0 && (
        <p className="empty-notes">No notes yet. Add one above!</p>
      )}
    </div>
  );
}

// 42. Simple Auth UI
function AuthUI() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  
  const users = [
    { username: 'admin', password: 'admin123' },
    { username: 'user', password: 'user123' }
  ];
  
  const handleLogin = () => {
    const foundUser = users.find(
      u => u.username === form.username && u.password === form.password
    );
    
    if (foundUser) {
      setUser({ username: form.username });
      setForm({ username: '', password: '' });
    } else {
      alert('Invalid credentials!');
    }
  };
  
  const handleLogout = () => {
    setUser(null);
  };
  
  return (
    <div className="app-box">
      <h3>42. Simple Auth UI</h3>
      
      {user ? (
        <div className="auth-welcome">
          <h4>Welcome, {user.username}!</h4>
          <p>You are now logged in.</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div className="auth-form">
          <input
            placeholder="Username"
            value={form.username}
            onChange={e => setForm({...form, username: e.target.value})}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
          />
          <button onClick={handleLogin}>Login</button>
          <p className="auth-hint">
            Try: admin/admin123 or user/user123
          </p>
        </div>
      )}
    </div>
  );
}

// 43. Password Toggle
function PasswordToggle() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  
  return (
    <div className="app-box">
      <h3>43. Password Toggle</h3>
      <div className="password-input">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button 
          className="toggle-btn"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? '🙈 Hide' : '👁️ Show'}
        </button>
      </div>
      <div className="password-strength">
        <p>Password strength:</p>
        <div className="strength-bar">
          <div 
            className="strength-fill"
            style={{
              width: `${Math.min(password.length * 10, 100)}%`,
              background: password.length < 4 ? 'red' : 
                         password.length < 8 ? 'orange' : 'green'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

// 44. Product Card Layout
function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h4>{product.name}</h4>
        <p className="product-price">${product.price}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-actions">
          <button>Add to Cart</button>
          <button 
            className={`like-btn ${liked ? 'liked' : ''}`}
            onClick={() => setLiked(!liked)}
          >
            {liked ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCardDemo() {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      description: 'Noise cancelling wireless headphones',
      image: 'https://picsum.photos/200/150?headphones'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      description: 'Fitness tracking smart watch',
      image: 'https://picsum.photos/200/150?watch'
    },
    {
      id: 3,
      name: 'Laptop',
      price: 999.99,
      description: 'High performance laptop',
      image: 'https://picsum.photos/200/150?laptop'
    }
  ];
  
  return (
    <div className="app-box">
      <h3>44. Product Card Layout</h3>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

// 45. Search History
function SearchHistory() {
  const [search, setSearch] = useState('');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  
  const items = [
    'Apple iPhone',
    'Samsung Galaxy',
    'Google Pixel',
    'OnePlus Phone',
    'Xiaomi Phone'
  ];
  
  const handleSearch = () => {
    if (search.trim()) {
      setHistory([search, ...history.slice(0, 4)]);
      setSearch('');
    }
  };
  
  const filteredItems = items.filter(item => 
    item.toLowerCase().includes(search.toLowerCase())
  );
  
  return (
    <div className="app-box">
      <h3>45. Search History</h3>
      <div className="search-history-container">
        <div className="search-box">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            onFocus={() => setShowHistory(true)}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
        
        {search && showHistory && (
          <div className="search-suggestions">
            {filteredItems.map((item, index) => (
              <div 
                key={index} 
                className="suggestion"
                onClick={() => {
                  setSearch(item);
                  setShowHistory(false);
                }}
              >
                {item}
              </div>
            ))}
          </div>
        )}
        
        {history.length > 0 && (
          <div className="search-history">
            <h4>Recent Searches:</h4>
            <ul>
              {history.map((term, index) => (
                <li key={index}>
                  <button onClick={() => setSearch(term)}>{term}</button>
                  <button 
                    className="delete-history"
                    onClick={() => setHistory(history.filter((_, i) => i !== index))}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <button 
              className="clear-history"
              onClick={() => setHistory([])}
            >
              Clear History
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// 46. Reusable Modal Confirmation
function ConfirmationModal({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay">
      <div className="modal confirmation-modal">
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="modal-buttons">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-danger" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

function ConfirmationDemo() {
  const [showModal, setShowModal] = useState(false);
  const [action, setAction] = useState('');
  
  const handleAction = (actionType) => {
    setAction(actionType);
    setShowModal(true);
  };
  
  const confirmAction = () => {
    alert(`${action} confirmed!`);
    setShowModal(false);
  };
  
  return (
    <div className="app-box">
      <h3>46. Reusable Confirmation Modal</h3>
      <div className="confirmation-demo">
        <button onClick={() => handleAction('Delete Item')}>
          Delete Item
        </button>
        <button onClick={() => handleAction('Logout')}>
          Logout
        </button>
        <button onClick={() => handleAction('Clear All Data')}>
          Clear All Data
        </button>
      </div>
      
      <ConfirmationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmAction}
        title={`Confirm ${action}`}
        message={`Are you sure you want to ${action.toLowerCase()}? This action cannot be undone.`}
      />
    </div>
  );
}

// 47. Text Formatter
function TextFormatter() {
  const [text, setText] = useState('Hello World! This is a sample text.');
  const [formattedText, setFormattedText] = useState('');
  
  const format = (type) => {
    switch(type) {
      case 'uppercase':
        setFormattedText(text.toUpperCase());
        break;
      case 'lowercase':
        setFormattedText(text.toLowerCase());
        break;
      case 'capitalize':
        setFormattedText(text.replace(/\b\w/g, char => char.toUpperCase()));
        break;
      case 'reverse':
        setFormattedText(text.split('').reverse().join(''));
        break;
      default:
        setFormattedText(text);
    }
  };
  
  const clear = () => {
    setText('');
    setFormattedText('');
  };
  
  return (
    <div className="app-box">
      <h3>47. Text Formatter</h3>
      <div className="text-formatter">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Enter text to format..."
          rows="4"
        />
        
        <div className="format-buttons">
          <button onClick={() => format('uppercase')}>UPPERCASE</button>
          <button onClick={() => format('lowercase')}>lowercase</button>
          <button onClick={() => format('capitalize')}>Capitalize Words</button>
          <button onClick={() => format('reverse')}>Reverse Text</button>
          <button onClick={clear}>Clear</button>
        </div>
        
        {formattedText && (
          <div className="formatted-output">
            <h4>Formatted Text:</h4>
            <p>{formattedText}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// 48. Color Picker
function ColorPicker() {
  const [color, setColor] = useState('#3498db');
  const [customColor, setCustomColor] = useState('#3498db');
  const [colorHistory, setColorHistory] = useState(['#3498db', '#e74c3c', '#2ecc71', '#f1c40f']);
  
  const colors = [
    '#3498db', '#e74c3c', '#2ecc71', '#f1c40f',
    '#9b59b6', '#1abc9c', '#d35400', '#34495e'
  ];
  
  const handleColorSelect = (newColor) => {
    setColor(newColor);
    setCustomColor(newColor);
    
    // Add to history (remove if already exists, then add to beginning)
    setColorHistory(prev => {
      const filtered = prev.filter(c => c !== newColor);
      return [newColor, ...filtered.slice(0, 4)];
    });
  };
  
  const handleCustomColor = () => {
    if (/^#[0-9A-F]{6}$/i.test(customColor)) {
      handleColorSelect(customColor);
    }
  };
  
  return (
    <div className="app-box">
      <h3>48. Color Picker</h3>
      <div className="color-picker">
        <div 
          className="color-preview"
          style={{ backgroundColor: color }}
        >
          <p>{color}</p>
        </div>
        
        <div className="color-palette">
          <h4>Color Palette:</h4>
          <div className="color-grid">
            {colors.map(c => (
              <button
                key={c}
                className="color-swatch"
                style={{ backgroundColor: c }}
                onClick={() => handleColorSelect(c)}
              />
            ))}
          </div>
        </div>
        
        <div className="custom-color">
          <h4>Custom Color:</h4>
          <div className="custom-input">
            <input
              type="color"
              value={customColor}
              onChange={e => setCustomColor(e.target.value)}
            />
            <input
              type="text"
              value={customColor}
              onChange={e => setCustomColor(e.target.value)}
              placeholder="#000000"
            />
            <button onClick={handleCustomColor}>Apply</button>
          </div>
        </div>
        
        {colorHistory.length > 0 && (
          <div className="color-history">
            <h4>Recent Colors:</h4>
            <div className="history-grid">
              {colorHistory.map((c, i) => (
                <button
                  key={i}
                  className="history-swatch"
                  style={{ backgroundColor: c }}
                  onClick={() => handleColorSelect(c)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 49. Expense Tracker
function ExpenseTracker() {
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Groceries', amount: 50, category: 'Food' },
    { id: 2, description: 'Gas', amount: 40, category: 'Transport' },
    { id: 3, description: 'Netflix', amount: 15, category: 'Entertainment' }
  ]);
  
  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: 'Food'
  });
  
  const categories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Other'];
  
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const addExpense = () => {
    if (newExpense.description && newExpense.amount) {
      setExpenses([
        ...expenses,
        {
          id: Date.now(),
          description: newExpense.description,
          amount: parseFloat(newExpense.amount),
          category: newExpense.category
        }
      ]);
      setNewExpense({ description: '', amount: '', category: 'Food' });
    }
  };
  
  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };
  
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});
  
  return (
    <div className="app-box">
      <h3>49. Expense Tracker</h3>
      
      <div className="expense-summary">
        <h4>Total Expenses: ${totalExpenses.toFixed(2)}</h4>
      </div>
      
      <div className="add-expense">
        <input
          placeholder="Description"
          value={newExpense.description}
          onChange={e => setNewExpense({...newExpense, description: e.target.value})}
        />
        <input
          type="number"
          placeholder="Amount"
          value={newExpense.amount}
          onChange={e => setNewExpense({...newExpense, amount: e.target.value})}
        />
        <select
          value={newExpense.category}
          onChange={e => setNewExpense({...newExpense, category: e.target.value})}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={addExpense}>Add Expense</button>
      </div>
      
      <div className="expenses-list">
        <h4>Expenses:</h4>
        {expenses.map(expense => (
          <div key={expense.id} className="expense-item">
            <div className="expense-info">
              <span className="expense-desc">{expense.description}</span>
              <span className="expense-category">{expense.category}</span>
              <span className="expense-amount">${expense.amount.toFixed(2)}</span>
            </div>
            <button 
              className="delete-expense"
              onClick={() => deleteExpense(expense.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      
      <div className="category-breakdown">
        <h4>Category Breakdown:</h4>
        {Object.entries(categoryTotals).map(([category, total]) => (
          <div key={category} className="category-item">
            <span>{category}:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 50. Combined App: Form + List + Filter
function CombinedApp() {
  const [items, setItems] = useState([
    { id: 1, name: 'Apple', category: 'Fruit', price: 1.99 },
    { id: 2, name: 'Carrot', category: 'Vegetable', price: 0.99 },
    { id: 3, name: 'Bread', category: 'Bakery', price: 2.49 }
  ]);
  
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Fruit',
    price: ''
  });
  
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  
  const categories = ['All', 'Fruit', 'Vegetable', 'Bakery', 'Dairy'];
  
  const addItem = () => {
    if (newItem.name && newItem.price) {
      setItems([
        ...items,
        {
          id: Date.now(),
          name: newItem.name,
          category: newItem.category,
          price: parseFloat(newItem.price)
        }
      ]);
      setNewItem({ name: '', category: 'Fruit', price: '' });
    }
  };
  
  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  // Filter and sort items
  const filteredItems = items
    .filter(item => 
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === 'All' || item.category === categoryFilter)
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });
  
  const totalValue = items.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <div className="app-box combined-app">
      <h3>50. Combined App: Form + List + Filter</h3>
      
      <div className="app-stats">
        <p>Total Items: {items.length} | Total Value: ${totalValue.toFixed(2)}</p>
      </div>
      
      <div className="add-section">
        <h4>Add New Item:</h4>
        <div className="add-form">
          <input
            placeholder="Item Name"
            value={newItem.name}
            onChange={e => setNewItem({...newItem, name: e.target.value})}
          />
          <select
            value={newItem.category}
            onChange={e => setNewItem({...newItem, category: e.target.value})}
          >
            {categories.filter(cat => cat !== 'All').map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Price"
            value={newItem.price}
            onChange={e => setNewItem({...newItem, price: e.target.value})}
          />
          <button onClick={addItem}>Add Item</button>
        </div>
      </div>
      
      <div className="controls-section">
        <div className="search-filter">
          <input
            placeholder="Search items..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>
      </div>
      
      <div className="items-section">
        <h4>Items ({filteredItems.length}):</h4>
        {filteredItems.length === 0 ? (
          <p className="no-items">No items found. Try changing your search or filters.</p>
        ) : (
          <div className="items-grid">
            {filteredItems.map(item => (
              <div key={item.id} className="item-card">
                <h5>{item.name}</h5>
                <p>Category: {item.category}</p>
                <p>Price: ${item.price.toFixed(2)}</p>
                <button 
                  className="delete-item"
                  onClick={() => deleteItem(item.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>50 React Mini Apps</h1>
        <p>Simple examples of React components and features</p>
      </header>
      
      <main className="app-main">
        <div className="apps-grid">
          <TodoApp />
          <LoginLogout />
          <SearchableList />
          <CounterUndoRedo />
          <ThemeSwitcher />
          <ModalDemo />
          <Pagination />
          <FormValidation />
          <TabNavigation />
          <StarRating />
          <ShoppingCart />
          <PasswordStrength />
          <TimerApp />
          <AccordionFAQ />
          <DynamicDropdown />
          <ReusableInputDemo />
          <NotificationSystem />
          <ControlledForm />
          <SearchHighlight />
          <SidebarToggle />
          <Dashboard />
          <CharacterCounter />
          <FileUpload />
          <CheckboxList />
          <Stepper />
          <CurrencyConverter />
          <ToggleSwitch />
          <ListSorting />
          <QuizApp />
          <ButtonDemo />
          <SearchFilter />
          <DataTable />
          <CountdownTimer />
          <FormReset />
          <LikeDislike />
          <LoadingSpinner />
          <TooltipDemo />
          <Breadcrumb />
          <ImageSlider />
          <Navbar />
          <NotesApp />
          <AuthUI />
          <PasswordToggle />
          <ProductCardDemo />
          <SearchHistory />
          <ConfirmationDemo />
          <TextFormatter />
          <ColorPicker />
          <ExpenseTracker />
          <CombinedApp />
        </div>
      </main>
      
      <footer className="app-footer">
        <p>© 2024 React Mini Apps Demo</p>
      </footer>
    </div>
  );
}

export default App;