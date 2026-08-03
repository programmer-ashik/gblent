"use client";
import * as Icons from "lucide-react";
export default function DynamicIcon({
  name,
  className = "w-5 h-5",
  strokeWidth = 1.5,
}) {
  const IconComponent = Icons[name];

  if (!IconComponent) {
    return <Icons.HelpCircle className={className} strokeWidth={strokeWidth} />;
  }

  return <IconComponent className={className} strokeWidth={strokeWidth} />;
}
