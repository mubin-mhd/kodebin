import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import { fetchFavorites } from "@features/elements/api";
import { ElementCard } from "@features/elements/components/element-card";

export function ElementsFavoritesPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useDocumentMeta({
    title: "Favorite Elements | Kodebin",
    description: "Your saved UI components.",
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["elements", "favorites"],
    queryFn: fetchFavorites,
  });

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted min-h-svh h-full"
    >
      <div className="mx-auto max-w-5xl">
        <Link
          to="/elements"
          className="text-sm text-text-secondary hover:text-text-primary"
        >
          ← All elements
        </Link>
        <h1 className="mb-6 mt-3 text-3xl font-bold text-text-primary">
          Favorites
        </h1>

        {isLoading ? (
          <p className="text-text-secondary">Loading...</p>
        ) : isError ? (
          <p className="text-text-secondary">
            We couldn&apos;t load your favorites.
          </p>
        ) : !data || data.length === 0 ? (
          <p className="text-text-secondary">
            Nothing saved yet. Open an element and press &quot;Save to
            favorites&quot;.
          </p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {data.map((item) => (
              <ElementCard key={item.slug} item={item} />
            ))}
          </ul>
        )}
      </div>
    </DashboardLayout>
  );
}
