import Doodle, { type IconName } from "@/components/doodles";

// Dashed rule with a doodle in the middle, between two home-page sections. The doodle is the next
// section's nav icon, so the break also says where you're headed.
export default function SectionBreak({ icon }: { icon: IconName }) {
  return (
    <div aria-hidden className="container-page flex items-center gap-4 sm:gap-5">
      <span className="flex-1 border-t border-dashed border-ink/25" />
      <Doodle name={icon} className="size-7 shrink-0 text-ink sm:size-8" />
      <span className="flex-1 border-t border-dashed border-ink/25" />
    </div>
  );
}
