// src/components/Navbar.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Logout } from "../redux/userSlice"; // Import the Logout action
import toast from 'react-hot-toast';

// UI Imports
import { Button } from "../components/ui/button"; 
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel,
} from "../components/ui/dropdown-menu";
import { User, Settings, LogOut, HelpCircle } from "lucide-react";

export default function Navbar() {
  // Read user state from Redux
  const user = useSelector((state) => state.authentication.user); 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoggedIn = !!user;
  
  const userInitials = isLoggedIn 
    ? (user.name || 'User').split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    : 'JD'; // Default fallback

  const handleLogout = () => {
    // 1. Dispatch the Logout action to clear Redux state and localStorage (via persist)
    dispatch(Logout());
    
    toast.success("Logged out successfully.");
    navigate("/login"); 
  };

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-blue-800 hover:text-blue-600 transition">
          MyApp
        </Link>

        {/* Center Nav Items */}
        <nav className="hidden md:flex gap-8 text-gray-700 text-sm font-medium">
          <Link to="/" className="cursor-pointer hover:text-blue-700 transition">Home</Link>
          <Link to="/about" className="cursor-pointer hover:text-blue-700 transition">About</Link>
          <Link to="/service" className="cursor-pointer hover:text-blue-700 transition">Service</Link>
          <div className="cursor-pointer hover:text-blue-700 transition">Feedback</div>
        </nav>

        {/* Conditional Content */}
        {isLoggedIn ? (
          // --- Logged In View (Avatar Dropdown) ---
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="cursor-pointer hover:ring-2 ring-blue-500 transition">
                <AvatarImage src={user.profileImage || "/user.jpg"} alt={user.name || "User"} />
                <AvatarFallback>{userInitials}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel className="font-semibold">{user.name || user.email}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
              <Link to="/profile"><User className="w-4 h-4" /> Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                <Settings className="w-4 h-4" /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {/* Logout Item */}
              <DropdownMenuItem 
                onClick={handleLogout} 
                className="flex items-center gap-2 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          // --- Logged Out View (Buttons) ---
          <div className="flex space-x-2">
            <Link to="/login">
              <Button variant="ghost" className="text-blue-800 hover:bg-blue-50">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-blue-800 hover:bg-blue-700">Register</Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}