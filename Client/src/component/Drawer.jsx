import React, { useState } from 'react'
import { Button } from '../components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from "../components/ui/dialog";
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Drawer() {
  const [open, setOpen] = useState(false);
  return (
   <>
      {/* Hamburger button to open drawer */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </DialogTrigger>

        {/* Drawer content */}
        <DialogContent
          className="fixed top-0 left-0 h-full w-64 bg-white shadow-lg p-6
          md:relative md:translate-x-0 md:shadow-none md:block"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Dashboard Menu</h2>
            <button
              onClick={() => setOpen(false)}
              className="md:hidden text-gray-600 hover:text-gray-900"
              aria-label="Close drawer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Drawer items */}
          <nav className="flex flex-col space-y-4">
            <Link to="/profile"><div className="cursor-pointer px-3 py-2 rounded hover:bg-gray-100">Profile</div></Link>
            <div className="cursor-pointer px-3 py-2 rounded hover:bg-gray-100">ChatBot</div>
          </nav>
        </DialogContent>
      </Dialog>

      {/* For desktop, show drawer always */}
      <aside className="hidden md:block fixed top-0 left-0 h-full w-64 bg-white shadow-lg p-6">
        <h2 className="text-lg font-bold mb-6">Dashboard Menu</h2>
        <nav className="flex flex-col space-y-4">
          <div className="cursor-pointer px-3 py-2 rounded hover:bg-gray-100">Overview</div>
        <Link to="/chatbot"> <div className="cursor-pointer px-3 py-2 rounded hover:bg-gray-100">Chatbox</div></Link>
        </nav>
      </aside>
    </>
  )
}
