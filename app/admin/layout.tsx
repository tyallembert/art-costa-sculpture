import { redirect } from "next/navigation"
import { createClient } from "@/utils/supabase/server"
import AdminNav from "@/components/AdminNav"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminNav userEmail={data.user.email} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
