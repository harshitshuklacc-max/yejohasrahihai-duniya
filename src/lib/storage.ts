import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);
const BUCKET = process.env.SUPABASE_BUCKET || "education-hub";

export async function uploadFile(file: File, folder: string): Promise<string> {
  const ext = file.name.split(".").pop();
  const name = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  const { error } = await supabase.storage.from(BUCKET).upload(name, buf, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(name);
  return data.publicUrl;
}

export async function deleteFile(url: string) {
  const path = url.split(`${BUCKET}/`)[1];
  if (path) await supabase.storage.from(BUCKET).remove([path]);
}
