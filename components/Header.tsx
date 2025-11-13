import Link from 'next/link';
import { useRouter } from 'next/router';

function NavLink({href, children}:{href:string; children:any}){
  const { pathname } = useRouter();
  const active = pathname.startsWith(href);
  return (
    <Link href={href} className="btn" style={{borderRadius:14, padding:'.5rem 1rem', background: active? '#1f1f23' : undefined}}>
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner container" style={{paddingLeft:0,paddingRight:0}}>
        <div className="brand">Success <span className="accent">Tutoring</span> <span className="accent" style={{fontWeight:800}}>Portal</span></div>
        <nav className="nav">
          <NavLink href="/feedback">Feedback</NavLink>
          <NavLink href="/print">Print</NavLink>
          <NavLink href="/logout">Logout</NavLink>
        </nav>
      </div>
    </header>
  );
}
