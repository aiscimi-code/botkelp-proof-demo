import Link from 'next/link';

const LINKS = [
  { href: '#components', label: 'Components' },
  { href: 'https://www.botkelp.com/mcp?utm_source=demo&utm_medium=proof&utm_campaign=launch-dec', label: 'MCP' },
];

export function Navbar() {
  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-[#d8d5ca] bg-[#f7f5ef]/95 px-6 py-4 backdrop-blur">
      <span className="flex items-center gap-2 text-lg font-semibold">
        LaunchKit
        <span className="rounded-full bg-[#e3e8dc] px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#3f5a3a]">
          BotKelp demo
        </span>
      </span>
      <ul className="flex gap-5">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-[#4b5548] hover:text-[#1a211c]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
