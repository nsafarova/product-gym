import Glossary from "./glossary";
import MarkRead from "../mark-read";

export const metadata = { title: "PM glossary · Product Gym" };

export default function GlossaryPage() {
  return (
    <>
      <p className="small"><a href="/study" className="muted">Back to Study</a></p>
      <h1>PM glossary</h1>
      <p className="lead muted">Search or filter the key terms interviewers expect you to know.</p>
      <Glossary />
      <div className="row" style={{ marginTop: 24 }}>
        <MarkRead id="glossary" />
      </div>
    </>
  );
}
