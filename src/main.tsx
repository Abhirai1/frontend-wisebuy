// Main entry point for the WiseBuy React application
// This file sets up the root React component with all necessary providers

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // Global styles including Tailwind CSS
import AppRoutes from "./routes/AppRoutes"; // Main routing component
import { ThemeProvider } from "next-themes"; // Theme management for dark/light mode
import {
  QueryClient,
  QueryClientProvider
} from "@tanstack/react-query"; // React Query for server state management

// Create a new QueryClient instance for managing server state
// This handles caching, background updates, and synchronization
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache data for 5 minutes by default
      staleTime: 5 * 60 * 1000,
      // Keep unused data in cache for 10 minutes
      cacheTime: 10 * 60 * 1000,
    },
  },
});

// Initialize the React application and mount it to the DOM
ReactDOM.createRoot(document.getElementById("root")!).render(
  // QueryClientProvider: Provides React Query functionality to the entire app
  <QueryClientProvider client={queryClient}>
    {/* React.StrictMode: Enables additional checks and warnings in development */}
    <React.StrictMode>
      {/* ThemeProvider: Manages theme state (dark/light mode) across the app */}
      <ThemeProvider 
        attribute="class" // Use CSS classes for theme switching
        defaultTheme="system" // Follow system preference by default
        enableSystem // Enable system theme detection
      >
        {/* AppRoutes: Main component that handles all application routing */}
        <AppRoutes />
      </ThemeProvider>
    </React.StrictMode>
  </QueryClientProvider>
);

/* 
ARCHITECTURE OVERVIEW:
======================

1. PROVIDERS HIERARCHY (outer to inner):
   - QueryClientProvider: Server state management
   - React.StrictMode: Development mode enhancements
   - ThemeProvider: Theme management
   - AppRoutes: Application routing

2. KEY FEATURES ENABLED:
   - Server state caching and synchronization via React Query
   - Dark/Light theme switching with system preference detection
   - Strict mode for better development experience
   - Centralized routing management

3. PERFORMANCE OPTIMIZATIONS:
   - React Query caching reduces unnecessary API calls
   - Stale time prevents frequent refetches
   - System theme detection improves user experience

4. DEVELOPMENT BENEFITS:
   - Strict mode catches potential issues early
   - Centralized provider setup makes debugging easier
   - Clear separation of concerns
*/
