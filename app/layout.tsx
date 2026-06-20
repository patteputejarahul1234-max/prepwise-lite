// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>My Global Nav</nav>
        <main>{children}</main>
      </body>
    </html>
  );
}