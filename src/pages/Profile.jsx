import { useEffect, useMemo, useRef, useState } from "react";
import { Avatar } from "@shared/ui/atoms/avatar";
import { Button } from "@shared/ui/atoms/button";
import { DashboardLayout } from "@shared/ui/templates/dashboard-layout";
import { useAuth } from "@hooks/useAuth";

function getDisplayName(user) {
  const fromMetadata =
    user?.user_metadata?.full_name || user?.user_metadata?.name;

  if (fromMetadata && fromMetadata.trim()) {
    return fromMetadata.trim();
  }

  return user?.email?.split("@")[0] || "Kodebin User";
}

function getInitials(name) {
  const value = name?.trim() || "";

  if (!value) {
    return "KB";
  }

  const parts = value.split(/\s+/).filter(Boolean);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase() || "KB";
  }

  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase() || "KB";
}

function formatJoinDate(createdAt) {
  if (!createdAt) {
    return "-";
  }

  try {
    return new Date(createdAt).toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}

export function ProfilePage() {
  const {
    deleteProfilePhoto,
    loading,
    updateProfile,
    uploadProfilePhoto,
    user,
  } = useAuth();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState("");
  const [pendingAvatarFile, setPendingAvatarFile] = useState(null);
  const [pendingAvatarPreview, setPendingAvatarPreview] = useState("");
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const initialFormRef = useRef({
    avatarUrl: "",
    email: "",
    fullName: "",
    phone: "",
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    const nextForm = {
      avatarUrl: user.user_metadata?.avatar_url || "",
      email: user.email || "",
      fullName: user.user_metadata?.full_name || user.user_metadata?.name || "",
      phone: user.user_metadata?.phone || "",
    };

    initialFormRef.current = nextForm;
    setFullName(nextForm.fullName);
    setPhone(nextForm.phone);
    setEmail(nextForm.email);
    setCurrentAvatarUrl(nextForm.avatarUrl);
    setPendingAvatarFile(null);
    setPendingAvatarPreview("");
    setRemoveAvatar(false);
    setErrorMessage("");
  }, [user]);

  const displayName = useMemo(() => getDisplayName(user), [user]);
  const avatarFallback = useMemo(() => getInitials(displayName), [displayName]);
  const joinDate = useMemo(
    () => formatJoinDate(user?.created_at),
    [user?.created_at],
  );

  const activeAvatarUrl = removeAvatar
    ? ""
    : pendingAvatarPreview || currentAvatarUrl;

  const hasChanges =
    fullName.trim() !== initialFormRef.current.fullName.trim() ||
    phone.trim() !== initialFormRef.current.phone.trim() ||
    email.trim() !== initialFormRef.current.email.trim() ||
    Boolean(pendingAvatarFile) ||
    removeAvatar;

  const clearPreview = () => {
    if (pendingAvatarPreview) {
      URL.revokeObjectURL(pendingAvatarPreview);
    }
    setPendingAvatarPreview("");
  };

  const handlePickPhoto = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    clearPreview();
    setPendingAvatarFile(file);
    setPendingAvatarPreview(URL.createObjectURL(file));
    setRemoveAvatar(false);
    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleDeletePhoto = () => {
    setPendingAvatarFile(null);
    clearPreview();
    setRemoveAvatar(true);
    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleCancel = () => {
    clearPreview();
    setPendingAvatarFile(null);
    setRemoveAvatar(false);
    setFullName(initialFormRef.current.fullName);
    setPhone(initialFormRef.current.phone);
    setEmail(initialFormRef.current.email);
    setCurrentAvatarUrl(initialFormRef.current.avatarUrl);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSave = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    const previousAvatarUrl = initialFormRef.current.avatarUrl;
    let nextAvatarUrl = currentAvatarUrl;

    if (pendingAvatarFile) {
      const { avatarUrl, error } = await uploadProfilePhoto(pendingAvatarFile);

      if (error || !avatarUrl) {
        setErrorMessage(error?.message || "Failed to upload profile photo.");
        return;
      }

      nextAvatarUrl = avatarUrl;

      if (previousAvatarUrl) {
        await deleteProfilePhoto(previousAvatarUrl);
      }
    }

    if (removeAvatar && previousAvatarUrl) {
      const { error } = await deleteProfilePhoto(previousAvatarUrl);

      if (error) {
        setErrorMessage(error.message || "Failed to delete profile photo.");
        return;
      }

      nextAvatarUrl = "";
    }

    const { error, user: updatedUser } = await updateProfile({
      avatarUrl: nextAvatarUrl || null,
      email: email.trim(),
      fullName: fullName.trim(),
      phone: phone.trim(),
    });

    if (error) {
      setErrorMessage(error.message || "Failed to update profile.");
      return;
    }

    const nextForm = {
      avatarUrl: updatedUser?.user_metadata?.avatar_url || nextAvatarUrl || "",
      email: updatedUser?.email || email.trim(),
      fullName:
        updatedUser?.user_metadata?.full_name ||
        updatedUser?.user_metadata?.name ||
        fullName.trim(),
      phone: updatedUser?.user_metadata?.phone || phone.trim(),
    };

    initialFormRef.current = nextForm;
    setFullName(nextForm.fullName);
    setPhone(nextForm.phone);
    setEmail(nextForm.email);
    setCurrentAvatarUrl(nextForm.avatarUrl);
    setPendingAvatarFile(null);
    clearPreview();
    setRemoveAvatar(false);
    setSuccessMessage("Profile updated successfully.");
  };

  useEffect(() => {
    return () => {
      if (pendingAvatarPreview) {
        URL.revokeObjectURL(pendingAvatarPreview);
      }
    };
  }, [pendingAvatarPreview]);

  return (
    <DashboardLayout
      onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
      sidebarCollapsed={sidebarCollapsed}
    >
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header>
          <h1 className="text-3xl font-semibold text-text-primary">Profile</h1>
          <p className="mt-2 text-text-secondary">
            Manage your personal information and account details.
          </p>
        </header>

        <section className="rounded-2xl border border-border-default bg-bg-surface p-6 mt-4">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar
                className="h-16 w-16 bg-primary-500/20 text-lg text-white"
                fallback={avatarFallback}
                src={activeAvatarUrl || undefined}
              />
              <div>
                <p className="text-lg font-semibold text-text-primary">
                  {displayName}
                </p>
                <p className="text-sm text-text-secondary">Joined {joinDate}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                accept="image/*"
                className="hidden"
                onChange={handlePickPhoto}
                ref={fileInputRef}
                type="file"
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                size="sm"
                type="button"
                variant="secondary"
              >
                Upload Photo
              </Button>
              <Button
                onClick={handleDeletePhoto}
                size="sm"
                type="button"
                variant="ghost"
              >
                Delete Photo
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <label
                className="text-sm font-medium text-text-secondary"
                htmlFor="fullName"
              >
                Full Name
              </label>
              <input
                className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
                id="fullName"
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Your full name"
                type="text"
                value={fullName}
              />
            </div>

            <div className="space-y-1">
              <label
                className="text-sm font-medium text-text-secondary"
                htmlFor="phone"
              >
                Phone Number
              </label>
              <input
                className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
                id="phone"
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+62..."
                type="tel"
                value={phone}
              />
            </div>

            <div className="space-y-1">
              <label
                className="text-sm font-medium text-text-secondary"
                htmlFor="email"
              >
                Email
              </label>
              <input
                className="w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none transition focus:border-primary-500"
                id="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                type="email"
                value={email}
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label
                className="text-sm font-medium text-text-secondary"
                htmlFor="joinDate"
              >
                Join Date
              </label>
              <input
                className="w-full rounded-lg border border-border-default bg-white/5 px-3 py-2 text-text-secondary"
                disabled
                id="joinDate"
                readOnly
                type="text"
                value={joinDate}
              />
            </div>
          </div>

          {errorMessage ? (
            <p className="mt-4 rounded-md border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger">
              {errorMessage}
            </p>
          ) : null}

          {successMessage ? (
            <p className="mt-4 rounded-md border border-success/40 bg-success/10 px-3 py-2 text-sm text-success">
              {successMessage}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              disabled={!hasChanges || loading}
              onClick={handleSave}
              size="sm"
              type="button"
              variant="primary"
            >
              {loading ? "Saving..." : "Save"}
            </Button>
            <Button
              disabled={!hasChanges || loading}
              onClick={handleCancel}
              size="sm"
              type="button"
              variant="secondary"
            >
              Cancel
            </Button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
