import supabase from "@lib/supabaseClient";
import type { Course } from "../model/course.types";

type RawCourseRow = {
  author: {
    avatar_url: string | null;
    full_name: string | null;
  } | null;
  category: {
    name: string | null;
    slug: string | null;
  } | null;
  created_at: string | null;
  description: string | null;
  id: string;
  is_pro: boolean | null;
  price: number | string | null;
  slug: string | null;
  thumbnail_url: string | null;
  title: string | null;
};

const COURSE_SELECT = `
  id,
  title,
  slug,
  description,
  thumbnail_url,
  price,
  is_pro,
  created_at,
  author:profiles(full_name, avatar_url),
  category:categories(name, slug)
`;

function normalizePrice(value: number | string | null): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function normalizeCourse(row: RawCourseRow): Course {
  return {
    author: {
      avatarUrl: row.author?.avatar_url ?? null,
      name: row.author?.full_name?.trim() || "Unknown Author",
    },
    category: {
      name: row.category?.name?.trim() || "Uncategorized",
      slug: row.category?.slug?.trim() || "uncategorized",
    },
    createdAt: row.created_at ?? "",
    description: row.description?.trim() || "No description available.",
    id: row.id,
    isPro: Boolean(row.is_pro),
    price: normalizePrice(row.price),
    slug: row.slug?.trim() || row.id,
    thumbnailUrl:
      row.thumbnail_url?.trim() ||
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    title: row.title?.trim() || "Untitled Course",
  };
}

export async function getCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from("courses")
    .select(COURSE_SELECT)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Failed to load courses");
  }

  return (data as unknown as RawCourseRow[] | null)?.map(normalizeCourse) ?? [];
}