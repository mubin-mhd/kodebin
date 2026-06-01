import { createContext, useContext, useEffect, useMemo, useState } from "react";
import supabase from "@lib/supabaseClient";

export const AuthContext = createContext(undefined);

export function useProvideAuth() {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const AVATAR_BUCKET = "avatars";

  useEffect(() => {
    let mounted = true;

    const bootstrapSession = async () => {
      const {
        data: { session: activeSession },
      } = await supabase.auth.getSession();

      if (!mounted) {
        return;
      }

      setSession(activeSession ?? null);
      setUser(activeSession?.user ?? null);
      setLoading(false);
    };

    bootstrapSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    return { data, error };
  };

  const signUp = async (email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    return { data, error };
  };

  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    setLoading(false);
    return { error };
  };

  const getCurrentUser = async () => {
    const {
      data: { user: currentUser },
      error,
    } = await supabase.auth.getUser();

    return { user: currentUser ?? null, error };
  };

  const extractAvatarPath = (avatarUrl) => {
    if (!avatarUrl) {
      return null;
    }

    const marker = `/storage/v1/object/public/${AVATAR_BUCKET}/`;
    const markerIndex = avatarUrl.indexOf(marker);

    if (markerIndex === -1) {
      return null;
    }

    return avatarUrl.slice(markerIndex + marker.length);
  };

  const uploadProfilePhoto = async (file) => {
    if (!user?.id) {
      return { avatarPath: null, avatarUrl: null, error: new Error("User is not authenticated") };
    }

    const fileExt = file?.name?.split(".").pop()?.toLowerCase() || "jpg";
    const filePath = `${user.id}/${Date.now()}.${fileExt}`;

    setLoading(true);
    const { error: uploadError } = await supabase.storage
      .from(AVATAR_BUCKET)
      .upload(filePath, file, { cacheControl: "3600", upsert: true });

    if (uploadError) {
      setLoading(false);
      return { avatarPath: null, avatarUrl: null, error: uploadError };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(filePath);

    setLoading(false);
    return { avatarPath: filePath, avatarUrl: publicUrl, error: null };
  };

  const deleteProfilePhoto = async (avatarUrl) => {
    const avatarPath = extractAvatarPath(avatarUrl);

    if (!avatarPath) {
      return { error: null };
    }

    setLoading(true);
    const { error } = await supabase.storage.from(AVATAR_BUCKET).remove([avatarPath]);
    setLoading(false);

    return { error };
  };

  const updateProfile = async ({ avatarUrl, email, fullName, phone }) => {
    if (!user) {
      return { error: new Error("User is not authenticated"), user: null };
    }

    const nextData = {
      ...(user.user_metadata ?? {}),
      avatar_url: avatarUrl ?? null,
      full_name: fullName ?? null,
      phone: phone ?? null,
    };

    const updatePayload = {
      data: nextData,
    };

    if (typeof email === "string" && email.trim() && email !== user.email) {
      updatePayload.email = email.trim();
    }

    setLoading(true);
    const {
      data: { user: updatedUser },
      error,
    } = await supabase.auth.updateUser(updatePayload);
    setLoading(false);

    if (error) {
      return { error, user: null };
    }

    const nextUser = updatedUser ?? user;
    setUser(nextUser);
    setSession((previous) => {
      if (!previous) {
        return previous;
      }

      return { ...previous, user: nextUser };
    });

    return { error: null, user: nextUser };
  };

  return useMemo(
    () => ({
      getCurrentUser,
      loading,
      deleteProfilePhoto,
      session,
      signIn,
      signOut,
      signUp,
      updateProfile,
      uploadProfilePhoto,
      user,
    }),
    [loading, session, user],
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
