import Image from "next/image";

const DEFAULT_SIZES =
  "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

export default function TeamPhoto({
  src,
  alt,
  sizes = DEFAULT_SIZES,
  priority = false,
  className = "",
}) {
  return (
    <div
      className={`relative w-full aspect-[4/5] overflow-hidden bg-neutral-200 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className='object-cover object-top group-hover:scale-105 transition-transform duration-500'
      />
    </div>
  );
}
