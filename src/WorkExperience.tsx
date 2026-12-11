import Bullet from "./Bullet";
import StackList from "./StackList";
import { formatDuration } from "./formatDuration";
import { formatMonthYear } from "./formatMonthYear";
import { inclusiveMonthSpan } from "./inclusiveMonthSpan";
import type { Experience } from "./types";

const WorkExperience = (experience: Experience) => {
  return (
    <div className="break-inside-avoid">
      <div className="flex justify-between items-baseline">
        <div className="text-xl font-bold">{experience.company}</div>
        <div className="italic">
          {formatMonthYear(experience.from)} -{" "}
          {experience.to ? formatMonthYear(experience.to) : "Present"}
          {" · "}
          {formatDuration(
            inclusiveMonthSpan(
              experience.from,
              experience.to ?? Temporal.Now.plainDateISO().toPlainYearMonth(),
            ),
          )}
        </div>
      </div>
      <div className="text-lg font-semibold">{experience.position}</div>
      <StackList stack={experience.stack} />
      <ul className="list-disc list-outside ml-5 break-keep">
        {experience.bullets.map((bullet, i) => (
          <Bullet key={i} text={bullet} />
        ))}
      </ul>
    </div>
  );
};

export default WorkExperience;
