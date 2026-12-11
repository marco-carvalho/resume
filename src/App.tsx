import AcademicExperience from "./AcademicExperience";
import CV from "./CV";
import Header from "./Header";
import LanguageProficiency from "./LanguageProficiency";
import Section from "./Section";
import WorkExperience from "./WorkExperience";

function App() {
  return (
    <div
      id="app"
      className="mx-auto max-w-3xl leading-tight space-y-2 print:mx-0 print:max-w-none"
    >
      <Header {...CV} />
      <Section title="Work Experience">
        <div className="space-y-2">
          {CV.experiences.map((experience, i) => (
            <WorkExperience key={i} {...experience} />
          ))}
        </div>
      </Section>
      <Section title="Education" className="text-center">
        {CV.educations.map((education, i) => (
          <AcademicExperience key={i} {...education} />
        ))}
      </Section>
      <Section title="Languages" className="text-center">
        {CV.languages.map((language, i) => (
          <LanguageProficiency key={i} {...language} />
        ))}
      </Section>
    </div>
  );
}

export default App;
