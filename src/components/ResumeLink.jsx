import resumeUrl from "../../assets/resume.pdf?url";

export default function ResumeLink({ className, children, label }) {
  return (
    <a className={className} href={resumeUrl} aria-label={label} download="Ali_Muhammad_Saeed_Resume.pdf">
      {children}
    </a>
  );
}
