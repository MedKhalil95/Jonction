export function ProviderBadge({ isOwnerDriver }: { isOwnerDriver: boolean }) {
  if (!isOwnerDriver) return null
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full
                     bg-amber-100 text-amber-800 text-xs font-semibold">
      🔑 Propriétaire-Chauffeur
    </span>
  )
}