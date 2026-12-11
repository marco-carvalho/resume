import type { LucideIcon } from "lucide-react";

interface ContactItemProps {
  icon: LucideIcon;
  label: string;
  href?: string;
}

const labelClassName = "inline text-gray-500";

const ContactItem = ({ icon: Icon, label, href }: ContactItemProps) => (
  <div className="space-x-1 whitespace-nowrap">
    <Icon className="inline-block size-[1em]" />
    {href ? (
      <a href={href} className={labelClassName}>
        {label}
      </a>
    ) : (
      <div className={labelClassName}>{label}</div>
    )}
  </div>
);

export default ContactItem;
