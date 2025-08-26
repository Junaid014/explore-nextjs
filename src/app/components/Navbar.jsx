import Link from "next/link";

export default function Navbar(){
    return (
        <div>
        <li className="flex items-center justify-between">
            <Link href='/'>
            <ul>Home</ul>
            </Link>
            <Link href='/about'>
             <ul>About</ul>
            </Link>
            <Link href='/services'>
             <ul>Services</ul>
            </Link>
              
             
             
        </li>
        </div>
    );
}