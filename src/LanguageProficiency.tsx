import type { Language } from "./types";

const LanguageProficiency = ({ name, level }: Language) => (
  <div>
    <div className="inline font-bold mr-1">{name}:</div>
    <div className="inline">{level}</div>
  </div>
);

export default LanguageProficiency;
