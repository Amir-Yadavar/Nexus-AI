import { UserAlreadyExistsError } from "@/errors/users.error";
import {
  createUser,
  deleteUser,
  getUserByEmail,
  getUserById,
  updateUser,
} from "@/services/user.service";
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
    if (error instanceof UserAlreadyExistsError) {
      return NextResponse.json(
        {
          message: error.message,
        },
        {
          status: 409,
        },
      );
    }

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  if (!email) {
    return NextResponse.json(
      { message: "Email query parameter is required" },
      { status: 400 },
    );
  }

  try {
    const user = await getUserByEmail(email);
    if (!user) {
      return NextResponse.json({ message: "user not found" }, { status: 404 });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  const { id, name } = await req.json();
  try {
    const userFind = await getUserById(id);
    if (!userFind) {
      return NextResponse.json({ message: "user not found" }, { status: 404 });
    }

    const user = await updateUser(userFind.id, name, userFind.email);

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { message: "Id query parameter is required" },
      { status: 400 },
    );
  }

  try {
    const findUser = await getUserById(id);
    if (!findUser) {
      return NextResponse.json({ message: "user not found" }, { status: 404 });
    }

    const deletedUser = await deleteUser(id);
    return NextResponse.json(
      { message: "User deleted successfully", user: deletedUser },
      { status: 200 },
    );
  } catch (error) {
  return NextResponse.json(
    {
      message: "Internal Server Error",
    },
    {
      status: 500,
    }
  );
}
}
