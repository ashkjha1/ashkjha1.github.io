// The site is now one page. Old addresses stay alive and forward to their section (static export has no redirects).
export default function Forward({ to, name }: { to: string; name: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p>
        {name} moved to the home page. <a href={to} className="underline">Go there</a>.
      </p>
    </>
  );
}
