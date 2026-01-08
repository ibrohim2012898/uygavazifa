import { createFileRoute } from '@tanstack/react-router'

import Header from '../components/Header'

import Romponents from '../components/Romponents'
import Why from '@/components/Why'
import { What } from '@/components/What'
import A from '@/components/A'
import { Student } from '@/components/Student'
import You from '@/components/You'
import { Footer } from '@/components/Footer'


export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
      <Header />
<Romponents />
<Why></Why>
<What></What>
<A></A>
<Student></Student>
<You></You>
<Footer></Footer>
    </div>
  )
}
