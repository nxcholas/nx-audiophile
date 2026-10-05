import Button from "./components/Button";

function NotFound() {
  return (
    <div className="nx-container flex flex-col items-center gap-6 py-30 text-center lg:py-40">
      <p className="nx-overline text-primary">404</p>
      <h1 className="nx-h2">Page not found</h1>
      <p className="max-w-111 text-nx-neutral-black/50">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button variant="primary" href="/" className="mt-2">
        Back to home
      </Button>
    </div>
  );
}

export default NotFound;
