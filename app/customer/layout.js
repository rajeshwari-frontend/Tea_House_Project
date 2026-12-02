import Footer from "@/components/CustomerComponent/Footer";
import Navbar from "@/components/CustomerComponent/Navbar";

export default function CustomerLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
