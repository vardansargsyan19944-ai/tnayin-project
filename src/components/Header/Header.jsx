import { NavLink } from "react-router"


export default function Header() {
    return (
        <div className="w-full bg-[grey]">
            <ul className="flex justify-around list-none m-0 p-0">

                <NavLink
                    to="./"
                    className={({ isActive }) =>
                        isActive
                            ? "no-underline text-[25px] p-[25px] block text-[pink]"
                            : "no-underline text-[25px] p-[25px] block text-[brown] hover:bg-[pink] hover:text-black"
                    }
                >
                    <li>Home</li>
                </NavLink>

                <NavLink
                    to="./AboutPage"
                    className={({ isActive }) =>
                        isActive
                            ? "no-underline text-[25px] p-[25px] block text-[pink]"
                            : "no-underline text-[25px] p-[25px] block text-[brown] hover:bg-[pink] hover:text-black"
                    }
                >
                    <li>Aboute</li>
                </NavLink>

                <NavLink
                    to="./Contact"
                    className={({ isActive }) =>
                        isActive
                            ? "no-underline text-[25px] p-[25px] block text-[pink]"
                            : "no-underline text-[25px] p-[25px] block text-[brown] hover:bg-[pink] hover:text-black"
                    }
                >
                    <li>Contact</li>
                </NavLink>

                <NavLink
                    to="./Weather"
                    className={({ isActive }) =>
                        isActive
                            ? "no-underline text-[25px] p-[25px] block text-[pink]"
                            : "no-underline text-[25px] p-[25px] block text-[brown] hover:bg-[pink] hover:text-black"
                    }
                >
                    <li>Wheather</li>
                </NavLink>

                <NavLink
                    to="./Register"
                    className={({ isActive }) =>
                        isActive
                            ? "no-underline text-[25px] p-[25px] block text-[pink]"
                            : "no-underline text-[25px] p-[25px] block text-[brown] hover:bg-[pink] hover:text-black"
                    }
                >
                    <li>Register</li>
                </NavLink>

            </ul>
        </div>
    )
} 