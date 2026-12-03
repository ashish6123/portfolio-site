import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <h1>Nothing here.</h1>
      <p>
        That page does not exist. Try the <Link href="/">home page</Link> instead.
      </p>
    </div>
  );
}
