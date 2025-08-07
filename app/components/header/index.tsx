import Image from "next/image";
import Link from "next/link"


const NAV_ITEMS = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Projects',
    href: '/projects'
  }
]

export const Header = () => {
  return(
    <header>
      <div className="container">
        <Link href="/">
        <Image
          width={58}
          height={49}
          src="/images/logo.svg"
          alt="Logo CB Dev"
        />
        </Link>
        <nav>
          {NAV_ITEMS.map(item => (

          ))}
        </nav>
      </div>
    </header>
  )
}