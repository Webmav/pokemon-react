import { useState, useEffect } from 'react';

export default function PokemonFetch() {
    const [inputName, setInputName] = useState("")
    const [pokemonName, setPokemonName] = useState("");
    const [pokemonType, setPokemonType] = useState("");
    const [pokemonAttacks, setPokemonAttacks] = useState("");

    const [imageMain, setImageMain] = useState(null)
    const [imageOne, setImageOne] = useState(null)
    const [imageTwo, setImageTwo] = useState(null)
    const [imageThree, setImageThree] = useState(null)

    const [imageOneClass, setImageOneClass] = useState("border-3 border-[rgb(25,40,73)]")
    const [imageTwoClass, setImageTwoClass] = useState("")
    const [imageThreeClass, setImageThreeClass] = useState("")

//To perform function on clicking enter
    function EnterClicked(event) {
        if(event.key == "Enter") {
            fetchData();
        }
    }

//For initial screening of a pokemon
    useEffect(() => {
        fetchData()
    },[])

//Function to fetch data
    async function fetchData()  {
        const inputName = document.getElementById('inputName').value;

        //This is to transform input text to format supported in api 
            let input = inputName.split(" ")
                .map((word) => word.toLowerCase())
                .join("-")
        
        setInputName(input)

        let url = `https://pokeapi.co/api/v2/pokemon/${input}`;

        {(inputName == "") ? url = `https://pokeapi.co/api/v2/pokemon/rayquaza-mega` : url }

        const response = await fetch(url)
        .then(response => response.json())
        .then((data) => {
            setImageMain(data.sprites.front_default)
            setImageOne(data.sprites.front_default)
            setImageTwo(data.sprites.back_default)
            setImageThree(data.sprites.front_shiny)

            //This four line below is what's in the pokemon name and others but in one line, thats all.
                // let name = data.name;
                // name = name.split("-")
                //     .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) 
                //     .join(" ")

            setPokemonName(data.name.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" "))
            setPokemonAttacks(data.moves[0].move.name.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" "))

            //This is below line.
                // let type = data.types[0].type.name
                // type = type.charAt(0).toUpperCase() + type.slice(1)

            setPokemonType(data.types[0].type.name.charAt(0).toUpperCase() + data.types[0].type.name.slice(1))
        })
        .catch((error) => { console.error (error); })
    }

//Function for downloading images
    async function downloadImg() {
        try { 
            const imgUrl = imageMain;

            const res = await fetch(imgUrl);
            const blob = await res.blob();
            const blobUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = `${pokemonName}.svg`
            link.click();

            URL.revokeObjectURL(blob)
        } catch(error) {
            console.error("Could not download image : ", error)

            try {                 
                const res = await fetch(imageThree);
                const blob = await res.blob();
                const blobUrl = URL.createObjectURL(blob);
    
                const link = document.createElement("a")
                link.href = blobUrl;
                link.download = `${pokemonName}-shiny.svg`
                link.click();
    
                URL.revokeObjectURL(blob)
            } catch(error) {
                console.error("Could not download shiny image : ", error)
                return
            }
        }
    }

    return(
        <div className='my-[12px] md:my-[30px]'>
            <div id="div" className='flex max-md:flex-col md:gap-[10px] justify-center items-center'>
                <input 
                    type="text" 
                    placeholder="Try 'Raichu mega x' "  
                    id="inputName" 
                    className='min-h-[45px] md:min-h-[50px] w-full md:w-[412.5px] my-[10px] px-4 py-1 border-2 border-[rgb(25,40,73)] rounded-[10px] bg-white font-medium' 
                    onKeyDown={EnterClicked}
                />
                <button onClick={fetchData} className='bg-[rgb(25,40,73)] font-medium text-white rounded-[10px] w-full md:w-[100px] h-[50px] px-2 py-1 hover:bg-[rgb(18,30,55)] active:bg-[rgb(18,30,55)]' >Search</button>  
            </div>
            
            <div className="flex max-md:flex-col gap-[22.5px] md:gap-[50px] md:gap-[30px] justify-self-center mt-[25px] md:mt-[17.5px] mb-[10px] md:mb-[51px] items-center bg-white w-[360px] md:w-[880px] h-[750px] md:h-[455px] rounded-[25px] md:px-[27.5px] max-md:py-[15px] shadow-[0rem_0rem_0.5rem_0rem_gray]">
                <div className='w-[325px] md:w-[400px] h-[325px] md:h-[400px] bg-radial from-white to-blue-200 rounded-[17.5px]'>
                    <img
                        src={imageMain}
                        alt=''
                        className='w-[100%] h-[100%] p-[10px]'
                    />
                </div>
                
                <div className='max-md:w-full max-md:px-[17px] min-h-[375px] md:min-h-[400px] grid'>
                    <div>
                        <p id='pokemonName' className='text-[32px] md:text-[38px] text-[rgb(25,40,73)] font-bold'> {pokemonName} </p>
                        
                        <p id='pokemonType' className='bg-green-700 text-white w-[85px] text-center rounded-[17.5px] px-4 py-1 mt-2 ' > {pokemonType} </p>
                    </div>

                    <div className='mt-[15px]'>
                        <h1 className='text-[14px] font-bold'>Attack</h1>
                        <p id='pokemonAttacks' className='mt-[6px] bg-blue-200 text-[rgb(25,40,73)] w-[150px] font-normal text-center rounded-[17.5px] px-3 py-0.5'> {pokemonAttacks} </p>
                    </div>

                    <div className="flex flex-col max-md:items-start mt-[10px]">
                        <h1 className='text-[14px] font-bold'>Other Looks</h1>
                        
                        <div className="flex min-h-[100px] min-w-[100px] justify-self-center max-md:justify-center gap-[15px] mt-[10px]">
                            <img
                                src={imageOne}
                                alt=""
                                className={`h-[75px] md:h-[100px] w-[75-px] md:w-[100px] p-[5px] bg-radial from-white to-blue-200 rounded-[17.5px] ${imageOneClass}`}
                                onClick={() => {
                                    setImageMain(imageOne)
                                    setImageOneClass("border-3 border-[rgb(25,40,73)]")
                                    setImageTwoClass("")
                                    setImageThreeClass("")
                                }}
                            />
                        
                            <img
                                src={imageTwo}
                                alt=""
                                className={`h-[75px] md:h-[100px] w-[75-px] md:w-[100px] p-[5px] bg-radial from-white to-blue-200 rounded-[17.5px] ${imageTwoClass}`}
                                onClick={() => {
                                    setImageMain(imageTwo)
                                    setImageOneClass("")
                                    setImageTwoClass("border-3 border-[rgb(25,40,73)]")
                                    setImageThreeClass("")
                                }}
                            />
                            <img
                                src={imageThree}
                                alt=""
                                className={`h-[75px] md:h-[100px] w-[75-px] md:w-[100px] p-[5px] bg-radial from-white to-blue-200 rounded-[17.5px] ${imageThreeClass}`}
                                onClick={() => {
                                    setImageMain(imageThree)
                                    setImageOneClass("")
                                    setImageTwoClass("")
                                    setImageThreeClass("border-3 border-[rgb(25,40,73)]")
                                }}
                            />
                        </div>

                        <button
                            className="bg-[rgb(25,40,73)] max-md:w-full md:mt-[15px] text-white font-bold rounded-[12px] px-6 py-3 md:py-2 hover:bg-[rgb(18,30,55)] active:bg-[rgb(18,30,55)]"
                            onClick={downloadImg}
                            >
                            Download image
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}