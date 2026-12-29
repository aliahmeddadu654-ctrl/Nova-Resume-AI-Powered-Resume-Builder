import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Preview from "./components/Preview";
import { useResume } from "./hooks/useResume";
import PersonalForm from "./components/forms/PersonalForm";
import SummaryForm from "./components/forms/SummaryForm";
import EducationForm from "./components/forms/EducationForm";
import ExperienceForm from "./components/forms/ExperienceForm";
import ProjectsForm from "./components/forms/ProjectsForm";
import SkillsForm from "./components/forms/SkillsForm";
import CertificatesForm from "./components/forms/CertificatesForm";
import LanguagesForm from "./components/forms/LanguagesForm";
import AchievementsForm from "./components/forms/AchievementsForm";
import InterestsForm from "./components/forms/InterestsForm";
import ReferencesForm from "./components/forms/ReferencesForm";
import InternshipsForm from "./components/forms/InternshipsForm";

const STEPS = [PersonalForm, SummaryForm, EducationForm, ExperienceForm, ProjectsForm, SkillsForm, CertificatesForm, LanguagesForm, AchievementsForm, InterestsForm, ReferencesForm, InternshipsForm];

export default function App() {
  const [step, setStep] = useState(0);
  const { resume, update, engine } = useResume();
  const Form = STEPS[step];
  return (
    <div className="app">
      <Navbar step={step} onStep={setStep} />
      <main className="workspace">
        <Form data={resume} onChange={update} />
        <Preview resume={engine.compose(resume)} />
      </main>
    </div>
  );
}
