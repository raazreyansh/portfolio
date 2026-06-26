import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col pt-16">{children}</main>
      <Footer />
    </>
  );
}
