import type { Project } from "./vsd.types";
import zine1 from "../../public/images/vsd/1.jpg";
import zine2 from "../../public/images/vsd/2.jpg";
import zine3 from "../../public/images/vsd/3.jpg";
import zine4 from "../../public/images/vsd/4.jpg";
import zine5 from "../../public/images/vsd/5.jpg";
import zine6 from "../../public/images/vsd/6.jpg";
import news1 from "../../public/images/vsd/news1.jpg";
import news2 from "../../public/images/vsd/news2.jpg";
import news3 from "../../public/images/vsd/news3.jpg";
import env from "../../public/images/vsd/env.jpg";
import vsdCSS from '@/app/ui/vsd.module.css';

export const projects: Record<number, Project> = {
  1: {
    title: "VSCode, Human Values, and AI",
    images: [zine1, zine2, zine3, zine4, zine5, zine6],
    display: "zine",
    caption: "A zine that informs VSCode users about the value tension and tradeoffs between learning and efficiency. Since this is a wicked problem, it isn't my place as a designer to choose between the two values, so the zine informs people to the best of my ability.",
    conceptual: {
      label: "Stakeholder Analysis",
      text: (
        <p>
          In the conceptual investigation, we use the method <em>Stakeholder Analysis</em> to find two groups of stakeholders: indirect and direct.{" "}
          Indirect stakeholders are people who do not directly use the app (in this case VSCode) but are affected by it, while direct stakeholders are those who will use the app (VSCode).{" "}
          I wrote down as many stakeholders as I could, then added the harms and benefits for each stakeholder. I created the following table:
        </p>
      ), 
      stakeholders: [
        { stakeholder: "(Direct) Hobby Programmers", harms: "Less learning and understanding", benefits: "Faster programming, less knowledge needed" },
        { stakeholder: "(Direct) Student Programmers", harms: "Less learning and understanding", benefits: "Faster programming" },
        { stakeholder: "(Direct) Employee Developers/Engineers", harms: "Less learning and understanding", benefits: "Quicker output (if it’s a benefit for the employee)" },
        { stakeholder: "(Direct) Microsoft", harms: "Cost of developing features", benefits: "More users on VSCode, more profit from paid AI tiers" },
        { stakeholder: "(Direct) Companies that develop software", harms: "Risky code", benefits: "Faster output, saves money" },
        { stakeholder: "(Indirect) Users of apps", harms: "Increased possibility of bugs, vibe coded apps", benefits: "Faster features, apps and software being developed" },
        { stakeholder: "(Indirect) Security teams", harms: "Increased possibility of security threats and bugs", benefits: "Cleaner documentation / code quality standards written w AI" },
      ],
    },
    empirical: {
      label: "Value Source Analysis",
      text: (
        <p>
          Following the conceptual investigation and stakeholder analysis, I used empirical investigation to build upon the stakeholder table that I recorded.{" "}
          To facilitate the empirical investigation, I used the method <em>Value Source Analysis</em>. This method covers what values each stakeholder has, noting any value tensions.{" "}
          Values are bucketed in terms of Project-Supported Values (what values the project has), Designer Values (what values I have as the designer) and Stakeholder Values (values of the stakeholders).{" "}
          Using this method resulted in these values and conclusion:
        </p>
      ),
      values: (<>
        <div className={vsdCSS.values}>
          <p>Project-Supported Values: Visual, Quality</p>
          <p>Designer Values: Learning, Understanding, Empathy</p>
          <p>Stakeholder Values: Learning, Efficiency, Cost, Reliability</p>
        </div>
        <p className={vsdCSS.valuesConclusion}>
          The value of <strong>Empathy</strong> towards the stakeholders, creates a conflict between stakeholder values <strong>Learning</strong> and <strong>Efficiency</strong>.
          When it comes to students, employees, or hobbiests- they have to choose between efficiency and learning- they can't have both. This is a wicked problem!
        </p>
        </>
      )
    },
    technical: {
      type: "Retroactive",
      label: "Technical Teardown",
      text: (
        <p>
          The <em>Technical Teardown</em> method breaks down the technology into features, and how those feature support or hinder stakeholder values.{" "}
          In my case, the features in VSCode's AI include AI in-line generation and AI prompting generation. Stakeholder values include the previous list: Learning, Efficiency, Cost, Reliability. {" "}
          My findings further reinforce the <strong>value tension</strong> or wicked problem between the values of <strong>Efficiency</strong> and <strong>Learning</strong>. Using this method resulted in this table:
        </p>
      ),
    features: [
      { feature: "AI In-line generation", supports: "Efficiency, Cost", hinders: "Learning, Understanding" },
      { feature: "AI prompting generation", supports: "Efficiency, Cost", hinders: "Learning, Understanding" },
    ],
    },
    result_text: "Using all of the methods together, armed me with enough takeaways to design an artifact. I designed a Zine, informing anyone who uses VSCode about the " +
            "value tension and tradeoffs between learning and efficiency. Since this is a value tension and wicked problem, it wouldn't be my decision as a designer to choose between" +
            "Efficiency and Learning. Thus, I chose to only inform people to my best ability."
  },

  2: {
    title: "Google News: Honesty vs Attention",
    images: [news1, news2, news3],
    display: "gallery",
    caption:
      "A card paper prototype that sits over the Google News page. Each card shows only the news outlet, topic, tags, and a sentiment bar, so readers can decide whether to read an article, which supports honesty. Hovering over a card shows just the headline (second picture), so the choice is always up to the reader, which supports courtesy. The design is meant to work as a browser extension that edits the page itself.",
    conceptual: {
      label: "Stakeholder Analysis",
      text: (
        <p>
          I chose Google News because I value being informed, but I also value honesty and courtesy.{" "}
          In the conceptual investigation, I used the method <em>Stakeholder Analysis</em> to find my direct and indirect stakeholders.{" "}
          My direct stakeholders are news readers, and my indirect stakeholders are the news outlets. I created the following table:
        </p>
      ),
      stakeholders: [
        { stakeholder: "(Direct) News readers", harms: "Negative news hurts honesty and courtesy", benefits: "Being informed" },
        { stakeholder: "(Indirect) News outlets", harms: "Less attention/clicks if honesty and courtesy are prioritized", benefits: "Negative news generates more clicks and more revenue" },
      ],
    },
    empirical: {
      label: "Value Source Analysis",
      text: (
        <p>
          Following the stakeholder analysis, I used the method <em>Value Source Analysis</em> to cover the values each stakeholder has and any value tensions.{" "}
          Using this method resulted in these values and conclusion:
        </p>
      ),
      values: (
        <>
          <div className={vsdCSS.values}>
            <p>Designer Values: Being informed, Honesty, Courtesy</p>
            <p>Stakeholder Values (news readers): Honesty, Courtesy, Being informed</p>
            <p>Stakeholder Values (news outlets): Attention/Clicks</p>
          </div>
          <p className={vsdCSS.valuesConclusion}>
            The values of <strong>Honesty</strong> and <strong>Courtesy</strong> for readers conflict with the news outlets&apos; value of <strong>Attention</strong>.{" "}
            News outlets vastly benefit from negative news that generates more clicks and revenue, while this hurts honesty and courtesy for readers.{" "}
            It is difficult to balance both values, so this is a wicked problem.
          </p>
        </>
      ),
    },
    technical: {
      type: "Retroactive",
      label: "Value-oriented mock-up, prototype, or field deployment",
      text: (
        <p>
          Because this is a wicked problem, I decided to design with a <strong>Design Trade-Off</strong> in mind: losing the news outlets&apos; value of attention in favor of the readers&apos; honesty and courtesy.{" "}
          This led me to a redesign of Google News for my technical investigation, with a major focus on honesty and courtesy.{" "}
          My design is a card paper prototype that goes over the news page. For each news page, it shows only 4 features: the news outlet, the topic, the tags, and the sentiment bar.{" "}
          The sentiment bar is a scale that shows the reader whether the page is more negative (aggressive language, drama, bad news, etc.) or positive (happy language, good news, etc.).{" "}
          My thinking was that this information should be enough for a reader to decide if they want to read the article, creating honesty.{" "}
          It also emphasizes courtesy: instead of a headline &quot;making&quot; you click, it&apos;s up to you.{" "}
          The other feature (in the second picture) is a page shown when you hover over a card. It simply shows the headline of the article, so you can decide if you really want to read it. Again, this emphasizes courtesy through choice.
        </p>
      ),
    },
    result_text:
      "I also approached the design as a browser extension. That way, you could use the Google News page like normal, but the redesign would edit the page itself, making things seamless. " +
      "I didn't do any research on values, I just assumed them. This is fine for a prototype, but features like the sentiment bar and tags should be researched and iterated on to confirm the values.",
  },
  3: {
    title: "Trash Can; 2040",
    images: [env],
    display: "single",
    caption:
      "A self-sufficient, solar-powered bin that sorts anything placed on its conveyor belt into recycle, trash, or yard waste. Each bin has a feature that speeds up recycling, such as a can crusher or a pizza box shredder, and the bins pull out from the back on wheels with carrying straps.",
    conceptual: {
      label: "Value Scenario",
      text: (
        <p>
          In the conceptual investigation, I used the method <em>Value Scenario</em> to imagine how a technology could affect values in the future.{" "}
          My design takes on the technology of trash, recycle, and yard waste bins, set in 2040, where components are probably cheap and solar technology is powerful enough to sustain a self-sufficient product.{" "}
          The scenario is an electronic sorting bin that classifies any item you put on its conveyor belt and sorts it into recycle, trash, or yard waste.
        </p>
      ),
    },
    empirical: {
      label: "Value Source Analysis",
      text: (
        <p>
          Following the value scenario, I used the method <em>Value Source Analysis</em> to look at the values involved and any value tensions.{" "}
          Using this method resulted in this conclusion:
        </p>
      ),
      values: (
        <>
          <div className={vsdCSS.values}>
            <p>Designer Values: Environmental Sustainability, Convenience</p>
            <p>Stakeholder Values (the environment and recycling companies): Environmental Sustainability, Efficiency</p>
            <p>Stakeholder Values (people): Convenience</p>
          </div>
          <p className={vsdCSS.valuesConclusion}>
            There is a value tension between <strong>the environment and recycling companies</strong> and <strong>people</strong>.{" "}
            The environment and recycling companies can&apos;t keep up with our amounts of trash, but people can be lazy, don&apos;t know enough, are in a rush, or just don&apos;t care enough about the environment to put things in the right bins.
          </p>
        </>
      ),
    },
    technical: {
      type: "Proactive",
      label: "Value-oriented mock-up, prototype, or field deployment",
      text: (
        <p>
          I designed this technology with the value tension in mind.{" "}
          It features an electronic sorting system that classifies any item you put on the conveyor belt and puts it into the specific bin: recycle, trash, or yard waste.{" "}
          Each bin has a feature that speeds up the recycling process, such as a crusher for cans or a shredder for pizza boxes.{" "}
          The bins pull out from the back with wheels and straps so they are easy to carry.{" "}
          The whole technology is self-sufficient, with solar panels on top.
        </p>
      ),
    },
    result_text:
      "This design solves the value tension by making it convenient for people (just throw it on the belt) and by speeding up the recycling process for companies (shredding, crushing, no more manual sorting). " +
      "This supports environmental sustainability by speeding up the recycling process for our trash at a nation-wide scale.",
  },
};