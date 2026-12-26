import { Link } from 'react-router-dom'
export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="HOSPITAL — Home" className="group flex items-center">
      <span className={`font-display leading-none ${light ? 'text-white' : 'text-teal-deep'}`}>
        <span className="block text-[1.15rem] font-extrabold tracking-[0.14em]">HOSPITAL</span>
      </span>
    </Link>
  )
}
