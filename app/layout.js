import "./globals.css";

export const metadata = {
  title: "STVC New Year Treats Mobile",
  description: "เว็บแอปพลิเคชันรับคำสั่งจองและคำนวณยอดชำระสินค้าเบเกอรี่เทศกาลปีใหม่",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="antialiased bg-[#09081a] flex justify-center min-h-screen">
        {children}
      </body>
    </html>
  );
}
