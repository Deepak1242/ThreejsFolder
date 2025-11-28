
import Navbar from './component/navbar'
import Floating from './component/floating'
import Hero from './component/hero'
import Marquee from "./component/Marquee.jsx"
import Orb from './component/orb.jsx'
import Subscription from './component/sub.jsx'

function App() {
 

  return (
    <div className='flex flex-col overflow-hidden '>
      <div className='flex flex-col h-screen w-screen  justify-between '>
      <div className='h-[20vh] w-screen'>
        <Navbar/>
      </div>

      <div className='flex justify-between  h-[60vh] w-screen '>
        <Floating />
        <Hero />
      </div>
      
      <div className='h-[10vh]'>
        <Marquee/>
      </div>

     
    </div>

    <div className='h-screen w-screen text-amber-50 relative flex '>
    <Subscription/>
      <Orb />
    </div>



    </div>
  )
}

export default App
