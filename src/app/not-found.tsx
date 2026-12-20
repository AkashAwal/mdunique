import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <p className="text-muted">404</p>
      <h1 className="h-page my-4">Page not found</h1>
      <Link href="/products" className="btn btn-solid mt-4">Browse products</Link>
    </div>
  );
}
