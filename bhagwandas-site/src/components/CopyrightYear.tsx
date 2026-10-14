export default function CopyrightYear() {
  // Server rendering includes the year in the initial static HTML.
  return <span>{new Date().getFullYear()}</span>;
}
