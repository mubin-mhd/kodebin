import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Spinner } from "@shared/ui/atoms/feedback";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useDocumentMeta } from "@shared/hooks";
import {
  createElementRequest,
  fetchAdminElement,
  updateElementRequest,
} from "@features/elements/api";
import type {
  AdminElement,
  ElementFormValues,
} from "@features/elements/elements.types";
import { ElementForm } from "@features/elements/components/element-form";
import { useAdminAccess } from "@features/elements/hooks/use-admin-access";

const NEW_VALUES: ElementFormValues = {
  slug: "",
  title: "",
  description: "",
  type: "ATOM",
  category: "",
  status: "DRAFT",
  htmlCode: '<button class="btn">Click me</button>',
  cssCode: `.btn {
  padding: 12px 20px;
  border: 0;
  border-radius: 12px;
  background: #7c6cf6;
  color: #fff;
  font: 600 16px Inter, system-ui, sans-serif;
  cursor: pointer;
}`,
};

function toFormValues(element: AdminElement): ElementFormValues {
  return {
    slug: element.slug,
    title: element.title,
    description: element.description ?? "",
    type: element.type,
    category: element.category,
    status: element.status,
    htmlCode: element.htmlCode,
    cssCode: element.cssCode,
  };
}

export function ElementEditorPage() {
  const { slug } = useParams();
  const editing = Boolean(slug);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useDocumentMeta({
    title: editing ? "Edit Element | Kodebin" : "New Element | Kodebin",
    noindex: true,
  });

  const access = useAdminAccess();
  const isAdmin = access.data === true;

  const existing = useQuery({
    queryKey: ["elements", "admin", "detail", slug],
    queryFn: () => fetchAdminElement(slug as string),
    enabled: editing && isAdmin,
  });

  const save = useMutation({
    mutationFn: (values: ElementFormValues) =>
      editing
        ? updateElementRequest(slug as string, values)
        : createElementRequest(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["elements"] });
      navigate("/elements/admin");
    },
  });

  const loading =
    access.isLoading || (editing && isAdmin && existing.isLoading);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
      isSoon={false}
      containerClassName="bg-bg-muted h-screen min-h-svh h-full"
    >
      <div className="mx-auto max-w-5xl">
        <Link
          to="/elements/admin"
          className="text-sm text-text-secondary hover:text-text-primary"
        >
          ← All elements
        </Link>
        <h1 className="mb-6 mt-3 text-3xl font-bold text-text-primary">
          {editing ? "Edit element" : "New element"}
        </h1>

        {loading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <Spinner size="lg" />
          </div>
        ) : !isAdmin ? (
          <p className="py-10 text-text-secondary">Admin access required.</p>
        ) : editing && (existing.isError || !existing.data) ? (
          <p className="py-10 text-text-secondary">
            We couldn&apos;t find that element.
          </p>
        ) : (
          <ElementForm
            key={existing.data?.slug ?? "new"}
            mode={editing ? "edit" : "create"}
            initial={existing.data ? toFormValues(existing.data) : NEW_VALUES}
            submitting={save.isPending}
            errorMessage={
              save.isError
                ? save.error instanceof Error
                  ? save.error.message
                  : "Failed to save"
                : null
            }
            onSubmit={(values) => save.mutate(values)}
            onCancel={() => navigate("/elements/admin")}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
