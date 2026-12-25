import { FaTools } from 'react-icons/fa'
import { MdConstruction } from 'react-icons/md'
export default function NotFoundPage() {
    return(
        <div className="flex flex-col justify-center items-center min-h-[700px] md:min-h-[655px]">
            <MdConstruction  className='h-[125px] md:h-[150px] w-[125px] md:w-[150px] ' />
            <h1 className='text-[rgb(25,40,73)] text-center text-[18px] md:text-[24px] font-bold '>Page under construction</h1>
        </div>
    )
}