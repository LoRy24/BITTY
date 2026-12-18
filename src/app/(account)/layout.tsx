import { BackHome, Footer } from "@/components/Site";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="account-wrap wrap">
        {children}
        <BackHome />
      </main>
      <Footer />
    </>
  );
}
