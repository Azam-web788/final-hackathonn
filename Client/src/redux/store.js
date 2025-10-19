// src/redux/store.js

import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
    persistStore, 
    persistReducer, 
    FLUSH, 
    REHYDRATE, 
    PAUSE, 
    PERSIST, 
    PURGE, 
    REGISTER 
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // For web (uses localStorage)
import userReducer from './userSlice'; 

// 1. Redux Persist Configuration
const persistConfig = {
  key: 'root', 
  storage,
  // 'user' key ko skip karein agar aap chahte hain ki yeh persist na ho
  // Lekin authentication ke liye hum ise persist kar rahe hain.
  whitelist: ['authentication'], // Sirf 'authentication' reducer ko persist karo
};

// 2. Combine Reducers (Agar future mein aur reducers honge)
const rootReducer = combineReducers({
  // 'authentication' key par userReducer ko rakhte hain
  authentication: userReducer, 
});

// 3. Create Persisted Reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Configure Store
export const store = configureStore({
  reducer: persistedReducer, // Persisted reducer use karein
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Redux-persist ke actions ko ignore karne ke liye
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER], 
      },
    }),
});

// 5. Create Persistor (Isko hum App.js mein use karenge)
export const persistor = persistStore(store);