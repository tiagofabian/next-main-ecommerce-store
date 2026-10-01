import User from "@/lib/models/User";
import { connectToDB } from "@/lib/mongoDB";

import { auth } from "@clerk/nextjs";
import { revalidatePath } from "next/cache"; // optimizada para CSR: apps que no dependen de un server externo
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const { userId } = auth();

    if(!userId) {
      return NextResponse.json({ error: "Unauthorized"}, { status: 401 })
    }

    await connectToDB();

    const user = await User.findOne({ clerkId: userId })

    if(!user) {
      return NextResponse.json({error: "User not found"}, { status: 404 })
    }

    const { productId } = await req.json(); // desjsonificar

    if(!productId) {
      return NextResponse.json({ error: "Product is required"}, { status: 400 })
    }

    const isLiked = user.wishlist.includes(productId)

    if (isLiked) {
      // DISLIKE
      user.wishlist = user.wishlist.filter((id: string) => id !== productId)
    } else {
      // lIKE
      user.wishlist.push(productId)
    }

    await user.save()
    revalidatePath("/");
    revalidatePath("/wishlist");

    return NextResponse.json(user, { status: 200 }); // jsonificar
  } catch (err) {
    console.log("[wishlist_POST]", err);
    return NextResponse.json({error: "Internal server error"}, { status: 500 })
  }
}

// force-dynamic // optimizado para SSR