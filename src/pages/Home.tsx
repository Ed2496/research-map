import Nav from '../components/Nav'
import Hero from '../sections/Hero'
import Marquee from '../sections/Marquee'
import Layers from '../sections/Layers'
import Threads from '../sections/Threads'
import Finale from '../sections/Finale'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Layers />
        <Threads />
        <Finale />
      </main>
      <Footer />
    </div>
  )
}
