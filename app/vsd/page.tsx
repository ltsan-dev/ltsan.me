import vsdCSS from '@/app/ui/vsd.module.css';
import clsx from 'clsx';
import Link from 'next/link';


export default function Page() {
  return <>
  <div className={clsx(vsdCSS.mainContent)}>
    <h1>Value Sensitive Design</h1>
    <div className={vsdCSS.introduction}>
      <h2>Introduction</h2>
      <p>
        Over the course of 3 months, I practiced Value Sensitive Design principles, theories and methods.
        One of the main theoretical constructs is the Tripartite Methodology: showing that Conceptual, 
        Empirical, and Technical Investigations build off of one each other to build a good product. 
      </p>
      <ul className="list-disc pl-6">
        <li>Conceptual Investigations focus on exploring values, solidifying concrete values related to the project,
        and taking a look at the people involved with the project.</li>
        <li>Empirical Investigations investigate how stakeholders relate to the technology: values, 
        tensions, priorities, etc. </li>
        <li>Technical Investigations researches the technology itself as a unit of analysis: how does the technology affect
        human values? Usually done in two approaches- a retrospective analysis (looking at a past technology), or prospective analysis (looking at a future technology)</li>
      </ul>
      <p className={vsdCSS.selectText}>To explain my work with VSD methods, principles, and the Tripartite Methodology, dive into my portfolio:</p>
      <Link className={vsdCSS.portfolioButton} href="/vsd/portfolio">
        Portfolio
      </Link>
    </div>
  </div>
  </>
}