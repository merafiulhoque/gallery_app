import axios from 'axios'
import ImageCard from './components/ImageCard'
import { useEffect, useState } from 'react'
import {ChevronsRight, ChevronsLeft} from "lucide-react"

const App = () => {

    const [data, setData] = useState([])
    const [page, setPage] = useState(1)
    const [pages,setPages] = useState([])
    const [activePage, setActivePage] = useState(1)
    
    const msg = <h3 className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading....</h3>
    useEffect(() => {
        
        (async function getData() {
        setData([])
        const {data} = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=20`)
        setData(data)
        page > 1 ? setPages([page-1,page,page+1]) : setPages([page, page+1, page+2])
        setActivePage(page)
    })()
    },[page])

  return (
<>
{
    data.length === 0 ?
    <div className='w-full h-screen bg-slate-800 text-3xl text-white'>
        {msg}
    </div>:
    <div className='w-full min-h-screen bg-gray-400 p-10 flex flex-col'>
        <div className='grid grid-cols-4 mx-auto gap-2 lg:grid-cols-4  md:grid-cols-2 sm:grid-cols-1 shrink-0'>
            {
            data.map((imageItem,index) => {
                return <div key={index}>
                    <ImageCard image={imageItem}/>
                </div>
            } )
            }
        </div>
        <div className='flex gap-5 bottom-5 mx-auto mt-5 h-20 items-center'>
            <button className='bg-yellow-400 text-md font-semibold px-4 py-3 rounded-lg' 
            onClick={() => {page > 1 ? setPage(page - 1): setPage(page) }}
            ><ChevronsLeft />
            </button>
            
            {pages.map((p,index) => {
                return (
                    <div key={index}>
                        <button className={`bg-yellow-400 w-12 h-12 text-l font-semibold rounded-full
                        ${activePage+1 === p ? "bg-blue-500" : "bg-gray-400"}
                        `}
                        onClick={() => {setPage(p);
                            console.log(`Active page : ${activePage}`)
                            console.log(`p : ${p}`)
                            console.log(typeof activePage, typeof p)

                        }}
                        >{p}</button>
                    </div>
                )
            })}
            

            <button className='bg-yellow-400 text-md font-semibold px-4 py-3 rounded-lg' 
            onClick={()=> {setPage(page + 1)}}><ChevronsRight /></button>
        </div>
    </div>
    
}
</>
  )
}

export default App