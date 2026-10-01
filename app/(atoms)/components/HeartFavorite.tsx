"use client";

import React, { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

interface HeartFavoriteProps {
  product: ProductType;
  updateSignedInUser?: (updatedUser: UserType) => void
}

const HeartFavorite = ({ product, updateSignedInUser }: HeartFavoriteProps) => {
  const router = useRouter();
  const { user, isLoaded } = useUser();

  const [loading, setLoading] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const getUser = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/users");
      const data = await res.json();
      setIsLiked(data?.wishlist?.includes(product._id) ?? false)
      setLoading(false)
    } catch(err) {
      console.log("[wishlist_POST]", err);
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      getUser()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, user]);

  const handleLike = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    if (!isLoaded) return;

    try {
      if(!user) {
        router.push("/sign-in")
        return
      } else {
        const res = await fetch("/api/users/wishlist", {
          method: 'POST',
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ productId: product._id}),
        });
        const updatedUser = await res.json();
        setIsLiked(updatedUser?.wishlist?.includes(product._id) ?? false);
        updateSignedInUser && updateSignedInUser(updatedUser);
      }
    } catch(err) {
      console.log("{wishlist_POST]", err);
    }
  };

  return (
    <button onClick={handleLike}>
      <Heart fill={isLiked ? "red" : "white"}/>
    </button>
  );
};

export { HeartFavorite }
