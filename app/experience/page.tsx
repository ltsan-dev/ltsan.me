import experienceCSS from '../ui/experience.module.css';

import CardRow from './components/CardRow';

import * as images from "@/public/images/personal";

import Link from 'next/link';

export default function Page() {
  return <div className='main main-tm'>
      <Link className={experienceCSS.link} href="/vsd">Value Sensitive Design </Link>
      <p style={{ margin: 'auto' }} >This is the experience page, WIP.</p>
    </div>

  // idea: a list of courses I've taken over college. Maybe in skill cards: Data Science, Software, Design, etc. and concepts that i'm familiar with. 
  // That would be so dope. Also add LeetCode under Computer Science as a skill or something.

  return <div className='main main-tm'>
      <h1 className={experienceCSS.title}>Career-wise, I've been:</h1>
      <CardRow
        sA="studying" imgA={images.dbzRamen}
        sB="programming" imgB={images.nrtRamen}
        sC="learning" imgC={images.dbzPower}
      />
      <h1 className={experienceCSS.title}>For fun, I've been :</h1>
      <CardRow
        sA="anime" imgA={images.dbzSS}
        sB="gaming" imgB={images.dbzRamen}
        sC="sports" imgC={images.jcoleWh}
      />
      <h1>this the experience</h1>
  </div>
}
