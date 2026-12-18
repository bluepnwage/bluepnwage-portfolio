import Link from "next/link";
import "./lab.css";

const ROOMS = [
  {
    href: "/lab/wrapped",
    name: "Wrapped studies",
    blurb: "Thirteen liquid studies with sliders."
  },
  {
    href: "/lab/studio",
    name: "Studio plates",
    blurb: "Rooms for a 404 screen and a now-playing screen."
  }
];

export function Index({ displayClass }: { displayClass: string }) {
  return (
    <div className={`lab ${displayClass}`}>
      <div className="lab-inner lab-inner--index">
        <header className="lab-header">
          <h1>Lab</h1>
          <p>
            <Link href="/">Home</Link>
          </p>
        </header>
        <ul className="lab-rooms">
          {ROOMS.map((room) => (
            <li key={room.href}>
              <Link href={room.href} className="lab-room">
                <strong>{room.name}</strong>
                <small>{room.blurb}</small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
