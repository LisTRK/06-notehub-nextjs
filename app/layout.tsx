
import Header from "@/components/Header/Header";
import "./globals.css";
import Footer from "@/components/Footer/Footer";
import TanstackProvider from "@/components/TanstackProvider/TanstackProvider";


export default function RootLayout({children}: Readonly<{ children: React.ReactNode }>)
{
  
  return (
    <html lang="en">
      <body className="body">
        <TanstackProvider>
        <Header />
          {children}
        <Footer/>
        </TanstackProvider>
      </body>
      </html>
  );
}
