import { AtSign, Mail, MessageCircle, ThumbsUp, type LucideProps } from "lucide-react";
import type { ContactChannelId } from "@/config/site";

const map = {
  line: MessageCircle,
  x: AtSign,
  facebook: ThumbsUp,
  email: Mail,
} satisfies Record<ContactChannelId, React.ComponentType<LucideProps>>;

export const contactTone: Record<ContactChannelId, string> = {
  line: "bg-mint-soft text-mint-ink",
  x: "bg-[#ecebef] text-ink",
  facebook: "bg-sky-soft text-sky-ink",
  email: "bg-peach-soft text-peach-ink",
};

export function ContactIcon({ id, ...props }: { id: ContactChannelId } & LucideProps) {
  const Icon = map[id];
  return <Icon aria-hidden {...props} />;
}
