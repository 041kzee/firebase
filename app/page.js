"use client"
import { useState } from 'react'
import { createAccount, loginWithEmail, resetEmail } from './core/authLogic.js';

export default function LoginPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-6">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md border border-red-100">
        <h2 className="text-2xl font-bold text-red-700 mb-8 text-center">Login</h2>
        
        <div className="flex flex-col gap-4">
          <input
            id="email"
            placeholder="Email"
            onChange={(event) => setEmail(event.target.value)}
            className="px-4 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <input
            id="password"
            placeholder="Password"
            type="password"
            onChange={(event) => setPassword(event.target.value)}
            className="px-4 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
          />

          <button
            type="button"
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-lg transition-colors"
            onClick={async (event) => {
              await loginWithEmail(email, password)
            }}
          >
            Login
          </button>

          <button
            type="button"
            className="bg-red-400 hover:bg-red-500 text-white font-medium py-2 rounded-lg transition-colors"
            onClick={async (event) => {
              await createAccount(email, password)
            }}
          >
            Create Account
          </button>

          <button
            type="button"
            className="bg-red-300 hover:bg-red-400 text-white font-medium py-2 rounded-lg transition-colors"
            onClick={async (event) => {
              await resetEmail(email)
            }}
          >
            Password Reset Email
          </button>
        </div>
      </div>
    </div>
  );
}
