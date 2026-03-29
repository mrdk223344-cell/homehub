"use client";

// This is your main app entry point
// For now, it loads your complete HomeHub JSX component
// Later you'll replace mock data with real API calls

// OPTION 1: Quick launch (use your existing component as-is)
// Copy the contents of homehub-complete.jsx here
// It works as a standalone React component

// OPTION 2: Progressive migration (recommended)
// Start with the JSX component, then gradually replace:
// - Mock login → real useAuth() hook
// - Mock data → real Supabase queries  
// - Mock payments → real Stripe checkout

// For now, paste your homehub-complete.jsx export below:
// (rename 'export default function App' to 'export default function Home')

import dynamic from "next/dynamic";

// Import your HomeHub component
// After you paste homehub-complete.jsx into src/components/HomeHub.tsx:
const HomeHub = dynamic(() => import("@/components/HomeHub"), { ssr: false });

export default function Home() {
  return <HomeHub />;
}
