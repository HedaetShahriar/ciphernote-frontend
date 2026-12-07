import { Avatar as ShadcnAvatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";

const avatarPalettes = [
  "bg-[#dfe6da] text-[#355143] ring-[#c8d3c4]",
  "bg-[#e9dfd2] text-[#664936] ring-[#dccdbd]",
  "bg-[#dde3e6] text-[#3e515c] ring-[#cad5da]",
  "bg-[#e9e2d7] text-[#575044] ring-[#d9d0c1]",
  "bg-[#e8dcd5] text-[#6b4439] ring-[#d9c9c0]",
];

const paletteIndex = (value: string): number => {
  let total = 0;
  for (let index = 0; index < value.length; index += 1) {
    total += value.charCodeAt(index);
  }
  return total % avatarPalettes.length;
};

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <ShadcnAvatar
      size={size === "md" ? "default" : size}
      className={cn(
        "ring-1",
        size === "sm" && "size-8",
        size === "md" && "size-10",
        size === "lg" && "size-12",
        avatarPalettes[paletteIndex(name)],
        className,
      )}
    >
      <AvatarFallback
        className={cn(
          "bg-transparent font-medium",
          size === "sm" && "text-[10px]",
          size === "md" && "text-xs",
          size === "lg" && "text-sm",
        )}
      >
        {initials(name)}
      </AvatarFallback>
    </ShadcnAvatar>
  );
}
