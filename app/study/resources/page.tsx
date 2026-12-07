import Resources from "./resources";
import MarkRead from "../mark-read";

export const metadata = { title: "Resources · Product Gym" };

export default function ResourcesPage() {
  return (
    <>
      <p className="small"><a href="/study" className="muted">Back to Study</a></p>
      <h1>Resources</h1>
      <p className="lead muted">Books, newsletters, podcasts, talks, practice tools and people to follow. Tick each one as you go.</p>
      <Resources />
      <div className="row" style={{ marginTop: 8 }}><MarkRead id="resources" /></div>
    </>
  );
}
