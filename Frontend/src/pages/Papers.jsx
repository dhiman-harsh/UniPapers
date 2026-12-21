import { useEffect, useState } from "react"
import Spinner from "../components/Spinner"
import PaperCard from "../components/PaperCard"
import { Link, useSearchParams } from "react-router-dom"

const Papers = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const program = searchParams.get('program')
    const course = searchParams.get('course')
    console.log(program, course)

    const [data, setData] = useState(null)
    const [papers, setPapers] = useState(null)
    useEffect(() => {
        (async () => {
            try {
                let res = null
                if (program && course) {
                    res = await fetch(`${import.meta.env.VITE_API_URL}/paper?program=${program}&course=${course}`)
                } else if (program) {
                    res = await fetch(`${import.meta.env.VITE_API_URL}/paper?program=${program}`)
                } else if (course) {
                    res = await fetch(`${import.meta.env.VITE_API_URL}/paper?course=${course}`)
                } else {
                    res = await fetch(`${import.meta.env.VITE_API_URL}/paper`)
                }

                const data = await res.json()
                setData(data)
                setPapers(data.papers)
            } catch (err) {
                console.error(err.message)
            }
        })()
    }, [])

    return (
        <div className="mx-4 lg:mx-15 flex flex-col gap-4 flex-1">
            <h1 className="font-semibold text-3xl">Papers</h1>
            {data ?
                <div className="flex flex-col flex-1">
                    {data.success ?
                        <div className="gap-4 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
                            <PaperCard title="Computer Networks" program="BCA" course="other" semester="5" year="2026" linkTo="/papers/paper123" />
                            <PaperCard title="Logical Organization of computer" program="BCA" course="other" semester="1" year="2024" linkTo="/papers/paper123" />
                            <PaperCard title="Indian Polity - I" program="BCA" course="MDC" semester="1" year="2024" linkTo="/papers/paper123" />
                            {papers?.map((paper, idx) => {
                                return (
                                    // <PaperCard paperId={paper._id} subjectName={paper.subjectName} program={paper.program} semester={paper.semester} course={paper.course} year={paper.year} createdBy={paper.uploadedBy} key={idx} />
                                    <PaperCard title={subjectName} program={paper.program} course={paper.course} semester={paper.semester} year={paper.year} linkTo={`/papers/${paper._id}`} />
                                )
                            })}
                        </div> :
                        <div className="flex flex-col gap-4 justify-center items-center flex-1">
                            <div className="text-3xl mb-3 md:mb-4 lg:text-4xl lg:mb-6 font-medium">No papers available</div>
                            <Link to="/papers/upload">
                                <button className="rounded-md bg-blue-600 text-white font-medium px-6 py-2">Upload Papers</button>
                            </Link>
                            <Link to="/">
                                <button className="rounded-md bg-neutral-300 text-black font-medium px-6 py-2">Go back to Home</button>
                            </Link>
                        </div>}
                </div> :
                <div className="flex justify-center items-center flex-1">
                    <Spinner />
                </div>}
        </div>
    )
}

export default Papers

{/* <div className="gap-4 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
                    {papers?.map((paper, idx) => {
                        return (
                            <PaperCard paperId={paper._id} subjectName={paper.subjectName} program={paper.program} semester={paper.semester} course={paper.course} year={paper.year} createdBy={paper.createdBy} key={idx} />
                        )
                    })}
                </div> */}