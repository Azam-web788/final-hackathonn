// src/pages/Login.jsx

import React, { useState } from 'react';
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { Auth } from "../redux/userSlice"; // Correct path to your slice

export default function Login() {
  const [remember, setRemember] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  
  // Your API configuration
  const authapi = {
    startingPoint: "http://localhost:3000/",
    middlewarePoint: "api/v1/user",
    endingPoint: "/login"
  };
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    if (!remember) {
      toast.error("Please check 'Remember me' to proceed with login.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${authapi.startingPoint}${authapi.middlewarePoint}${authapi.endingPoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const res = await response.json();
      const { success, message, isUser } = res;

      if (success) {
        toast.success(message);
        
        // --- KEY CHANGE: Dispatch user data, which redux-persist will save ---
        dispatch(Auth(isUser)); 

        navigate("/");
        setForm({ email: "", password: "" });
      } else {
        toast.error(message);
      }
    } catch (err) {
      toast.error(`Login failed: ${err.message}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // --- JSX remains the same, only the button logic is simplified slightly ---
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email and Password Inputs */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center space-x-2">
              <Input
                type="checkbox" id="checkbox" checked={remember}
                onChange={() => setRemember(!remember)}
                className="w-4 h-4"
              />
              <Label htmlFor="checkbox" className="text-sm">
                Remember me
              </Label>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              disabled={loading || !remember}
              className={`w-full mt-4 bg-blue-800 hover:bg-blue-700 flex justify-center items-center ${
                loading || !remember ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
              ) : ("Login")}
            </Button>
          </form>

          <br />
          <p>
            Don't have an account? Please{" "}
            <Link to="/signup">
              <span className="text-purple-950 hover:underline cursor-pointer">register</span>
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}