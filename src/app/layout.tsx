import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeHub — Premium Home Services",
  description: "Find trusted home service pros. Book in minutes. Background checked, licensed, insured.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "HomeHub",
  },
};

export const viewport: Viewport = {
  themeColor: "#c9a96e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="HomeHub" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192.png" />
        <link rel="icon" href="/icons/icon-72.png" type="image/png" />
      </head>
      <body style={{ background: "#0a0a0a", margin: 0 }}>
        {children}
        <script dangerouslySetInnerHTML={{ __html: `
          if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').then(r=>console.log('SW:',r.scope)).catch(e=>console.log('SW fail:',e))})}
          let dp;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;setTimeout(()=>{if(!dp)return;const b=document.createElement('div');b.id='pi';b.innerHTML='<div style="position:fixed;bottom:0;left:0;right:0;max-width:480px;margin:0 auto;padding:16px 20px;background:linear-gradient(135deg,#c9a96e,#d4847a,#b87333);z-index:9999;display:flex;align-items:center;gap:12px;border-radius:20px 20px 0 0"><div style=flex:1><div style=font-weight:700;font-size:14px;color:#0a0a0a>Install HomeHub</div><div style=font-size:11px;color:rgba(10,10,10,.7)>Add to home screen for the full experience</div></div><button onclick=iPWA() style=padding:8px_20px;background:#0a0a0a;color:#c9a96e;border:none;border-radius:100px;font-weight:700;font-size:12px;cursor:pointer>Install</button><button onclick=dI() style=background:none;border:none;color:rgba(10,10,10,.5);font-size:18px;cursor:pointer>x</button></div>';document.body.appendChild(b)},30000)});window.iPWA=()=>{if(dp){dp.prompt();dp.userChoice.then(()=>{dp=null;document.getElementById('pi')?.remove()})}};window.dI=()=>{document.getElementById('pi')?.remove();dp=null}
        ` }} />
      </body>
    </html>
  );
}
