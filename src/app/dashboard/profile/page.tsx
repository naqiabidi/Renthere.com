export default function DashboardProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account information and contact details</p>
      </div>

      <div className="rounded-2xl border border-gray-150 p-8 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm max-w-2xl space-y-6">
        <h3 className="text-lg font-semibold border-b pb-3 border-gray-150 dark:border-gray-800">Personal Information</h3>
        <p className="text-gray-500 text-sm">Profile configuration forms (name, avatar uploading, password changes, contact information) will be mounted here.</p>
      </div>
    </div>
  );
}
