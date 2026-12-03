import { Briefcase, Code, Mail, MapPin } from "lucide-react";

import WorkExperience from "./WorkExperience";
import CV from "./CV";
import AcademicExperience from "./AcademicExperience";

const iconClassName = "inline-block size-[1em]";

function App() {
  return (
    <div
      id="app"
      className="mx-auto max-w-3xl leading-tight space-y-2 print:mx-0 print:max-w-none"
    >
      <div className="text-center text-4xl font-bold uppercase">{CV.name}</div>
      <div className="space-y-1">
        <div className="text-center flex justify-center gap-x-4">
          <div className="space-x-1 whitespace-nowrap">
            <MapPin className={iconClassName} />
            <div className="inline text-gray-500">{CV.location}</div>
          </div>
          <div className="space-x-1 whitespace-nowrap">
            <Mail className={iconClassName} />
            <a href={`mailto:${CV.mail}`} className="inline text-gray-500">
              {CV.mail}
            </a>
          </div>
        </div>
        <div className="text-center flex justify-center gap-x-4">
          <div className="space-x-1 whitespace-nowrap">
            <Code className={iconClassName} />
            <a
              href={`https://github.com/${CV.github}`}
              className="inline text-gray-500"
            >
              github.com/{CV.github}
            </a>
          </div>
          <div className="space-x-1 whitespace-nowrap">
            <Briefcase className={iconClassName} />
            <a
              href={`https://linkedin.com/in/${CV.linkedin}`}
              className="inline text-gray-500"
            >
              linkedin.com/in/{CV.linkedin}
            </a>
          </div>
        </div>
      </div>
      <div className="space-y-1">
        <div className="bg-black uppercase text-center text-white rounded mb-2 text-xl">
          <div className="font-bold p-1">Work Experience</div>
        </div>
        <div className="space-y-2">
          {CV.experiences.map((experience, i) => (
            <WorkExperience key={i} {...experience} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <div className="bg-black uppercase text-center text-white rounded mb-2 text-xl">
          <div className="font-bold p-1">Education</div>
        </div>
        {CV.educations.map((education, i) => (
          <AcademicExperience key={i} {...education} />
        ))}
      </div>
      <div className="text-center">
        <div className="bg-black uppercase text-center text-white rounded mb-2 text-xl">
          <div className="font-bold p-1">Languages</div>
        </div>
        {CV.languages.map((language, i) => {
          return (
            <div key={i}>
              <div className="inline font-bold mr-1">{language.name}:</div>
              <div className="inline">{language.level}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
