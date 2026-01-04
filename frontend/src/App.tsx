import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './Auth';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import TodayExpenses from './pages/TodayExpenses';
import AddExpense from './pages/AddExpense';
import type { User } from './types';
import './App.css';

function App() {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogin = (loggedUser: User, authToken: string) => {
        setUser(loggedUser);
        setToken(authToken);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setToken(null);
    };

    return (
      <div className='flex min-h-screen flex-col'>
        <Router >
            {user && token ? (
                <>
                    <Navbar  onLogout={handleLogout} />
                    <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/today" element={<TodayExpenses />} />
                        <Route path="/add" element={<AddExpense />} />
                        <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Routes>
                </>
            ) : (
                <Auth onLogin={handleLogin} />
            )}
        </Router>
        </div>
    );
}

export default App;
