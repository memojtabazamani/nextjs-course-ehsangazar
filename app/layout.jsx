// app/layout.jsx
export default function RootLayout({ children }) {
    return (
        <html lang="fa" dir="rtl">
        <body>
        {/* متنی که می‌خواهید در همه صفحات نمایش داده شود */}
        <div style={{ color: 'red', fontSize: '20px' }}>
            سلام، این متن از layout.jsx نمایش داده می‌شود!
        </div>
        {/* children همان محتوای صفحه جاری است (مثلا page.jsx) */}
        {children}
        </body>
        </html>
    );
}