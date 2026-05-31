import { createServerClient } from "./supabase";
import type { Course } from "@/types/course";

export async function getCourses(): Promise<Course[]> {
  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Supabase error:", error.message);
      return getFallbackCourses();
    }

    return data as Course[];
  } catch (err) {
    console.error("Failed to connect to Supabase:", err);
    return getFallbackCourses();
  }
}

// Fallback data shown when Supabase is not yet configured
function getFallbackCourses(): Course[] {
  return [
    {
      id: "1",
      title: "Advanced React Patterns",
      progress: 75,
      icon_name: "Layers",
      created_at: new Date().toISOString(),
    },
    {
      id: "2",
      title: "TypeScript Mastery",
      progress: 42,
      icon_name: "Code2",
      created_at: new Date().toISOString(),
    },
    {
      id: "3",
      title: "System Design Fundamentals",
      progress: 91,
      icon_name: "Network",
      created_at: new Date().toISOString(),
    },
    {
      id: "4",
      title: "GraphQL & API Design",
      progress: 28,
      icon_name: "Globe",
      created_at: new Date().toISOString(),
    },
  ];
}
