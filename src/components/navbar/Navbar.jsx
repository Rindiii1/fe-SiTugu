import { Link } from "react-router"
import { Icons } from "../../assets/icons/Icons"

export const Navbar = () => {
    return (
        <div>
            <div>
                <h1>Aplikasi Gue</h1>
            </div>
            <nav>
                <Link>
                    <Icons.HomeIcon />
                </Link>
            </nav>
        </div>
    )
}