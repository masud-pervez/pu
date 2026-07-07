import React from "react";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { Building, ShieldCheck, AlertOctagon } from "lucide-react";
import CompanyEditForm from "./CompanyEditForm";

export const revalidate = 0;

export default async function AdminCompaniesPage() {
  const session = await getAdminSession();
  if (!session) return null;

  // Check RBAC permissions: Only Super Admin and Company Admin can manage
  const hasAccess = ["Super Admin", "Company Admin"].includes(session.role);

  // Fetch companies
  let companies = await db.company.findMany({
    orderBy: { name: "asc" }
  });

  // If Company Admin, restrict list if wanted, but standard practice is they can see all, but edit only their own
  // Let's implement editing restrictions inside the form component!

  if (!hasAccess) {
    return (
      <div className="glass-panel p-8 rounded-2xl border-l-4 border-red-500 max-w-xl mx-auto text-center mt-12">
        <AlertOctagon className="w-12 h-12 text-red-400 mx-auto mb-4" />
        <h3 className="font-display font-bold text-lg text-white">Access Denied</h3>
        <p className="text-xs text-slate-400 mt-2 font-sans">
          Your role ({session.role}) does not have permission to manage Company parameters. Contact the Super Admin for ecosystem clearance.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Manage Companies</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Edit company profiles, descriptions, services list, and coordinates.
        </p>
      </div>

      {/* Grid of editable company records */}
      <div className="grid grid-cols-1 gap-8">
        {companies.map((company) => {
          // Check if this admin has permission to edit this specific company
          const isAllowedToEdit = session.role === "Super Admin" || 
            (session.role === "Company Admin" && session.companyId === company.id);

          return (
            <div key={company.id} className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 shadow-lg">
              <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-white/10">
                    <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">{company.name}</h3>
                    <p className="text-xs text-slate-400 font-sans">{company.industry}</p>
                  </div>
                </div>
                
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  isAllowedToEdit ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10" : "bg-red-500/10 text-red-400 border border-red-500/10"
                }`}>
                  {isAllowedToEdit ? "Editable Scope" : "Read-Only Scope"}
                </span>
              </div>

              {/* Form client-component wrapper */}
              <CompanyEditForm company={company} isEditable={isAllowedToEdit} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
