import Topbar from "../component/LandingPage/Topbar"
import Navbar from "../component/LandingPage/Navbar"
import Ajakan from "../component/LandingPage/Ajakan"
import Trending from "../component/LandingPage/Trending"
import Sport from "../component/LandingPage/Sport"
import GoWild from "../component/LandingPage/GoWild"
import Footer from "../component/LandingPage/Footer"


export default function LandingPage () {
    return (
        <>
        <Topbar/>
        <Navbar/>
        <Ajakan/> 
        <Trending/>
        <Sport/>
        <GoWild/>
        <Footer/>
        </>
    )
}