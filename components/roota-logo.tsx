"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface RootALogoProps {
  className?: string
  size?: number
  // Custom logo image path - if provided, uses image instead of SVG
  imageSrc?: string
}

export function RootALogo({ className = "", size = 40, imageSrc }: RootALogoProps) {
  // If a custom image is provided, render the image
  if (imageSrc) {
    return (
      <motion.div
        className={className}
        style={{ width: size, height: size }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Image
          src={imageSrc}
          alt="RootA"
          width={size}
          height={size}
          className="w-full h-full object-contain"
          priority
        />
      </motion.div>
    )
  }

  // Default generated SVG logo
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Central node */}
      <motion.circle
        cx="20"
        cy="12"
        r="4"
        fill="currentColor"
        className="text-primary"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, duration: 0.3 }}
      />
      
      {/* Branch lines */}
      <motion.path
        d="M20 16 L20 22 L12 30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary/60"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      />
      <motion.path
        d="M20 22 L20 32"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary/60"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      />
      <motion.path
        d="M20 22 L28 30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary/60"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      />
      
      {/* Branch nodes */}
      <motion.circle
        cx="12"
        cy="32"
        r="3"
        fill="currentColor"
        className="text-primary/80"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
      />
      <motion.circle
        cx="20"
        cy="34"
        r="3"
        fill="currentColor"
        className="text-primary/80"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, duration: 0.3 }}
      />
      <motion.circle
        cx="28"
        cy="32"
        r="3"
        fill="currentColor"
        className="text-primary/80"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, duration: 0.3 }}
      />
      
      {/* Small sub-branches */}
      <motion.path
        d="M12 32 L8 38"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-primary/40"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.9, duration: 0.3 }}
      />
      <motion.path
        d="M28 32 L32 38"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-primary/40"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.9, duration: 0.3 }}
      />
      
      {/* Tiny end nodes */}
      <motion.circle
        cx="8"
        cy="38"
        r="1.5"
        fill="currentColor"
        className="text-accent"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, duration: 0.2 }}
      />
      <motion.circle
        cx="32"
        cy="38"
        r="1.5"
        fill="currentColor"
        className="text-accent"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, duration: 0.2 }}
      />
    </motion.svg>
  )
}
