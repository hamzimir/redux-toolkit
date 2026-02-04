import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data: todos, error } = await supabase
    .from("todos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message, success: false },
      { status: 500 },
    );
  }

  return NextResponse.json({
    data: todos,
    message: "Todos fetched successfully",
    success: true,
  });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const body = await request.json();

  const { text } = body;

  if (!text) {
    return NextResponse.json(
      { error: "Text is required", success: false },
      { status: 400 },
    );
  }

  // Get current user to set user_id
  //   const {
  //     data: { user },
  //     error: userError,
  //   } = await supabase.auth.getUser();

  //   if (userError || !user) {
  //     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  //   }

  const { data: todo, error } = await supabase
    .from("todos")
    .insert([
      {
        text,
        // user_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message, success: false },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { message: "Todo created successfully", data: todo, success: true },
    { status: 201 },
  );
}
