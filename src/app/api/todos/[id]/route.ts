import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Todo ko update ya delete karne ke liye dynamic route [id]
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient();
  const { id } = await params;
  const body = await request.json();

  // Sirf woh cheezein update karein jo body mein bheji gayi hain
  const updateData: any = {};
  if (body.completed !== undefined) updateData.is_completed = body.completed;
  if (body.text !== undefined) updateData.text = body.text;

  const { data: todo, error } = await supabase
    .from("todos")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data: todo });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient();
  const { id } = await params;

  const { error } = await supabase.from("todos").delete().eq("id", id);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ message: "Deleted" });
}
