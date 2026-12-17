import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import {
  getAllBlogPosts,
  getAllEnquiries,
  getAllProjects,
  getAllServices,
} from "@/db/queries";
import { getAdminSession } from "@/lib/auth";

async function AdminDashboardLoader() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [enquiries, projects, blogs, services] = await Promise.all([
    getAllEnquiries(),
    getAllProjects(),
    getAllBlogPosts(),
    getAllServices(),
  ]);

  return (
    <AdminDashboardClient
      session={session}
      initialEnquiries={enquiries}
      initialProjects={projects}
      initialBlogs={blogs}
      initialServices={services}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Loading SerabTech Admin Console...
        </div>
      }
    >
      <AdminDashboardLoader />
    </Suspense>
  );
}
