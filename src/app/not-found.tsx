import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-header">
      <h1>Wrong turn</h1>
      <p>This page doesn’t exist, or it has moved.</p>
      <p>
        <Link href="/" className="link">
          Back to the start line
        </Link>
      </p>
    </header>
  );
}
