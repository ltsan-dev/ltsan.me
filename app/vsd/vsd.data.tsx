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
    caption: "A zine that informs VSCode users about the value tension and tradeoffs between learning and efficiency.",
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
      type: "Proactive",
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
    result_text: "Using all of the methods together, armed me with enough takeaways to design an artifact. I designed a Zine, informing anyone who uses VSCode about the value tension and tradeoffs between learning and efficiency. Since this is a value tension and wicked problem, it wouldn't be my decision as a designer to choose between Efficiency and Learning. Thus, I chose to only inform people to my best ability. For the web version, use the Previous and Next buttons, the left and right keys, or dragging with the mouse to toggle between pages"
  },

  2: {
    title: "Google News: Honesty vs Attention",
    images: [news1, news2, news3],
    display: "gallery",
    caption:
      "A card paper prototype of a browser extension for the Google News page. simplifying news to the outlet, topic, tags, and a sentiment bar. Hovering over the card shows the headline. Readers are given choice of information- supporting honesty and courtesy.",
    conceptual: {
      label: "Stakeholder Analysis",
      text: (
        <p>
          I chose Google News because I think news can be very polarizing these days.{" "}
          In this conceptual investigation, I used the method <em>Stakeholder Analysis</em> to find my direct and indirect stakeholders.{" "}
          My direct stakeholders include news readers, news outlets, Google and my indirect stakeholders include people being reported on and politicians. I created the following table:
        </p>
      ),
      stakeholders: [
        { stakeholder: "(Direct) News readers", harms: "Emotional news, misinformation, biased information", benefits: "Being informed quickly, different news outlets" },
        { stakeholder: "(Direct) News outlets", harms: "Time spent signing up for Google Publishing", benefits: "Reach more people, more ad revenue" },
        { stakeholder: "(Direct) Google", harms: "Less users if misinformation drives them away", benefits: "People like their site, more users, more ad revenue" },
        { stakeholder: "(Indirect) People being reported on", harms: "Misrepresentation, biased representation", benefits: "More reach about their story" },
        { stakeholder: "(Indirect) Politicians", harms: "Misrepresentation, biased representation", benefits: "More reach about their story" },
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
      values: (
        <>
          <div className={vsdCSS.values}>
            <p>Project-Supported Values: Visual, Quality</p>
            <p>Designer Values: Truth, Empathy, Understanding</p>
            <p>Stakeholder Values: Honesty, Courtesy, Being informed, Profit, Attention/Clicks</p>
          </div>
          <p className={vsdCSS.valuesConclusion}>
            The values of <strong>Honesty</strong> and <strong>Courtesy</strong> for readers and <strong>Truth</strong> from the designer (me) conflict with the news outlets&apos; value of <strong>Attention/Clicks/Profit</strong>.{" "}
            News outlets vastly benefit from negative news that generates more clicks and revenue, while this hurts truthful information that shows honesty and courtesy for readers.{" "}
            It is difficult to balance both values, so this a value tension.
          </p>
        </>
      ),
    },
    technical: {
      type: "Retroactive/Proactive",
      label: "Value-oriented mock-up, prototype, or field deployment",
      text: (
        <p>
          Because this is a value tension, I decided to prioritize readers' values of Honesy and Courtesy over the news outlet's value of Attention. To do this, I conducted a technical investigation with the <strong>Value-oriented prototype</strong> method. This led me to a redesign prototype of Google News, with a major focus on honesty and courtesy. My design is a card paper prototype that goes over the news page (which would be implemented as a browser extension). For each news page, it shows only 4 features: the news outlet, the topic, the tags, and the sentiment bar. The sentiment bar is a scale that shows the reader whether the page is more negative (aggressive language, drama, bad news, etc.) or positive (happy language, good news, etc.). My thinking was that this information should be enough for a reader to decide if they want to read the news article or not, creating honesty. It also emphasizes courtesy where instead of a headline "making" you click, it's up to you. The other feature (in the second picture) shows a page when you hover over it. It simply shows the headline of the article, so you can decide if you want to really read it or not. Again, emphasizing courtesy with choice. Also, I didn't do any research on values, I just assumed the values. This is fine for a prototype, but features like the sentiment bar and tags should be researched and reiterated on to confirm values.
          It also emphasizes courtesy: instead of a headline &quot;making&quot; you click, it&apos;s up to you. The other feature (in the second picture) is a page shown when you hover over a card. It simply shows the headline of the article, so you can decide if you really want to read it. Again, this emphasizes courtesy through choice. 
        </p>
      ),
    },
    result_text:
      "I approached the design as a browser extension. That way, you could use the Google News page like normal, but the redesign would edit the page itself, making things seamless. " +
      "I didn't do any research on values, I just assumed them. This is fine for a prototype, but features like the sentiment bar and tags should be researched and iterated on to confirm the values. From left to right: original Google News page, Re-design, Re-design when hovering over page.",
  },
  3: {
    title: "Trash Can; 2040",
    images: [env],
    display: "single",
    caption:
      "A self-sufficient, solar-powered bin that sorts trash into recycle, trash, or yard waste. Each bin has features such as crushers or shredders, and the bins pull out from the back on wheels with carrying straps.",
    conceptual: {
      label: "Value Scenario",
      text: (
        <>
        <p>
          In the conceptual investigation, I used the method <em>Value Scenario</em> to imagine how a technology could affect values in the future.{" "}
          My design takes on the technology of trash, recycle, and yard waste bins. It is set in 2040, where components are probably cheap and solar technology is powerful enough to sustain a self-sufficient product. The value scenario is as follows (I had a bit of fun writing it):
        </p>
        <p className={vsdCSS.quote}>
          "The year is 2040. AI cars are prevelant in cities, and robot agents are common. But, America still has a huge problem with Environmental Sustainability. Millions of recycling and yard waste are being shoved into landfills because we are consuming too much- too much food, too much electronics, too much everything. One day, Jermaine is out shopping with his family at Southcenter Mall. It was around lunch time, and he was thinking of getting food at the food court. But, his family is very controlling- and wants pizza because "It's pizza time!", they say. So he orders a pizza from his favorite pizza place and gets it delivered to his house by an AI delivery robot. His family enjoys it, and he does as well since they paid for it. But when they were all done with their food- the family pushed Jermaine to drive them back home ASAP to check a the AI dog, seeing that he was going crazy on the security camera. The problem was- they still had the Pizza Box and needed to throw it away quickly. With his family pushing him, he ran to the trash can. But was stopped by his own indecision- "which bin should I throw this pizza box in?" He knew it was either recyle or yard waste, since it's a cardbox box. He tried to throw the box in the recycle since he was in a hurry, but it was full. "Damn!" he yelled. And then he just threw it in the trash. He ran back to his family who was yelling at him to drive them urgently to their rampaging AI dog.
        </p>
        <p><strong>Implications</strong></p>
        <ul>
          <li><strong>Stakeholders:</strong> America, Recycling Corporations, Regular People, The Environment</li>
          <li><strong>Pervasiveness:</strong> More waste from overconsumption</li>
          <li><strong>Time:</strong> Future scenario</li>
          <li><strong>Systemic Effects:</strong> Harm to the environment; Less care for environment; New entertainment technology prioritized over environment</li>
        </ul>
        </>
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
            <p>Project-Supported Values: Visual, Quality</p>
            <p>Designer Values: Environmental Sustainability, Hope, Empathy</p>
            <p>Stakeholder Values: Environmental Sustainability, Cost, Convenience</p>
          </div>
          <p className={vsdCSS.valuesConclusion}>
            There is a value tension between the <strong>Environemntal Sustainability</strong> and <strong>Convenience</strong>. The environment and recycling companies can&apos;t try to keep the environment clean using recylcing. But people might value convenience over the environment, and fail to put things in the right bins. Which I as a person completely understand- but there lies a problem with the system, and a big value tension. People have to fight between the values of Convenience and Environemntal Sustainability when throwing away trash. 
          </p>
        </>
      ),
    },
    technical: {
      type: "Proactive",
      label: "Value-oriented mock-up, prototype, or field deployment",
      text: (
        <p>
        For the technical investigation, I used the <strong>value-oriented prototype</strong> method. This design was made with value tension of Convenience vs Environmental Sustainability in mind. My prototype solves the value tension by making it convenient for people (just throw it on the belt) while still protecting the environment by sorting the trash automatically. It also targets key values of Recycling Companies such as Cost, by speeding up the recycling process (shredding, crushing, no more manual sorting) and doing this technology in 2040 when components are cheap. This supports environmental sustainability at a nation-wide scale, and would help Jermaine a lot in his value scenario.
        </p>
      ),
    },
    result_text:
      "My design takes on the technology of trash, recycle and yard waste bins. It features an electronic sorting system that classifies any items you put on the conveyor belt and puts them into the specific bins of recycle, trash and yard waste. Each bin has a specific feature that helps speed up the recycling process, such as a crusher for cans or shredder for pizza boxes. The bins pull out from the back with wheels and straps to carry them easily. The whole technology is self-sufficient with solar panels on the top of it. This is done in 2040, where components are probably cheap and solar technology is powerful enough to sustain this technology.",
  },
};