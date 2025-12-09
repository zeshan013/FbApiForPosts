import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { token, postId } = await req.json();

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    let url = "";

    if (postId && postId.length > 0) {
      // Fetch details of one post
      url = `https://graph.facebook.com/${postId}?fields=id,message,created_time,reactions.summary(true),comments.summary(true)&access_token=${token}`;
    } else {
      // Fetch all posts
      url = `https://graph.facebook.com/me/posts?fields=id,message,created_time&access_token=${token}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
