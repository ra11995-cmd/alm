import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");

  
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => setUsers(data.users))
      .catch(err => console.error(err));
  }, []);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  
  const validate = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.includes("@")) newErrors.email = "Email must contain @";
    if (!form.age || Number(form.age) <= 0) newErrors.age = "Age must be greater than 0";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newUser = {
      id: Date.now(), 
      firstName: form.firstName,
      lastName: form.lastName,
      age: Number(form.age),
      email: form.email,
    };

    setUsers(prev => [newUser, ...prev]);
    setForm({ firstName: "", lastName: "", age: "", email: "" });
    setErrors({});
  };


  const filteredUsers = users.filter(
    u =>
      u.firstName.toLowerCase().includes(search.toLowerCase()) ||
      u.lastName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="app__title">Users List</h1>

      <div className="app__search">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form__group">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <span className="form__error">{errors.firstName}</span>}
        </div>

        <div className="form__group">
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <span className="form__error">{errors.lastName}</span>}
        </div>

        <div className="form__group">
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
          />
          {errors.age && <span className="form__error">{errors.age}</span>}
        </div>

        <div className="form__group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className="form__error">{errors.email}</span>}
        </div>

        <button type="submit" className="form__button">Add User</button>
      </form>

      <div className="users">
        {filteredUsers.map(user => (
          <div className="user-card" key={user.id}>
            <p><strong>First Name:</strong> {user.firstName}</p>
            <p><strong>Last Name:</strong> {user.lastName}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;