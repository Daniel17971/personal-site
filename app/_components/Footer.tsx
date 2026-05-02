export default function Footer() {
  return (
    <footer className="border-t-2 border-neon-indigo py-6 text-center text-sm font-mono text-foreground/60">
      © {new Date().getFullYear()} Daniel Isa
    </footer>
  );
}
