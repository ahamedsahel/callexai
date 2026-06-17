import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function BrandLogo({
  className = "w-9 h-9",
  imageClassName = "rounded-xl",
  priority = false,
}: BrandLogoProps) {
  return (
    <span
      className={`relative block overflow-hidden bg-[#05071a] shadow-lg shadow-blue-500/20 ${className} ${imageClassName}`}
    >
      <Image
        src="/images/callexai-logo.png"
        alt="CallexAI"
        fill
        sizes="64px"
        className="object-cover"
        priority={priority}
      />
    </span>
  );
}
