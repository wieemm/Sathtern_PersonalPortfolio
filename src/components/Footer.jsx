export default function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Wiam TALBAOUI. All rights reserved.
        </p>

        <p className="text-sm text-muted-foreground">
          Designed & built with React.
        </p>

      </div>
    </footer>
  );
}