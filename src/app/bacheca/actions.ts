"use server";

import { revalidatePath } from "next/cache";
import { insertMessaggio } from "@/lib/db";

export async function inviaMessaggio(formData: FormData) {
  const testo = formData.get("testo") as string;
  if (!testo?.trim()) return;
  await insertMessaggio(testo.trim());
  revalidatePath("/bacheca");
}
