// src/redux/userSlice.js

import { createSlice } from '@reduxjs/toolkit'

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: null,
  },
  reducers: {
    // Action called on successful login
    Auth: (state , action) => {
      state.user = action.payload
    },
    // New action called on logout
    Logout: (state) => {
      state.user = null;
    }
  },
})

// Export both action creators
export const { Auth, Logout } = userSlice.actions

export default userSlice.reducer