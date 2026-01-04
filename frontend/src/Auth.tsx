// Auth.tsx
import { useState } from 'react';
import { login, signup } from './api';
import type { AuthResponse, User } from './types';

interface AuthProps {
    onLogin: (user: User, token: string) => void;
}

export default function Auth({ onLogin }: AuthProps) {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({name: '',email: '', password: ''});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res: AuthResponse = isLogin
                ? await login(formData.email, formData.password)
                : await signup(formData.name, formData.email, formData.password);
            console.log(res);
            if (res.success) {
                localStorage.setItem('token', res.result.token);
                localStorage.setItem('user', JSON.stringify(res.result.user));
                onLogin(res.result.user, res.result.token);
            } else {
                alert(res.message);
            }
        } catch (error) {
            alert('Error occurred');
        }
    };

    return (
        <div className="flex flex-col gap-10 w-110 h-130 mx-auto mt-20 p-6 border rounded justify-center color-bg-light">
            <h2 className='text-xl font-bold mx-auto' >{isLogin ? 'Login' : 'Sign Up'}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {!isLogin && (
                    <>
                        <label htmlFor="name">Name</label>
                        <input className='h-10 p-3 border rounded border-black' type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
                    </>
                )}
                <label htmlFor="email">Email</label>
                <input
                    className='h-10 p-3 border rounded border-black'
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <label htmlFor="password">Password</label>
                <input
                    className='h-10 p-3 border rounded border-black'
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <button className='bg-blue-500 text-white px-4 py-2 rounded cursor-pointer' type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
            </form>
            <p>
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button className='text-blue-700 font-bold cursor-pointer hover:underline' onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? 'Sign up' : 'Login'}
                </button>
            </p>
        </div>
    );
}