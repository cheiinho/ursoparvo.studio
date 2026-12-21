"use client";

import { motion } from "framer-motion";
import Link from "next/link";

/** Clickable things do not bounce: feedback comes from colour and underline. */
export const press = {} as const;

export const MotionLink = motion.create(Link);
export const MotionA = motion.a;
