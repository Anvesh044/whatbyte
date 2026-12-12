
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto min-h-[500px] max-w-[1200px] px-5 py-10">
        <h1 className="text-3xl font-bold text-[#062b57]">
          Product Listing
        </h1>

        <p className="mt-3 text-gray-500">
          Welcome to Whatbytes Store.
        </p>
      </main>

      <Footer />
    </div>
  );
}
