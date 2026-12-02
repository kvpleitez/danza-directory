import { createClient } from "./server";

export async function getDanceStyles() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("dance_styles")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    console.error("Error al obtener estilos:", error.message);
    throw new Error("No fue posible cargar los estilos de danza.");
  }

  return data;
}

export async function getDanceStyleBySlug(slug) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("dance_styles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("Error al obtener el estilo:", error.message);
    throw new Error("No fue posible cargar este estilo de danza.");
  }

  return data;
}

export async function getDanceActivities() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("dance_activities")
    .select(`
      *,
      dance_styles (
        name,
        slug,
        image_url
      )
    `)
    .order("date", { ascending: true });

  if (error) {
    console.error("Error al obtener actividades:", error.message);
    throw new Error("No fue posible cargar las actividades.");
  }

  return data;
}

export async function getDanceActivityById(id) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("dance_activities")
    .select(`
      *,
      dance_styles (
        name,
        slug,
        image_url
      )
    `)
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("Error al obtener actividad:", error.message);
    throw new Error("No fue posible cargar esta actividad.");
  }

  return data;
}
