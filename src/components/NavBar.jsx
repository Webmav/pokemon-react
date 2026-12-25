import { NavLink } from 'react-router-dom';

export default function NavBar() {
    function Clicked( ) {
        alert("Downloading...");
    }

    return(
        <nav className="flex max-md:flex-col bg-[rgb(25,40,73)] gap-[5px] md:gap-[15px] justify-between px-[25px] md:px-[60px] py-[16.5px]">
            <h1 className="text-yellow-300 font-medium text-[22px]">Pokemon Finder</h1>

            <ul id='menu-list' className="flex gap-[22.5px] list-style-none md:mt-[2.5px] text-white font-medium">
                <NavLink to='/'>
                    <li>Home</li>
                </NavLink>
                <NavLink to='/pokemons'>
                    <li>Pokemons</li>
                </NavLink>
                <NavLink to='/images'>
                    <li>Images</li>
                </NavLink>
            </ul>

            {/* <button className='border rounded px-3 py-1 hover:bg-blue-70 max-md:hidden hover:bg-blue-600'>Button</button> */}
        </nav>
    )
}