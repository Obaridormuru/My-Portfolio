"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { PROFILE_PHOTO_PATH } from "@/lib/portfolio-assets"

type ProfilePhotoProps = {
  alt: string
  variant: "hero" | "nav" | "about"
  shared?: boolean
  priority?: boolean
}

export function ProfilePhoto({ alt, variant, shared = false, priority = false }: ProfilePhotoProps) {
  return (
    <motion.div
      layoutId={shared ? "portfolio-profile-photo" : undefined}
      className={`profile-photo profile-photo-${variant}`}
      transition={{ layout: { type: "spring", stiffness: 190, damping: 25, mass: 0.8 } }}
    >
      <Image
        src={PROFILE_PHOTO_PATH}
        alt={alt}
        width={variant === "hero" ? 320 : variant === "nav" ? 56 : 480}
        height={variant === "hero" ? 320 : variant === "nav" ? 56 : 480}
        priority={priority}
        unoptimized
        sizes={variant === "hero" ? "(max-width: 640px) 208px, 256px" : variant === "nav" ? "42px" : "(max-width: 900px) 70vw, 420px"}
        className="profile-photo-image"
      />
    </motion.div>
  )
}
