import { AuthNavbar } from "@/components/auth-navbar"
import { Footer } from "@/components/footer"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <AuthNavbar />
      <main className="pt-16 min-h-screen flex flex-col">
        <div className="flex-1">
          {children}
        </div>
        <Footer variant="auth" />
      </main>
    </>
  )
} 