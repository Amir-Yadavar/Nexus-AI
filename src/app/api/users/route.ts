import { createUser } from "@/services/user.service";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();

  try {
    const user = await createUser(name, email);

    return NextResponse.json(
      { message: "User created successfully", user },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    return Response.json({ message: "Error creating user" }, { status: 500 });
  }
}
