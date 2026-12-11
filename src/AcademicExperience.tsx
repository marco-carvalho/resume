import { formatMonthYear } from "./formatMonthYear";
import type { Education } from "./types";

const AcademicExperience = (education: Education) => {
  return (
    <div>
      <div className="font-bold">{education.university}</div>
      <div className="font-semibold">
        {education.degree} - {education.course}
      </div>
      <div>
        {formatMonthYear(education.from)} - {formatMonthYear(education.to)}
      </div>
    </div>
  );
};

export default AcademicExperience;
