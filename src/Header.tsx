import { Briefcase, Code, Mail, MapPin } from "lucide-react";

import ContactItem from "./ContactItem";
import type { CV } from "./types";

type HeaderProps = Pick<CV, "name" | "location" | "mail" | "github" | "linkedin">;

const contactRowClassName = "text-center flex justify-center gap-x-4";

const Header = ({ name, location, mail, github, linkedin }: HeaderProps) => (
  <>
    <div className="text-center text-4xl font-bold uppercase">{name}</div>
    <div className="space-y-1">
      <div className={contactRowClassName}>
        <ContactItem icon={MapPin} label={location} />
        <ContactItem icon={Mail} label={mail} href={`mailto:${mail}`} />
      </div>
      <div className={contactRowClassName}>
        <ContactItem
          icon={Code}
          label={`github.com/${github}`}
          href={`https://github.com/${github}`}
        />
        <ContactItem
          icon={Briefcase}
          label={`linkedin.com/in/${linkedin}`}
          href={`https://linkedin.com/in/${linkedin}`}
        />
      </div>
    </div>
  </>
);

export default Header;
