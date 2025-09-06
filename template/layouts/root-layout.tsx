// apply globals css here
// use roboto font
// title for eachpage in this format eg. Home Page show "Home | Basic Todo", Dashboard Page show "Dashboard | Basic Todo"
// description for all page is "Best todo list app. It's free."

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-100">{children}</body>
    </html>
  );
}
