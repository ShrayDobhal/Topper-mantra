import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import Stats from '../components/Stats.jsx'
import WhySection from '../components/WhySection.jsx'
import Journey from '../components/Journey.jsx'
import Mentors from '../components/Mentors.jsx'
import Community from '../components/Community.jsx'
import Hackathons from '../components/Hackathons.jsx'
import Programs from '../components/Programs.jsx'
import JoinCTA from '../components/JoinCTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <WhySection />
      <Journey />
      <Mentors />
      <Community />
      <Hackathons />
      <Programs />
      <JoinCTA />
    </>
  )
}
