import { PublicNavbar } from "@/components/public-navbar"
import { Footer } from "@/components/footer"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PublicNavbar />
      <main className="pt-16 min-h-screen flex flex-col">
        <div className="flex-1">
          {children}
        </div>
        <Footer variant="public" />
      </main>
    </>
  )
} 