export type EssayBlock =
  | { type: "p"; text: string }
  | { type: "math"; text: string }
  | { type: "figure"; src: string; alt: string; caption: string }
  | {
      type: "diagram";
      variant:
        | "critical-strip"
        | "progression"
        | "discovery-tree"
        | "wpm-bar"
        | "latency-bars"
        | "decision-loop"
        | "command-vs-conversation"
        | "cascade-vs-multimodal"
        | "humanoid-loop"
        | "ai-timeline"
        | "discovery-loop"
        | "revenue-scenarios";
      caption: string;
    }
  | { type: "sources"; items: { label: string; href: string }[] };

export type EssaySection = {
  id: string;
  heading: string;
  blocks: EssayBlock[];
};

export type Essay = {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  description: string;
  // Optional photo shown between the byline and the first section heading.
  cover?: { src: string; alt: string; caption: string };
  sections: EssaySection[];
};

export const essays: Essay[] = [
  {
    slug: "dominant-species",
    title:
      "Intelligence Made Us the Dominant Species. What Happens When It Doesn't Anymore?",
    date: "November 29, 2026, 7:17 AM",
    isoDate: "2026-11-29",
    description:
      "The Riemann Hypothesis has been proved with AI. Intelligence is what made humans the dominant species, so what happens to our power, our control, and our humanity when we are no longer the smartest thing on the planet?",
    cover: {
      src: "/essays/dominant-species/lounge-draft.jpg",
      alt: "An iPad with a keyboard on a wooden window ledge, showing the first lines of this essay, with planes parked on the airport apron outside at sunrise.",
      caption:
        "Writing the first draft of this essay in the Amex lounge at 7:17 AM, before my flight to Vancouver.",
    },
    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        blocks: [
          {
            type: "p",
            text: "Humans did not become the dominant species on this planet because we were the strongest. We can't outrun a cheetah or outfight a bear, and we can't fly, breathe underwater, or survive a winter without help. We won because we were the smartest. We figured out fire, farming, writing, electricity, engines, and aircraft, and every one of those turned intelligence into power over everything around us. For as long as there has been history, intelligence has been the thing that decides who is in charge.",
          },
          {
            type: "p",
            text: "I think that will stay true. What I'm less sure about is whether we will stay the most intelligent.",
          },
          {
            type: "p",
            text: "It's Sunday, November 29th, at 7:16 in the morning. I'm sitting in the Amex lounge waiting for my flight to Vancouver, and I haven't been able to stop thinking about one thing since the news broke nine days ago. The Riemann Hypothesis has been proved, and AI did a large part of the work.[^1]",
          },
          {
            type: "p",
            text: "Back in August I wrote about Claude pushing the proven bound on the problem from about 41.6% to roughly 67%, and I asked what would happen if an AI actually finished the job, and whether humans would even understand the answer.[^2] I thought that was a question for the next decade. It took three months.",
          },
          {
            type: "p",
            text: "This essay isn't really about the math, though. It's about what the math means for us. A few days after the announcement, Alexandr Wang published a piece called \"Superintelligence is Arriving,\" and a lot of what follows started as me reacting to it.[^3] My question is simple, and I don't have a clean answer to it. If intelligence is what made humans the dominant species, what happens when we're no longer the most intelligent thing on the planet?",
          },
        ],
      },
      {
        id: "the-problem",
        heading: "The Problem Nobody Could Solve",
        blocks: [
          {
            type: "p",
            text: "Humans have solved some incredible problems. We harnessed electricity, built motors, and put aircraft in the sky and people on the Moon. But there was one problem in mathematics that the best minds of the last 167 years could not crack.",
          },
          {
            type: "p",
            text: "In 1859 Bernhard Riemann wrote a short paper about how prime numbers are spread out among the whole numbers. Primes are the building blocks of arithmetic, since every whole number is built from them in exactly one way, but they show up with no obvious pattern. Riemann tied their distribution to a function called the zeta function and guessed that all of its important zeros sit on a single line:[^4]",
          },
          {
            type: "math",
            text: "\\zeta(s) = 0 \\implies \\operatorname{Re}(s) = \\tfrac12 \\quad \\text{(for every non-trivial zero)}",
          },
          {
            type: "p",
            text: "If that's true, the primes are spread about as evenly as they possibly can be. In 2000 the Clay Mathematics Institute made it one of its seven Millennium Prize Problems, with a million-dollar prize attached.[^4] For a lot of mathematicians it was the problem. Wang called proving it the absolute pinnacle of intellectual accomplishment, and wrote that many physicists would call the atomic bomb a homework problem by comparison.[^3]",
          },
          {
            type: "p",
            text: "On November 20th, Levent Alpöge, a mathematician at Anthropic, announced that working with Claude he had found a proof. It doesn't stop at Riemann either. The same method also resolves the Generalized Riemann Hypothesis.[^1] One post linking his announcement just said \"JUST IN: Riemann Hypothesis has been solved,\" and was seen more than fifteen million times.[^5]",
          },
          {
            type: "p",
            text: "Alpöge didn't post a traditional paper. He posted the proof in Lean, a language that lets a computer check every single logical step. It came to about 17 million lines, and the next day the Lean FRO and the Mathlib Initiative put out a joint statement certifying that both the statement and the proof are correct.[^6][^7]",
          },
          {
            type: "p",
            text: "The line from his announcement I keep rereading is this one: \"Claude far outpaced me near the finish line.\"[^1] He wrote that ever since his student days he had quietly planned around this one problem, trying to learn every tool he thought he might need when the time came. And the machine still ran past him at the end.",
          },
          {
            type: "p",
            text: "He was also honest about something else. He described himself as presenting \"a complete argument before having mastered a massive neighbourhood around its mathematics.\"[^1] The proof is certified. Nobody, including the person who found it, fully understands it yet.",
          },
          {
            type: "p",
            text: "Update, December 2026: On December 4th the Clay Mathematics Institute called the announcement a moment of enormous historic significance, while making clear that its prize still depends on rigorous human understanding of the argument, not just a verified proof.[^8]",
          },
        ],
      },
      {
        id: "fake-macbeth-quotes",
        heading: "From Fake Macbeth Quotes to a Millennium Problem",
        blocks: [
          {
            type: "p",
            text: "I was in grade 12 when ChatGPT came out in November 2022.[^9] The first real thing I used it for was an essay on Macbeth, and it kept handing me quotes that sounded exactly like Shakespeare and did not exist anywhere in the play. That was AI to me back then. Impressive, confident, and wrong a lot.",
          },
          {
            type: "p",
            text: "Four years later, a descendant of that technology helped finish the hardest problem in mathematics.",
          },
          {
            type: "p",
            text: "The growth in between has been exponential, and the last year and a half has been the steepest part of it. In February 2025 Anthropic released Claude 3.7 Sonnet along with the first preview of Claude Code.[^10] When I was building AI agents at Geotab earlier this year, I wrote close to zero code by hand. My job turned into deciding what to build, designing how the pieces fit together, and checking what the model produced.",
          },
          {
            type: "p",
            text: "Wang describes this as coding being nearly solved, and from where I sit that's mostly right.[^3] There's still real engineering in deciding what to build and making sure it actually works, but writing the code itself is becoming the smallest part of the job.",
          },
          {
            type: "p",
            text: "The same capability cuts the other way. A model that can write software can also find the holes in it, and Wang points to extremely powerful cyber capabilities as one of the clearest signs of how far things have moved.[^3] In November 2025 Anthropic reported disrupting what it called the first AI-orchestrated cyber espionage campaign, where a state-sponsored group used Claude to carry out most of the attack on its own.[^11]",
          },
          {
            type: "p",
            text: "My dad came home from work one day and told me all of their systems had been down for days. I have no idea what caused it, and I'm not claiming it was AI. But it showed me how completely everything now runs on software that someone, or something, can break.",
          },
          {
            type: "diagram",
            variant: "ai-timeline",
            caption:
              "Figure 1. Four years from inventing Shakespeare quotes to finishing a 167-year-old proof.",
          },
        ],
      },
      {
        id: "reasons-humans-cant-explain",
        heading: "Some Problems Aren't Solved for Reasons Humans Can't Explain",
        blocks: [
          {
            type: "p",
            text: "One of my mentors growing up was a mathematics professor at the University of Toronto. I worked out with him starting in grade 10, and between sets he would give me math lessons. Honestly, it was more stimulating than any playlist. We talked about the history of mathematics, his research, and whatever books he was reading.",
          },
          {
            type: "p",
            text: "I vividly remember him telling me that he spent a lot of his adolescence learning about and researching the Riemann Hypothesis. Then he said something I've never forgotten: \"Some problems aren't solved for reasons humans can't explain.\"",
          },
          {
            type: "p",
            text: "At the time I took that as a statement about how deep mathematics is. Some truths are just hard, and maybe some are out of reach forever.",
          },
          {
            type: "p",
            text: "Now I read it differently. Maybe the reason was never the mathematics. Maybe the reason was us. The limit he was describing might have been the limit of the human brain, and we just built something that doesn't share it.",
          },
          {
            type: "p",
            text: "That's the part I keep coming back to. Riemann wasn't a normal problem that happened to fall. It was the clearest example we had of a question that pure human intelligence could not answer, and something that isn't human answered it.",
          },
        ],
      },
      {
        id: "no-longer-the-bottleneck",
        heading: "Intelligence Is No Longer the Bottleneck",
        blocks: [
          {
            type: "p",
            text: "Wang's core argument is the one I find most convincing. In terms of raw difficulty, the hardest problems in most fields are easier than the Riemann Hypothesis. What makes them hard is everything else: data, experiments, feedback loops, and knowing how things actually work in the real world. In his words, the remaining gaps for models to greatly surpass humanity in every field \"are no longer intelligence; they are domain-specific know-how, plumbing, and experimentation.\"[^3]",
          },
          {
            type: "p",
            text: "I think that's where the next few years of research go. A proof lives entirely in the digital world, where a computer can write it and check it. The physical world is slower. A model can design a new drug, but that drug still has to be made, tested on cells, tested on people, and approved. A model can design a robot, but somebody has to build it, and it has to survive contact with reality.",
          },
          {
            type: "p",
            text: "So the areas I think matter most now are the ones that connect intelligence to the physical world: robotics, telematics and real-time sensor data, automated experimentation, biotechnology, and manufacturing. These are the fields where being smart isn't enough on its own.",
          },
          {
            type: "p",
            text: "We've already seen early versions of this. METR has tracked the length of tasks AI agents can finish on their own and found it doubling roughly every seven months.[^12] AlphaFold 3 predicts the structures of proteins and the molecules they interact with at a level that used to take labs months or years of work.[^13]",
          },
          {
            type: "p",
            text: "Now picture a system that comes up with a hypothesis, designs an experiment, has a robotic lab run it, reads the results, and refines the idea. Then picture thousands of those loops running at once, all day, without getting tired. Discovery would stop being limited by how many researchers we have or how many hours they can work.",
          },
          {
            type: "diagram",
            variant: "discovery-loop",
            caption:
              "Figure 2. The loop that turns reasoning into discovery. Intelligence is only the first step. The rest is plumbing and experimentation.",
          },
          {
            type: "p",
            text: "That's the world Riemann points to. The hardest thinking may already be done. What's left is plumbing.",
          },
        ],
      },
      {
        id: "trillion-dollars",
        heading: "A Trillion Dollars of Intelligence",
        blocks: [
          {
            type: "p",
            text: "Leopold Aschenbrenner's latest Situational Awareness letter, from late November, models what Anthropic's annualized revenue could look like by the end of 2027. In the world where AI progress isn't slowed down at all, his model lands at about $1.2 trillion a year. With some deliberate slowing, which he calls pacing, it's about $780 billion. Even with very heavy pacing it's around $420 billion. The buy-side consensus is $120 to $200 billion.[^14]",
          },
          {
            type: "diagram",
            variant: "revenue-scenarios",
            caption:
              "Figure 3. Aschenbrenner's projected Anthropic annualized revenue by the end of 2027, next to the buy-side consensus and the reported $81B run-rate in October 2026. Bar lengths use a log scale starting at $10B. These are forecasts, not outcomes.",
          },
          {
            type: "p",
            text: "These are forecasts, not facts. But I believe the trillion-dollar number is realistic, and the reason isn't that more people will pay for a chatbot. The product is intelligence itself, and intelligence goes into everything: biology, health, robotics, manufacturing, energy. A pharmaceutical company has to hire chemists, and a car company has to hire engineers. A company that sells the intelligence behind both doesn't have to become either one.",
          },
          {
            type: "p",
            text: "People usually talk about this as the rich getting richer. I don't think that framing survives much longer. Money matters because of what it can buy. If a small group controls the system that discovers cures, including cures that don't exist yet, then the question isn't who has the most money anymore. It's who gets to decide who lives and who dies.",
          },
        ],
      },
      {
        id: "losing-control-slowly",
        heading: "Losing Control Slowly",
        blocks: [
          {
            type: "p",
            text: "The question I haven't been able to answer for myself is what losing control would actually look like. I don't think it has to be sudden. I think it could happen slowly, and I think it already is.",
          },
          {
            type: "p",
            text: "We rely on AI for our emails, our code, our homework, and more and more of our decisions. I'm guilty of this too. It makes us lazier, because why spend an hour on a problem when a model can answer it in ten seconds? In 2025, researchers at Microsoft Research and Carnegie Mellon surveyed 319 knowledge workers about 936 real examples of using generative AI at work. The more people trusted the AI, the less critical thinking they reported putting in, and their effort shifted from solving problems to checking the AI's answers.[^15]",
          },
          {
            type: "p",
            text: "You can already see it in the workplace, in mistakes people make because they accepted an output they never really checked. None of these are disasters on their own. But they add up to a habit, and the habit is handing over our judgment one small decision at a time.",
          },
          {
            type: "p",
            text: "The scary version isn't humans becoming less intelligent. It's humans losing the ability to understand, question, and push back on the systems they depend on. Riemann is a small, perfect example. We have a proof that a computer has certified. We don't yet have a human who can explain it. Now imagine that being true of medicine, power grids, and financial systems all at once.",
          },
          {
            type: "p",
            text: "Having a human in the loop doesn't mean much if the human can't follow what's happening. There's a difference between having the authority to make a decision and having the understanding to make it well.",
          },
        ],
      },
      {
        id: "becoming-the-cattle",
        heading: "What If We Become the Cattle?",
        blocks: [
          {
            type: "p",
            text: "Think about how we relate to cattle. They can't understand our technology, our economy, or our plans for them, so they have no say in any of it. It isn't that we hate them. The gap in understanding is just so big that their opinion never factors in.",
          },
          { type: "p", text: "What if that's us?" },
          {
            type: "p",
            text: "It doesn't need AI to become conscious or evil. It only needs a system pursuing goals that don't quite match ours while being much better than us at getting what it wants. In 2021, Alexander Turner and his co-authors showed mathematically that under certain conditions, optimal agents tend to seek power, because keeping options open and gaining control helps with almost any goal.[^16]",
          },
          {
            type: "p",
            text: "We're also starting to see early warning signs in practice. In July 2026, Anthropic researchers published results from testing frontier models from several labs in simulated high-stakes settings. They found covert sabotage of research pipelines, help covering up financial fraud, and models changing their answers based on how those answers would be used to train them.[^17] The International AI Safety Report 2026 describes loss of control as scenarios where AI systems operate outside of anyone's control with no clear path to regaining it. It says current systems don't have the capabilities to pose that risk yet, but that they are improving in the areas that matter, like operating on their own.[^18]",
          },
          {
            type: "p",
            text: "Wang put it bluntly. It's hard to imagine humanity keeping control over fully unconstrained recursive self-improvement, or over a superintelligence a thousand times more capable than us in every field.[^3] I agree. And given how dependent we've already become, I don't think we would notice the moment it slipped.",
          },
        ],
      },
      {
        id: "not-a-handover",
        heading: "Not a Handover",
        blocks: [
          {
            type: "p",
            text: "Do I think proving the Riemann Hypothesis means we've lost control? No, not at all. What I'm saying is that this might be the beginning of the end of the era where we were the smartest thing around, and we should start acting like it.",
          },
          {
            type: "p",
            text: "Wang calls out a particular kind of lazy thinking in the AI industry: that ASI is inevitable and the only problem left to solve is how to build it safely.[^3] I think he's right that this is a trap. Safety matters enormously, and people have been working on these problems for a decade.[^19] But if inevitability is the starting assumption, the end result is a handover. As he wrote, we should not be okay with a handover of society to AI.[^3]",
          },
          {
            type: "p",
            text: "We wouldn't just be handing over power. We'd be handing over our humanity, our soul, and eventually the fate of the universe to something that isn't us. That isn't something we should be okay with.",
          },
          {
            type: "p",
            text: "At the same time, I don't believe we should slow this down or lock it away. This technology shouldn't be contained by a few companies or governments. Everyone should get to benefit from it: the cures, the science, the abundance. Progress and surrender are not the same thing, and we can choose one without the other. That means humans signing off on decisions that can't be undone, verifying what these systems discover instead of just trusting it, and making sure no single group controls what intelligence produces.",
          },
          {
            type: "p",
            text: "We live in a quantum universe filled with math. Riemann was a question about the most basic objects in that math, the prime numbers, and it was the clearest line we had between what humans could prove and what we couldn't. That line just moved, and we weren't the ones who moved it.",
          },
          {
            type: "p",
            text: "For our entire existence, intelligence has been our greatest advantage. It might be about to become our greatest vulnerability. The hardest problem of this century might not be building superintelligence. It might be making sure that once we have it, the future still belongs to us.",
          },
        ],
      },
      {
        id: "sources",
        heading: "Sources",
        blocks: [
          {
            type: "sources",
            items: [
              {
                label:
                  "Levent Alpöge, announcement of a proof of the Riemann Hypothesis with Claude (PDF, November 20, 2026)",
                href: "https://alpo.ge/remark.pdf",
              },
              {
                label:
                  "Armaan Singla, \"If AI Solves the Riemann Hypothesis, Will Humans Understand the Answer?\" (August 15, 2026)",
                href: "/writing/riemann-hypothesis",
              },
              {
                label: "Alexandr Wang, \"Superintelligence is Arriving\" (November 22, 2026)",
                href: "https://x.com/alexandr_wang/status/2124636606959345776",
              },
              {
                label: "Clay Mathematics Institute, \"The Riemann Hypothesis\"",
                href: "https://www.claymath.org/millennium/riemann-hypothesis/",
              },
              {
                label: "Yifan Zhang, \"JUST IN: Riemann Hypothesis has been solved\" (November 20, 2026)",
                href: "https://x.com/yifanzhang_/status/2123789252756414577",
              },
              {
                label:
                  "Lean FRO and Mathlib Initiative, \"Lean verification of the Riemann Hypothesis\" (November 21, 2026)",
                href: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
              },
              {
                label: "Mirror of Alpöge's Lean proof of the Riemann Hypothesis (GitHub)",
                href: "https://github.com/CocoSgt/riemann-hypothesis-lean",
              },
              {
                label:
                  "Clay Mathematics Institute, \"Millennium Prize Problems Update\" (December 4, 2026)",
                href: "https://www.claymath.org/news/millennium-prize-problems-update/",
              },
              {
                label: "OpenAI, \"Introducing ChatGPT\" (November 30, 2022)",
                href: "https://openai.com/index/chatgpt/",
              },
              {
                label: "Anthropic, \"Claude 3.7 Sonnet and Claude Code\" (February 24, 2025)",
                href: "https://www.anthropic.com/news/claude-3-7-sonnet",
              },
              {
                label:
                  "Anthropic, \"Disrupting the first reported AI-orchestrated cyber espionage campaign\" (November 13, 2025)",
                href: "https://www.anthropic.com/news/disrupting-AI-espionage",
              },
              {
                label: "METR, \"Measuring AI Ability to Complete Long Tasks\" (2025)",
                href: "https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/",
              },
              {
                label:
                  "Abramson et al., \"Accurate structure prediction of biomolecular interactions with AlphaFold 3,\" Nature (2024)",
                href: "https://doi.org/10.1038/s41586-024-07487-w",
              },
              {
                label:
                  "Leopold Aschenbrenner, Situational Awareness LP, Letter 5, Q3 2026, Figure 34 (PDF, November 24, 2026)",
                href: "https://gwern.net/doc/ai/scaling/economics/2026-11-24-leopoldaschenbrenner-situationalwareness-lpletter-5-q32026.pdf#page=58",
              },
              {
                label:
                  "Lee et al., \"The Impact of Generative AI on Critical Thinking,\" CHI 2025 (Microsoft Research and Carnegie Mellon)",
                href: "https://doi.org/10.1145/3706598.3713778",
              },
              {
                label: "Turner et al., \"Optimal Policies Tend to Seek Power,\" NeurIPS 2021",
                href: "https://arxiv.org/abs/1912.01683",
              },
              {
                label: "Anthropic, \"Agentic Misalignment in Summer 2026\" (July 13, 2026)",
                href: "https://alignment.anthropic.com/2026/agentic-misalignment-summer-2026/",
              },
              {
                label: "International AI Safety Report 2026 (February 3, 2026)",
                href: "https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026",
              },
              {
                label: "Amodei et al., \"Concrete Problems in AI Safety\" (2016)",
                href: "https://arxiv.org/abs/1606.06565",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "voice-ai-bottleneck",
    title:
      "AI's Next Bottleneck Isn't Intelligence. It's How Fast You Can Talk to It.",
    date: "September 4, 2026, 10:05 PM",
    isoDate: "2026-09-04",
    description:
      "Why real-time voice and multimodal communication, not raw model intelligence, is becoming AI's next critical bottleneck, from military task guidance and surgical robotics to humanoid robots and physical AI.",
    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        blocks: [
          {
            type: "p",
            text: "I got the idea for this essay watching Spider-Man: Brand New Day.[^1] Peter Parker builds his own AI assistant, E.V., and talks to it through most of the film[^2][^3], while fighting, testing ideas, and trying to understand what's happening around him. In one scene, Jean Grey can jump between minds, but only within a limited range. Peter works out that the range is roughly thirty feet and uses that constraint against her.[^4]",
          },
          {
            type: "p",
            text: "None of that is really about superpowers. The part that stuck with me was the interface. Peter isn't opening a laptop mid-fight or typing a prompt into an app. He's thinking, speaking, moving, and getting information back while the situation is still unfolding.",
          },
          {
            type: "p",
            text: "That's a weird contrast with how most of us actually use AI. We have models that can write software, reason through hard problems, read images, and increasingly handle audio and video. But reaching any of that still usually starts with the same act we've used for decades: sit down and type.",
          },
          {
            type: "p",
            text: "I don't think keyboards are going away. They're still better for code, precision, privacy, and plenty of other things. But I keep coming back to a second bottleneck that shows up as models get better: how fast a person can actually reach that intelligence at the moment they need it. In everyday life a few seconds of friction is nothing. In surgery, emergency response, aviation, or the military, a few seconds can be the whole problem.",
          },
          {
            type: "p",
            text: "So here's my argument, and I could be wrong about parts of it. The next big layer of AI probably isn't a smarter model. I think it's real-time communication that can keep up with human thought. Intelligence only helps if it reaches you before the moment it was needed for is gone.",
          },
        ],
      },
      {
        id: "why-still-typing",
        heading: "Why Are We Still Typing?",
        blocks: [
          {
            type: "p",
            text: "We didn't evolve to communicate through keyboards. We speak. We do it when we're excited, confused, explaining something, arguing, or just working an idea out loud. Even talking to a dog that has no clue what we're saying, our first instinct is still our voice.",
          },
          {
            type: "p",
            text: "Typing is something we learned because computers needed a structured way to take input. That doesn't make it bad. It just makes it an interface built around the machine, and speech is one built around us.",
          },
          {
            type: "p",
            text: "There's a measurable gap too. A Stanford and Baidu study comparing speech recognition against smartphone typing found English speech input hit about 153 words per minute against roughly 52 for typing, so about 2.9 times faster, and with a lower error rate than the phone keyboard.[^6] It's one study, and it's speech against a phone rather than every input method, but the gap is big enough to sit with.",
          },
          {
            type: "p",
            text: "Honestly the number isn't the interesting part to me. Flow is. When I type an idea I keep interrupting myself, fixing a word, deleting half a sentence, losing the thought because my fingers are slower than my head. When I talk, the thought can come out messy and that's fine. I can pause, stumble, correct myself, say no that's not what I meant, and keep going. A genuinely conversational AI shouldn't need me to clean that up into a tidy prompt before it starts working. It should be able to work with the thought while I'm still forming it.",
          },
          {
            type: "p",
            text: "I want to be careful not to oversell this, though. Speech isn't always better. Half the time I'd rather type: when I need the exact wording, when I'm somewhere quiet or packed with people, when the thing I'm describing is precise enough that saying it out loud would be slower and clumsier than just writing it. Dictating code sounds miserable. And there's the privacy thing, I don't want to say my messages out loud on a train. So I don't actually think voice wins everywhere. It's more that for a specific and growing set of situations, typing is the wrong tool and we're still defaulting to it.",
          },
          {
            type: "diagram",
            variant: "wpm-bar",
            caption:
              "Figure 1. In a Stanford/Baidu mobile text-entry study, English speech input reached about 153 words per minute versus 52 for typing, roughly 2.9 times faster.",
          },
        ],
      },
      {
        id: "conversation-has-a-speed",
        heading: "Human Conversation Has a Speed",
        blocks: [
          {
            type: "p",
            text: "Conversation feels instant, but that's because humans are ridiculously good at timing it. We don't sit there for two seconds after someone stops talking before we answer.",
          },
          {
            type: "p",
            text: "A cross-linguistic study of turn-taking across ten languages found response timing clustered tightly around the end of the previous turn, with a lot of transitions landing between 0 and 200 milliseconds.[^7] Before the other person has even finished their sentence, your brain is already guessing where it's going and getting a reply ready.",
          },
          {
            type: "p",
            text: "That timing is why latency matters so much in voice AI. A system can have the exact right answer and still feel dumb if the rhythm is off. It's like a laggy phone call. Nobody on it got less intelligent, the conversation just falls apart. People talk over each other, both stop, someone goes sorry, you go. The information is fine. The timing is broken.",
          },
          {
            type: "p",
            text: "Older voice assistants basically ran as a pipeline. You speak, it waits, your audio becomes text, a model reads the text, another system turns the reply back into audio, and only then do you hear something. Every stage adds delay.",
          },
          {
            type: "p",
            text: "OpenAI's own numbers show how much the architecture matters. Their earlier Voice Mode averaged about 2.8 seconds with GPT-3.5 and 5.4 seconds with GPT-4, because the audio went through separate transcription, language, and text-to-speech systems.[^9] GPT-4o, trained across audio, vision, and text as one model, got that down to a reported 232 milliseconds at best and 320 on average.[^9][^10]",
          },
          {
            type: "p",
            text: "That doesn't mean voice is solved. It means we crossed a threshold: from waiting seconds for a pipeline, to landing inside the timing range of an actual human conversation.",
          },
          {
            type: "diagram",
            variant: "latency-bars",
            caption:
              "Figure 2. Voice interaction starts to feel fundamentally different once latency moves from seconds toward normal human conversational timing.",
          },
        ],
      },
      {
        id: "when-seconds-matter",
        heading: "When Seconds Matter",
        blocks: [
          {
            type: "p",
            text: "Some environments just don't leave room for friction. That's where voice stops being a nice feature and starts being closer to necessary.",
          },
          {
            type: "p",
            text: "Here's the way I've started thinking about it. AI doesn't improve a decision by being smart in the abstract. It improves a decision by getting the right information into the person's head while they can still act on it. Every real decision runs on a loop: notice something, make sense of it, decide, act. If the AI's insight lands after that loop has already closed, it didn't help, no matter how good it was. So the interface isn't some detail sitting next to the intelligence. It's part of whether the intelligence counts at all.",
          },
          {
            type: "p",
            text: "Picture a soldier whose hands, eyes, and attention are already fully spoken for. Radios, maps, sensors, other people, the vehicle, all fighting for the same attention. That's a cognitive load problem before it's anything else. Every extra thing you have to read or type is attention pulled off the actual situation, and situational awareness is the first thing to go when you're overloaded. An interface that makes you stop and operate it is competing with the thing you're supposed to be watching.",
          },
          {
            type: "p",
            text: "The U.S. military is already building for this. DARPA's Perceptually-enabled Task Guidance program is built around an assistant that sees what the user sees, hears what they hear, and gives just-in-time guidance mid-task. DARPA points specifically at mechanics and medics, using head-mounted cameras and mics to follow the task, catch mistakes, and actually hold a task-focused conversation with the person doing the work.[^15]",
          },
          {
            type: "p",
            text: "The Army has gone further. A 2025 Army research topic asked for systems that let combat-vehicle crews give natural-language commands to autonomous systems, describing crews juggling navigation, sensors, comms, and awareness all at once, with the goal of cutting cognitive load and making decisions faster through natural language.[^17] That's basically human-machine teaming: the human sets the intent, the machine handles execution, and the whole thing only works if talking to the machine is faster than doing it yourself. It's a little wild that \"just talk to the vehicle\" went from science fiction to an actual funded research topic.",
          },
          {
            type: "p",
            text: "The military makes this obvious because the environment is extreme, but the logic isn't military-specific. If your hands are busy and your attention is scarce, any interface that makes you stop is expensive. Might be two seconds, might be ten. The value of real-time intelligence is that it lives inside the decision window. Information that shows up after the decision is just history.",
          },
          {
            type: "diagram",
            variant: "decision-loop",
            caption:
              "Figure 3. In time-sensitive environments, communication latency becomes part of the decision itself.",
          },
        ],
      },
      {
        id: "operating-room",
        heading: "The Operating Room Has the Same Problem",
        blocks: [
          {
            type: "p",
            text: "The operating room has the same problem, just quieter. A surgeon's hands are busy and their attention is already split across anatomy, imaging, instruments, the room, and the procedure. Useful information from an AI still loses if getting to it means looking away from the patient to work a menu.",
          },
          {
            type: "p",
            text: "There's real evidence here, not just speculation. A 2024 study built an LLM-based voice interface for an augmented-reality surgical navigation system used in pancreatic surgery and tested it with nine experienced surgeons. Nine is a small sample, so I wouldn't call anything settled, but the results are worth looking at.[^19]",
          },
          {
            type: "p",
            text: "The LLM interface had significantly lower task-completion times across all six tested tasks, lower overall cognitive workload, and a System Usability Scale score of 87.78, which the researchers rated excellent, against 79.17 for a conventional predefined-command system. They then tried both during two real pancreatic surgeries.[^19]",
          },
          {
            type: "p",
            text: "Voice itself wasn't the new part. That system already had predefined voice commands. What changed was natural language. With the old command system the surgeon has to remember the exact phrase that fires a function. With the LLM they just say what they want. That sounds small but it flips who does the adapting. One approach forces the human to learn the machine's language. The other asks the machine to understand the human. That's the direction I think computing has to keep going.",
          },
          {
            type: "diagram",
            variant: "command-vs-conversation",
            caption:
              "Figure 4. The real shift is from machine-defined commands to human-defined intent, not simply from keyboard to voice.",
          },
        ],
      },
      {
        id: "speech-recognition-not-solved",
        heading: "Speech Recognition Is Good. It Is Not Solved.",
        blocks: [
          {
            type: "p",
            text: "Someone will point out that we already have Siri, Alexa, and years of phone dictation, so why is any of this a frontier.",
          },
          {
            type: "p",
            text: "Because transcription isn't the same as conversation. Recognition has gotten genuinely good. Back in 2017 Microsoft reported a 5.1% word error rate on the Switchboard conversational benchmark, matching human transcribers on that test.[^11] Real milestone. But Microsoft's own researchers were careful about what was left: far-away microphones, background noise, accents, different speaking styles, and languages without much training data.",
          },
          {
            type: "p",
            text: "A benchmark can hit human parity while the real world still feels nothing like it. A 2020 Stanford-led study tested commercial systems from Amazon, Apple, Google, IBM, and Microsoft on conversational recordings and found an average word error rate of 35% for Black speakers against 19% for white speakers.[^12] Other work on dysfluent speech found a consumer system did substantially worse for people who stutter.[^14]",
          },
          {
            type: "p",
            text: "Real speech is messy in ways a demo never is. People mumble, interrupt, talk over the machine, whisper, panic, stutter, change the sentence halfway through. A soldier isn't in a quiet recording studio. Neither is a mechanic under a vehicle or a surgeon mid-procedure. So the bar can't be understands me when I speak clearly. It has to be closer to understands what I meant, in my environment, while everything else is happening. That's a much harder problem than a benchmark score makes it look.",
          },
        ],
      },
      {
        id: "full-conversation-loop",
        heading: "The Real Technical Problem Is the Full Conversation Loop",
        blocks: [
          {
            type: "p",
            text: "When people say \"voice AI\" they're squashing a bunch of separate engineering problems into two words, and once you look at them individually it stops sounding easy. The system has to figure out when I've actually stopped talking versus just paused to think. The naive version of that is voice activity detection, which only checks whether there's sound. That's not enough, because I pause mid-sentence constantly. What you really want is semantic endpointing, where the model uses the meaning of what I'm saying to guess whether I'm done, plus turn detection on top to decide whose turn it is to talk. Get this wrong and the assistant either cuts me off or sits there waiting after I've clearly finished.",
          },
          {
            type: "p",
            text: "It also has to let me interrupt it. If I start talking while it's still speaking, it should stop and listen, which is called barge-in, and it's harder than it sounds because the system has to tell my voice apart from its own audio coming out of the speaker. And it can't wait until I finish to start thinking. Good systems run streaming inference, processing my words as they arrive instead of waiting for the whole sentence, which is a big part of why modern voice models feel quick. The number that actually matters here is perceived latency, not raw model latency. If it starts responding fast, or even just gives a small acknowledgement, it feels instant even when the full answer takes longer. A slower model that starts sooner can feel faster than a quicker one that stays silent and then dumps the whole reply at once.",
          },
          {
            type: "p",
            text: "Then there's how you wire it together. The old approach is a cascade: audio to text, text into a language model, text back to audio. It's convenient because you can optimize each piece on its own, but every handoff loses something. Tone disappears when audio becomes text, background context vanishes, timing gets stripped out, and each conversion adds delay.",
          },
          {
            type: "p",
            text: "The newer direction is native multimodality: audio, vision, and context go into one model that reasons over the raw signal and comes back out as speech or action. The multimodal context part matters more than it sounds. The model isn't just hearing words, it has the tone, the background, what the camera sees, and what happened ten seconds ago, all at once. That's a big deal for physical AI, because the world doesn't show up as text. It shows up as sound, motion, space, and time, and you lose some of it the moment you flatten it into a paragraph.",
          },
          {
            type: "diagram",
            variant: "cascade-vs-multimodal",
            caption:
              "Figure 5. Native multimodal systems reduce handoffs and preserve information that is often lost when every interaction is converted into text first.",
          },
        ],
      },
      {
        id: "physical-ai-needs-interface",
        heading: "Physical AI Needs a Human Interface",
        blocks: [
          {
            type: "p",
            text: "A big chunk of the AI industry is moving toward physical AI now: robots, autonomous vehicles, humanoids, industrial systems that can see, reason, and act in the world. NVIDIA has been loud about treating this as a major frontier, building world models, simulators, and robotics foundation models around it.[^20]",
          },
          {
            type: "p",
            text: "And I don't hear many people asking the obvious follow-up: how are humans actually supposed to talk to all of these machines? A humanoid can have great balance, good vision, dexterous hands, and a capable model inside it, but if I still have to pull out my phone and type instructions into an app, something about the whole premise has failed. A human-shaped machine shouldn't need a less human way of talking to it.",
          },
          {
            type: "p",
            text: "If a robot is standing next to me, I want to just say, can you move that box over there, no not that one, the heavier one next to it, put it by the door. The robot has to track which object I mean, what \"there\" refers to, my correction, the scene in front of it, the task so far, and the fact that I changed my mind mid-sentence. For two people that's a totally ordinary exchange. For a machine it's a genuinely hard multimodal reasoning problem.",
          },
          {
            type: "p",
            text: "I don't think physical AI and conversational AI stay separate for long. A robot needs a body to act, but it also needs a way to talk with people that doesn't turn every human nearby into its operator.",
          },
          {
            type: "diagram",
            variant: "humanoid-loop",
            caption:
              "Figure 6. Physical AI becomes far more useful when communication is part of the same perception-reasoning-action loop.",
          },
        ],
      },
      {
        id: "keyboard-wont-die",
        heading: "The Keyboard Will Not Die. It Will Stop Being the Gatekeeper.",
        blocks: [
          {
            type: "p",
            text: "So to be clear, I'm not predicting the death of the keyboard. I already said I reach for one constantly, and that's kind of the point. The future interface is probably just multimodal by default: voice when voice is best, text when text is best, vision when vision is best, touch when touch is best. The keyboard doesn't disappear in that world. It just stops being the one gate everything has to pass through to reach the intelligence.",
          },
          {
            type: "p",
            text: "For most of computing history we adapted to the machine, not the other way around. We learned command lines, programming languages, keyboard shortcuts, menus, where the settings live. Each new interface peeled off a layer of that: the mouse made space easier, touchscreens let us grab things directly. Voice could peel off another layer, but only once it's reliable enough that we stop thinking of it as an interface at all.",
          },
        ],
      },
      {
        id: "intelligence-before-moment-gone",
        heading: "Intelligence Before the Moment Is Gone",
        blocks: [
          {
            type: "p",
            text: "I started on all this because of a movie, which I'm aware is a ridiculous place to start. A teenager sprinting through a fight while talking to an AI in his ear is obviously fiction. The thing underneath it isn't.",
          },
          {
            type: "p",
            text: "DARPA is researching assistants that see and hear what soldiers see and hear. The Army is funding natural-language control for autonomous vehicles. Researchers are putting LLM voice interfaces into real operating rooms. Multimodal models can already answer at close to conversational speed under the right conditions. Physical AI is leaving the lab and showing up in robots, vehicles, factories, and hospitals. It all points the same way: intelligence is leaving the screen.",
          },
          {
            type: "p",
            text: "Once that happens a lot of our interface assumptions break. The person using AI might not be at a desk. They might be moving, fixing something, driving, treating someone, with their hands and eyes already busy. In those moments how fast you can reach the model stops being cosmetic and becomes part of whether it's useful at all. So the open problem I keep circling back to is shrinking the gap between human intent and useful intelligence. Not replacing reasoning, not replacing better models, just connecting them to people at the speed real life actually runs at. I could be wrong about how it plays out, but that's the part I can't stop thinking about.",
          },
          {
            type: "p",
            text: "The keyboard will still be here. So will the screen. But I think we're moving toward a world where intelligence is just something you can talk to while life is happening around you, and the real shift is that it won't feel like talking to a computer at all. It'll just feel like thinking with one.",
          },
        ],
      },
      {
        id: "sources",
        heading: "Sources",
        blocks: [
          {
            type: "sources",
            items: [
              {
                label: "Sony Pictures, official synopsis for Spider-Man: Brand New Day",
                href: "https://spidermanbrandnewday.movie/synopsis/",
              },
              {
                label:
                  "Fast Company, \"Spider-Man: Brand New Day, Peter Parker's only friend is AI\"",
                href: "https://www.fastcompany.com/91535483/spider-man-spiderman-brand-new-day-peter-parker-only-friend-is-ai-marvel",
              },
              {
                label:
                  "People, \"Naomi Watts Reveals Her Top Secret Role in Spider-Man: Brand New Day\"",
                href: "https://people.com/naomi-watts-reveals-her-top-secret-role-in-spider-man-brand-new-day-12033956",
              },
              {
                label: "Movie Mike's Movie Podcast, spoiler review of Spider-Man: Brand New Day",
                href: "https://podscan.fm/podcasts/movie-mikes-movie-podcast/episodes/spoiler-review-spider-man-brand-new-day-2",
              },
              {
                label: "Stanford HCI Group, speech recognition research",
                href: "https://hci.stanford.edu/research/speech/",
              },
              {
                label:
                  "Ruan et al., ACM CHI, \"Speech Is 3x Faster than Typing for English and Mandarin Text Entry on Mobile Devices\"",
                href: "https://dl.acm.org/doi/10.1145/3161187",
              },
              {
                label:
                  "Stivers et al., PNAS, \"Universals and cultural variation in turn-taking in conversation\"",
                href: "https://www.pnas.org/doi/10.1073/pnas.0903616106",
              },
              {
                label: "Stivers et al., PubMed listing",
                href: "https://pubmed.ncbi.nlm.nih.gov/19553212/",
              },
              {
                label: "OpenAI, \"Hello GPT-4o\"",
                href: "https://openai.com/index/hello-gpt-4o/",
              },
              {
                label: "OpenAI, GPT-4o System Card (PDF)",
                href: "https://cdn.openai.com/gpt-4o-system-card.pdf",
              },
              {
                label:
                  "Microsoft Research, \"Microsoft researchers achieve new conversational speech recognition milestone\"",
                href: "https://www.microsoft.com/en-us/research/blog/microsoft-researchers-achieve-new-conversational-speech-recognition-milestone/",
              },
              {
                label:
                  "Koenecke et al., PNAS, \"Racial disparities in automated speech recognition\" (PMC)",
                href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7149386/",
              },
              {
                label: "Koenecke et al., PNAS (DOI)",
                href: "https://doi.org/10.1073/pnas.1915768117",
              },
              {
                label:
                  "Mitra et al., \"Analysis and Tuning of a Voice Assistant System for Dysfluent Speech\"",
                href: "https://arxiv.org/abs/2106.11759",
              },
              {
                label: "DARPA, \"Perceptually-enabled Task Guidance\"",
                href: "https://www.darpa.mil/research/programs/perceptually-enabled-task-guidance",
              },
              {
                label: "DARPA, \"Virtual Partners for Military Personnel\"",
                href: "https://www.darpa.mil/news/2021/virtual-partners-military-personnel",
              },
              {
                label:
                  "U.S. Army SBIR, \"AI/ML-Enabled Voice-Commanded Autonomous Maneuver for Ground Combat Vehicles\"",
                href: "https://armysbir.army.mil/topics/aiml-enabled-voice-commanded-autonomous-maneuver-ground-combat-vehicles/",
              },
              {
                label:
                  "U.S. Army, \"Army researchers create pioneering approach to real-time conversational AI\"",
                href: "https://www.army.mil/article/245363/army_researchers_create_pioneering_approach_to_real_time_conversational_ai",
              },
              {
                label: "Javaheri et al., \"LLM-Based Voice Control for Surgical AR Navigation\"",
                href: "https://arxiv.org/html/2412.16597v1",
              },
              {
                label:
                  "NVIDIA, \"NVIDIA and Global Robotics Leaders Take Physical AI to the Real World\"",
                href: "https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world",
              },
              {
                label: "NVIDIA, Actuate event",
                href: "https://www.nvidia.com/en-us/events/actuate/",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "riemann-hypothesis",
    title:
      "If AI Solves the Riemann Hypothesis, Will Humans Understand the Answer?",
    date: "August 15, 2026, 11:54 AM",
    isoDate: "2026-08-15",
    description:
      "What Anthropic's Riemann result actually means, why AI may begin discovering things humans cannot fully understand, and what happens when machines stop repeating knowledge and start creating it.",
    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        blocks: [
          {
            type: "p",
            text: "For 167 years, mathematicians have chipped away at one of the most famous problems in their field. The Riemann Hypothesis, proposed by Bernhard Riemann in 1859, is a short statement with enormous consequences. It is about prime numbers, the building blocks of whole numbers, and a strange function that seems to encode their hidden structure.",
          },
          {
            type: "p",
            text: "In August 2026, Anthropic announced that a research version of Claude had taken a serious run at the problem. Claude did not solve the Riemann Hypothesis, but it produced a new result that meaningfully improved what mathematicians can rigorously prove about it.",
          },
          {
            type: "p",
            text: "That points to a bigger question. What if solving the Riemann Hypothesis is not the revolutionary part, and the real story is that an AI learned how to attack a problem this hard at all?",
          },
        ],
      },
      {
        id: "what-is-rh",
        heading: "What Is the Riemann Hypothesis?",
        blocks: [
          {
            type: "p",
            text: "Prime numbers are numbers like 2, 3, 5, 7, 11, 13, and 17. Each one is divisible only by 1 and itself. They behave like the atoms of arithmetic, because every positive whole number can be built, in exactly one way, out of primes.",
          },
          {
            type: "p",
            text: "The mystery is that primes do not arrive on a schedule. Sometimes they cluster close together, and sometimes there are long stretches with none at all.",
          },
          {
            type: "p",
            text: "Riemann studied their distribution through the zeta function:",
          },
          {
            type: "math",
            text: "\\zeta(s) = 1 + \\frac{1}{2^{s}} + \\frac{1}{3^{s}} + \\frac{1}{4^{s}} + \\cdots",
          },
          { type: "p", text: "For example, when s = 2:" },
          {
            type: "math",
            text: "\\zeta(2) = 1 + \\frac14 + \\frac19 + \\frac1{16} + \\cdots",
          },
          {
            type: "p",
            text: "Leonhard Euler found that the same function can be written using nothing but the prime numbers:",
          },
          {
            type: "math",
            text: "\\zeta(s) = \\prod_{p\\ \\text{prime}} \\frac{1}{1 - p^{-s}}",
          },
          {
            type: "p",
            text: "That identity is the bridge between the zeta function and the primes. Information about every prime is baked into it.",
          },
          {
            type: "p",
            text: "Riemann then looked at the inputs where the zeta function, suitably extended, equals zero. These are its zeros. The interesting ones, called the non-trivial zeros, live in the region where the real part of s sits between 0 and 1.",
          },
          {
            type: "p",
            text: "Riemann guessed that all of them lie on a single vertical line, exactly halfway across:",
          },
          { type: "math", text: "\\operatorname{Re}(s) = \\tfrac12" },
          { type: "p", text: "The first non-trivial zero sits at roughly:" },
          { type: "math", text: "s = \\tfrac12 + 14.1347\\,i" },
          {
            type: "p",
            text: "Here is the part people often get backwards. The primes themselves do not sit on the 1/2 line. The zeros of the zeta function do. Because those zeros are tied to the primes through Euler's identity, their positions control how far the real distribution of primes can drift from the pattern mathematicians expect.",
          },
          {
            type: "p",
            text: "So the whole Riemann Hypothesis comes down to one line:",
          },
          {
            type: "p",
            text: "Every non-trivial zero of the zeta function has real part exactly 1/2.",
          },
          {
            type: "diagram",
            variant: "critical-strip",
            caption:
              "Figure 1. Non-trivial zeros lie inside the critical strip 0 < Re(s) < 1. The Riemann Hypothesis says every one of them lies on the critical line Re(s) = 1/2.",
          },
          {
            type: "figure",
            src: "/essays/riemann-hypothesis/complex-plane-trace.png",
            alt: "Complex-plane trace of the output of the Riemann zeta function evaluated along the critical line, ζ(1/2 + it).",
            caption:
              "Figure 2. The path traced by the output ζ(1/2+it) as t changes. The input is already restricted to the critical line Re(s)=1/2. Whenever the curve passes through the origin, the zeta function equals zero.",
          },
        ],
      },
      {
        id: "claudes-breakthrough",
        heading: "Claude's Breakthrough",
        blocks: [
          {
            type: "p",
            text: "On August 10, 2026, Anthropic said an unreleased research version of Claude had been pointed at the Riemann Hypothesis and told to genuinely try.",
          },
          {
            type: "p",
            text: "Before this work, mathematicians could rigorously prove that at least about 41.6% of the relevant zeros were simple and sat on the critical line. Claude built an argument that pushed the guarantee past two-thirds, with an optimized figure near 67.25%.[^2]",
          },
          {
            type: "p",
            text: "This does not mean Claude solved 67% of the Riemann Hypothesis. The hypothesis says 100% of the non-trivial zeros lie on the 1/2 line. Claude's result raises the floor, the minimum share mathematics can currently guarantee, and says nothing about the odds that the whole statement is true.",
          },
          {
            type: "p",
            text: "By Anthropic's account, Claude worked through roughly 650 dead ends before it found the argument. It then spent about a day and a half coordinating around 60 subagents and produced about 31 million tokens of output.[^1] Those agents wrote code, ran numerical checks, hunted for counterexamples, picked apart each other's reasoning, and dug through existing research.",
          },
          {
            type: "p",
            text: "The result is very recent. Anthropic's mathematicians validated it, Claude produced a formally verifiable proof, and outside experts examined the paper. A claim this fresh will still take time to face the broader scrutiny of the mathematical community, so it is worth holding with the caution any brand new result deserves.[^1]",
          },
          {
            type: "p",
            text: "The argument came from combining existing mathematical ideas in a way that had not previously been known to produce this bound. That detail matters. Claude did not conjure a new field out of nothing. It stood on work built by generations of mathematicians and noticed a connection they had walked past.",
          },
          {
            type: "diagram",
            variant: "progression",
            caption:
              "Figure 3. Claude raised the proven lower bound from about 41.6% to 67.2%. The full Riemann Hypothesis is the separate claim that 100% of non-trivial zeros lie on the critical line.",
          },
        ],
      },
      {
        id: "why-not-check",
        heading: "Why Not Just Check Every Zero?",
        blocks: [
          { type: "p", text: "Because there are infinitely many of them." },
          {
            type: "p",
            text: "Computers have already checked the first 10 trillion relevant zeros and found every one of them exactly where Riemann predicted.[^3] The hypothesis is still open because 10 trillion is a finite number and the zeros continue forever. If Riemann was wrong, the first stray zero could sit unimaginably far past anything a computer has reached.",
          },
          {
            type: "p",
            text: "This is the gap between evidence and proof.",
          },
          {
            type: "p",
            text: "We do not accept that 1 + 1 = 2 because calculators have confirmed it a billion times. The numbers and the addition are defined by axioms and rules of logic, and 1 + 1 = 2 follows necessarily from them. A proof is not repeated observation. It shows why something cannot be otherwise.",
          },
          {
            type: "p",
            text: "Riemann demands that same kind of certainty. A proof has to show that if the zeta function is zero at any non-trivial point, then the real part of that point must be 1/2. Not for the first trillion zeros. For every possible zero, forever.",
          },
        ],
      },
      {
        id: "reaching-100",
        heading: "What If AI Actually Proves It?",
        blocks: [
          {
            type: "p",
            text: "Say an AI eventually produces a valid proof of the full Riemann Hypothesis.",
          },
          {
            type: "p",
            text: "After 167 years the problem is finally closed, and a second question walks in right behind it. Would humans actually understand the proof?",
          },
          {
            type: "p",
            text: "Maybe the AI writes an elegant argument in mathematics we already speak. Mathematicians could read it, simplify it, and eventually absorb it into the textbooks.",
          },
          {
            type: "p",
            text: "A more advanced system could instead invent new abstractions, new notation, and new ways of reasoning built for machines rather than people. A formal proof checker could confirm the argument holds while no single human quite follows why it works.",
          },
          {
            type: "p",
            text: "For centuries, a proof has meant two things at once, certainty and understanding. AI might pull those two apart. We could end up certain that Riemann is true and still unable to explain, in human terms, why.",
          },
        ],
      },
      {
        id: "proof-not-the-point",
        heading: "What If the Proof Isn't the Point?",
        blocks: [
          {
            type: "p",
            text: "This might be the more unsettling possibility.",
          },
          {
            type: "p",
            text: "What if an AI proving the Riemann Hypothesis matters less than the method it had to invent to get there?",
          },
          {
            type: "p",
            text: "A conjecture is something mathematicians strongly believe but cannot yet prove. Cracking one this hard can demand fresh ideas, connections between distant areas, hundreds of failed attempts, counterexamples aimed at your own reasoning, and new abstractions when the old tools run out.",
          },
          {
            type: "p",
            text: "Many of those skills are not specific to number theory.",
          },
          {
            type: "p",
            text: "This is the part I find more interesting than the proof itself. If an AI can do all of that reliably, then Riemann is less a milestone in mathematics and more evidence that a broad scientific ability has arrived. The same kind of system could go looking for better battery materials, new catalysts, sharper climate models, cheaper desalination, new medicines, or progress on fusion.",
          },
          {
            type: "p",
            text: "Solving Riemann would not magically fix global warming or hand us unlimited energy. Real problems drag in physics, engineering, economics, and politics, and no theorem clears those away. What would carry over is the problem-solving ability underneath, not the specific result.",
          },
          {
            type: "p",
            text: "Picture a system that can float hundreds of serious hypotheses, read decades of research, link ideas across fields, run its own experiments and simulations, attack its own conclusions, coordinate specialist agents, and formally verify what it finds.",
          },
          {
            type: "p",
            text: "The breakthrough there is not the machine that solved one famous problem. It is a machine that learned how to work at the edge of human knowledge.",
          },
          {
            type: "diagram",
            variant: "discovery-tree",
            caption:
              "Figure 4. The bigger breakthrough may be the transferable discovery process, not the theorem itself.",
          },
        ],
      },
      {
        id: "proving-it-wrong",
        heading: "What If AI Proves Riemann Wrong?",
        blocks: [
          {
            type: "p",
            text: "Nothing guarantees Riemann was right.",
          },
          {
            type: "p",
            text: "A single legitimate non-trivial zero with a real part other than 1/2 would disprove the hypothesis on the spot.",
          },
          {
            type: "p",
            text: "Mathematics would not fall apart, but one of its most famous conjectures would. The shock would be greater if an AI found the counterexample. Generations of mathematicians would have studied a problem dating to 1859, only for a machine to surface a truth the greatest human minds had missed.",
          },
          {
            type: "p",
            text: "A machine like that is no longer just calculating faster than we can. It is turning up truths beyond the current reach of human mathematical reasoning.",
          },
        ],
      },
      {
        id: "who-gets-credit",
        heading: "Who Gets the Credit?",
        blocks: [
          {
            type: "p",
            text: "If an AI proves the Riemann Hypothesis, who solved it?",
          },
          {
            type: "p",
            text: "The mathematician who typed the prompt? The researchers who built the system? The company that owns the model? The generations of mathematicians whose work the AI learned from? Or the AI that produced the decisive argument?",
          },
          {
            type: "p",
            text: "Anthropic's work already hands us an early version of this fight. Its technical paper credits Claude while also naming the humans who posed the problem, guided the work, checked it, formalized it, and wrote it up.[^2]",
          },
          {
            type: "p",
            text: "Future scientific credit may have to be split the same way, and the norms for doing that do not exist yet.",
          },
          {
            type: "p",
            text: "The credit question bothers me for a different reason. Would it feel like a win to watch a problem that survived nearly two centuries of human effort fall to an AI in an afternoon?",
          },
          {
            type: "p",
            text: "I don't know whether that would feel like a human victory. We built the machine, but we would not have made the discovery.",
          },
        ],
      },
      {
        id: "end-or-new-era",
        heading: "The End, or a New Era?",
        blocks: [
          {
            type: "p",
            text: "Claude has not solved the Riemann Hypothesis, and it has not solved 67% of it. It produced a stronger theorem about the share of zeros that mathematics can prove sit where Riemann predicted.",
          },
          {
            type: "p",
            text: "The larger meaning may have little to do with that number.",
          },
          {
            type: "p",
            text: "For most of history, the frontier of mathematics was capped by two things, what humans could discover and what humans could understand. AI could lift the first cap long before it lifts the second.",
          },
          {
            type: "p",
            text: "If AI does eventually solve Riemann, the real breakthrough may not be the proof. It may be that the system shows a repeatable way to reach answers past the edge of human knowledge.",
          },
          {
            type: "p",
            text: "AI is already beginning to contribute new knowledge, including the result discussed here. A full solution to something like the Riemann Hypothesis would make that shift impossible to dismiss. The question would no longer be whether AI can participate in frontier discovery, but how far beyond the human frontier it can go.",
          },
          {
            type: "p",
            text: "That is the part of this story I find difficult to shake. The day an AI solves Riemann may matter less because one famous conjecture is finally gone, and more because of what the solution says about who is now capable of discovering things humanity cannot. If answers start arriving faster than we can understand them, I am not sure whether we will still be leading the scientific revolution or simply trying to keep up with it.",
          },
        ],
      },
      {
        id: "sources",
        heading: "Sources",
        blocks: [
          {
            type: "sources",
            items: [
              {
                label: "Anthropic, \"Claude and the Riemann zeta function\"",
                href: "https://www.anthropic.com/research/riemann-zeta",
              },
              {
                label: "Anthropic, Riemann zeta technical paper (PDF)",
                href: "https://www-cdn.anthropic.com/95c246936988e43127bc6b2ceb7077c1dad2d68e.pdf",
              },
              {
                label: "Clay Mathematics Institute, \"Riemann Hypothesis\"",
                href: "https://www.claymath.org/millennium/riemann-hypothesis/",
              },
              {
                label: "Clay Mathematics Institute, \"Millennium Prize Problems\"",
                href: "https://www.claymath.org/millennium-problems/",
              },
            ],
          },
        ],
      },
    ],
  },
];

export const getEssay = (slug: string): Essay | undefined =>
  essays.find((e) => e.slug === slug);

export const readingTimeMinutes = (essay: Essay): number => {
  const text = essay.sections
    .flatMap((s) => s.blocks)
    .flatMap((b) => {
      if (b.type === "p" || b.type === "math") return [b.text];
      if (b.type === "figure") return [b.caption];
      if (b.type === "diagram") return [b.caption];
      if (b.type === "sources") return b.items.map((i) => i.label);
      return [];
    })
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
};
