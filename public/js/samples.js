/* ============================================================
   INTERNAL LABELED DATASET
   Used solely for benchmarking the classifier on app load.
   These samples are NEVER shown to the user — they exist purely
   so we can report a calibrated accuracy score.

   Sources:
     - gemini  : real-style Gemini outputs (voice & structure)
     - chatgpt : real-style ChatGPT outputs (voice & structure)
     - other   : human writing, news, technical docs, social media,
                 academic, casual conversation, other-LLM outputs
   ============================================================ */
window.SAMPLES = [
  // -------------------------------------------------------------
  // GEMINI (20)
  // -------------------------------------------------------------
  { id: 'G-01', source: 'gemini', topic: 'tech', text: `Absolutely! Here's a breakdown of how blockchain works:

**Core concept:** A blockchain is essentially a distributed, append-only ledger.

**Key components:**

* **Blocks:** Containers holding transaction data.
* **Hashes:** Cryptographic fingerprints linking each block.
* **Consensus:** Rules that determine which version is "true".

In essence, it's a database that no single party controls. ✨` },

  { id: 'G-02', source: 'gemini', topic: 'cooking', text: `Great question! Here are the keys to a perfect risotto:

* **Use the right rice:** Arborio or Carnaroli.
* **Toast the rice:** A quick toast in butter adds depth.
* **Warm broth always:** Cold liquid shocks the rice.
* **Stir, but not constantly.**

**The finishing move:** Butter and Parmesan, off the heat.` },

  { id: 'G-03', source: 'gemini', topic: 'science', text: `Sure! Photosynthesis can be summarized as follows:

**The simple version:** Plants convert sunlight, water, and CO₂ into glucose and oxygen.

**Two main stages:**

1. **Light-dependent reactions** (in the thylakoids)
2. **The Calvin Cycle** (in the stroma)

In essence, it's the engine that powers nearly all life on Earth.` },

  { id: 'G-04', source: 'gemini', topic: 'career', text: `Here's a breakdown of how to negotiate effectively:

* **Do your research:** Use Glassdoor and Levels.fyi.
* **Anchor first:** Whoever names a number sets the frame.
* **Use ranges:** Signal flexibility while protecting your floor.

**Key takeaway:** Negotiation isn't confrontation — it's collaboration.` },

  { id: 'G-05', source: 'gemini', topic: 'travel', text: `Absolutely! Must-visit spots in Tokyo:

* **Shibuya Crossing:** The iconic scramble.
* **Senso-ji Temple:** Tokyo's oldest temple.
* **TeamLab Planets:** Immersive digital art.
* **Tsukiji Outer Market:** Breakfast sushi.

**Pro tip:** Get a Suica card on day one.` },

  { id: 'G-06', source: 'gemini', topic: 'health', text: `Great question! Here's a breakdown of exercise benefits:

**Physical:**
* Improved cardiovascular health
* Stronger bones and muscles
* Better sleep quality

**Mental:**
* Reduced anxiety
* Sharper focus
* Mood-regulating endorphins

**The bottom line:** Even 30 minutes a day makes a profound difference.` },

  { id: 'G-07', source: 'gemini', topic: 'finance', text: `Here's a breakdown of long-term investing principles:

* **Time in the market beats timing the market.**
* **Diversification reduces risk.**
* **Costs matter:** Low expense ratios compound.
* **Stay the course.**

**In essence:** Index funds, automatic contributions, and patience.` },

  { id: 'G-08', source: 'gemini', topic: 'coding', text: `Sure! Here's how Python list comprehensions work:

**Basic syntax:** \`[expression for item in iterable if condition]\`

**Examples:**

* **Squares:** \`[x**2 for x in range(10)]\`
* **Filter evens:** \`[x for x in nums if x % 2 == 0]\`
* **Nested:** \`[(x, y) for x in a for y in b]\`

**Key takeaway:** They're concise, readable, and fast.` },

  { id: 'G-09', source: 'gemini', topic: 'science', text: `Absolutely! Black holes form when massive stars collapse.

**Three main types:**

* **Stellar:** From collapsed massive stars.
* **Supermassive:** At galaxy centers.
* **Primordial:** Theoretical, from the early universe.

**Fun fact:** The event horizon isn't a physical surface. ✨` },

  { id: 'G-10', source: 'gemini', topic: 'cooking', text: `Here's a breakdown of perfect pour-over coffee:

* **Ratio:** 1:16 coffee to water.
* **Grind:** Medium-fine, like coarse sea salt.
* **Bloom:** Pour 2x coffee weight, wait 30 seconds.
* **Pour in stages:** Slow, controlled.

**Total time:** 3 to 4 minutes.` },

  { id: 'G-11', source: 'gemini', topic: 'career', text: `Great question! Powerful interview questions to ask:

* **"What does success look like at 6 months?"**
* **"What's the biggest challenge facing the team?"**
* **"How is feedback typically given here?"**

**Why these work:** They show you're already thinking like an employee.` },

  { id: 'G-12', source: 'gemini', topic: 'tech', text: `Sure! Here's the difference between ML and deep learning:

* **Machine learning** is the broader field.
* **Deep learning** uses neural networks with many layers.

**Key distinction:** Deep learning automates feature extraction.

In essence, all deep learning is machine learning, but not all ML is deep learning.` },

  { id: 'G-13', source: 'gemini', topic: 'productivity', text: `Absolutely! Here's a breakdown of the Pomodoro Technique:

**The basics:**

* **Work block:** 25 minutes of focused effort.
* **Short break:** 5 minutes to reset.
* **Long break:** 15-30 minutes after 4 cycles.

**Pro tip:** Use a physical timer. The tactile click signals "go time" to your brain. ⏰` },

  { id: 'G-14', source: 'gemini', topic: 'pets', text: `Great question! Here are tips for training a puppy:

* **Start early:** 8-12 weeks is the prime window.
* **Keep sessions short:** 5-10 minutes, multiple times a day.
* **Use high-value treats:** Tiny pieces of chicken or cheese.
* **Be consistent:** One word per command, every time.

**Key takeaway:** Reward what you want; ignore (don't punish) what you don't. 🐶` },

  { id: 'G-15', source: 'gemini', topic: 'music', text: `Sure! Here's a breakdown of music theory basics:

**The building blocks:**

* **Notes:** The 12 pitches of the chromatic scale.
* **Scales:** Patterns of those pitches (major, minor, modes).
* **Chords:** Stacked notes that create harmony.
* **Rhythm:** How notes are organized in time.

**In essence:** Theory is just a vocabulary for what your ear already knows.` },

  { id: 'G-16', source: 'gemini', topic: 'environment', text: `Here's a breakdown of practical climate actions:

**High-impact:**

* **Reduce flying:** One round-trip flight ≈ a year of driving emissions.
* **Eat less beef:** Beef has 10x the footprint of chicken.
* **Improve home efficiency:** Insulation, heat pumps.

**Lower-impact (but still good):**
* Recycling, reusable bags

**The bottom line:** Focus on the big four — flights, beef, cars, and home energy.` },

  { id: 'G-17', source: 'gemini', topic: 'education', text: `Absolutely! Here's a breakdown of effective study techniques:

* **Active recall:** Test yourself, don't just re-read.
* **Spaced repetition:** Review at increasing intervals.
* **Interleaving:** Mix different topics in one session.
* **The Feynman technique:** Explain it simply, like to a child.

**Key takeaway:** Learning happens at retrieval, not at exposure. ✨` },

  { id: 'G-18', source: 'gemini', topic: 'sports', text: `Great question! Here are the keys to a faster 5K:

* **Run easy 80% of the time.**
* **Add one tempo run per week.**
* **Add one interval workout per week.**
* **Long run on weekends.**

**Pro tip:** The biggest gains come from consistency, not intensity.` },

  { id: 'G-19', source: 'gemini', topic: 'communication', text: `Sure! Here's a breakdown of giving better feedback:

**The SBI framework:**

* **Situation:** When/where it happened.
* **Behavior:** What specifically you observed.
* **Impact:** The effect it had.

**In essence:** Be specific, be timely, and focus on behavior — not character.` },

  { id: 'G-20', source: 'gemini', topic: 'finance', text: `Absolutely! Here's a breakdown of building an emergency fund:

* **Target:** 3-6 months of essential expenses.
* **Where to keep it:** A high-yield savings account.
* **How to build it:** Automate small transfers each payday.

**Key takeaway:** The fund's job isn't to grow — it's to be there. 💰` },

  // -------------------------------------------------------------
  // CHATGPT (20)
  // -------------------------------------------------------------
  { id: 'C-01', source: 'chatgpt', topic: 'tech', text: `Certainly! Blockchain is a fascinating technology that has fundamentally reshaped how we think about digital trust. At its core, a blockchain is a distributed ledger — a continuously growing list of records, called blocks, that are linked using cryptography. It's important to note that what makes blockchain particularly powerful is its decentralized nature; no single entity controls the entire network. While there are many different implementations, they all share this fundamental property of creating an immutable record. I hope this helps clarify the concept!` },

  { id: 'C-02', source: 'chatgpt', topic: 'cooking', text: `Crafting the perfect risotto is something of an art form — a delicate dance between technique and intuition. The journey begins with selecting the right rice; arborio is the classic choice, though carnaroli offers a slightly more forgiving texture. It's worth noting that the traditional method involves toasting the rice briefly in butter before introducing warm stock, ladle by patient ladle. The key lies in the gradual release of starch, which creates that signature creamy consistency without the need for added cream.` },

  { id: 'C-03', source: 'chatgpt', topic: 'science', text: `Photosynthesis is one of the most pivotal processes in the natural world — quite literally the engine that powers life as we know it. In essence, plants harness light energy to convert carbon dioxide and water into glucose and oxygen. It's important to note that this elegant process unfolds in two interconnected stages. While the chemistry is complex, the underlying principle is beautifully simple: sunlight becomes food. I hope this gives you a clearer picture!` },

  { id: 'C-04', source: 'chatgpt', topic: 'career', text: `Negotiating a salary can feel daunting, but it's a skill that pays dividends throughout your career — quite literally. The first step is research; understanding the market rate for your role gives you a robust foundation. It's worth noting that the candidate who states a number first often anchors the conversation. While many people fear negotiating will cost them the offer, employers generally expect it. The key is to approach the conversation as a collaborative dialogue.` },

  { id: 'C-05', source: 'chatgpt', topic: 'travel', text: `Tokyo is a city of fascinating contrasts — a place where ancient tradition and hyper-modern innovation coexist in remarkable harmony. From the serene grounds of Senso-ji to the kinetic energy of Shibuya crossing, the city offers an extraordinary tapestry of experiences. It's important to note that Tokyo rewards travelers who venture beyond the obvious. While it can feel overwhelming at first, the city's exceptional public transportation makes navigating it surprisingly seamless.` },

  { id: 'C-06', source: 'chatgpt', topic: 'health', text: `Regular exercise is one of the most powerful interventions available for both physical and mental wellbeing. While the cardiovascular benefits are widely understood, the cognitive and emotional impacts are equally pivotal. It's important to note that even modest amounts of movement — a brisk walk, a few flights of stairs — can meaningfully improve mood and stress resilience. The research consistently underscores that consistency matters far more than intensity. I hope this helps illustrate why the experts are so emphatic.` },

  { id: 'C-07', source: 'chatgpt', topic: 'finance', text: `Long-term investing is, in many ways, an exercise in temperament rather than intellect. The principles are deceptively simple — diversify broadly, keep costs low, and stay the course — but the discipline required to follow them is what separates successful investors. It's worth noting that the most damaging mistakes are usually emotional rather than analytical. While the markets will inevitably fluctuate, a robust investment plan can help you navigate these waters.` },

  { id: 'C-08', source: 'chatgpt', topic: 'coding', text: `List comprehensions are one of Python's most elegant features — a concise way to construct lists that's both more readable and often more performant than traditional loops. The basic syntax follows a simple pattern: an expression, followed by one or more for clauses, with optional conditional logic. It's important to note that while list comprehensions can dramatically improve clarity, they can also become unwieldy when overused. I hope this clarifies how to leverage them effectively!` },

  { id: 'C-09', source: 'chatgpt', topic: 'science', text: `Black holes are among the most extraordinary objects in the cosmos — regions of spacetime where gravity is so intense that nothing, not even light, can escape. They form through several mechanisms, but the most well-understood pathway involves the gravitational collapse of massive stars. It's worth noting that the boundary, known as the event horizon, isn't a physical surface but rather a mathematical threshold. While they remain enigmatic, our understanding has been transformed in recent years.` },

  { id: 'C-10', source: 'chatgpt', topic: 'cooking', text: `The perfect pour-over coffee is a study in patient precision — a brewing method that rewards attention to detail with remarkable clarity of flavor. It's important to note that the variables matter: the grind size, the water temperature, the pour rate, and the bloom all contribute to the final cup. While there are many schools of thought, most enthusiasts agree on a ratio of roughly one part coffee to sixteen parts water by weight. The bloom phase is particularly pivotal.` },

  { id: 'C-11', source: 'chatgpt', topic: 'career', text: `The questions you ask in an interview can be just as revealing as the answers you give. Thoughtful questions signal genuine curiosity and a strategic mindset — qualities that hiring managers consistently value. It's worth noting that the strongest candidates tend to ask about culture, growth, and the specific challenges the team is currently navigating. While it's tempting to prepare a list of generic questions, the most memorable conversations emerge when you tailor your inquiries. I hope this gives you a useful framework!` },

  { id: 'C-12', source: 'chatgpt', topic: 'tech', text: `Machine learning and deep learning are often used interchangeably, but it's important to note that they aren't quite the same thing. Machine learning is the broader discipline — a family of techniques that allow systems to learn patterns from data. Deep learning, by contrast, is a particular approach within that family, one that leverages neural networks with many layers. While deep learning has driven many of the recent breakthroughs, classical machine learning remains pivotal for a vast range of applications.` },

  { id: 'C-13', source: 'chatgpt', topic: 'productivity', text: `Of course! The Pomodoro Technique is a remarkably effective approach to managing attention in our deeply distracted age. The premise is elegantly simple — work in focused intervals of twenty-five minutes, followed by short breaks. It's worth noting that the technique's true power lies not in the timing itself, but in the way it externalizes self-discipline. While it won't suit every working style, many find that it transforms how they relate to their own focus. Let me know if you'd like to explore variations!` },

  { id: 'C-14', source: 'chatgpt', topic: 'pets', text: `Training a puppy is one of those endeavors that's far more rewarding than it initially appears — a process that shapes not just the dog's behavior, but the relationship itself. It's important to note that the first few months are particularly pivotal; this is the window when puppies are most receptive to new experiences. While consistency is essential, patience is equally vital. The most successful trainers tend to approach the work as a collaborative dialogue rather than a contest of wills.` },

  { id: 'C-15', source: 'chatgpt', topic: 'music', text: `Music theory is, in many ways, an attempt to articulate something that we already feel intuitively — the underlying logic of why certain combinations of sounds move us. It's worth noting that the system we typically learn is just one tradition among many; different cultures have developed remarkably diverse frameworks. While the notation can feel intimidating at first, the underlying concepts are surprisingly intuitive. I hope this offers a useful starting point for your exploration!` },

  { id: 'C-16', source: 'chatgpt', topic: 'environment', text: `Climate change is, without question, one of the most pivotal challenges of our time — a problem that demands action across every level of society. It's important to note that individual choices, while meaningful, are not a substitute for systemic change. While reducing personal emissions matters, the most powerful actions tend to be collective: voting, organizing, and advocating for policy. The research consistently underscores that the next decade will be particularly decisive.` },

  { id: 'C-17', source: 'chatgpt', topic: 'education', text: `Effective studying is, perhaps surprisingly, more about technique than time. The research in cognitive science has revealed a fascinating gap between what feels productive and what actually produces learning. It's worth noting that the most effective methods — active recall, spaced repetition, interleaving — often feel more difficult than passive re-reading. While this productive struggle can be uncomfortable, it's precisely what builds durable memory. I hope this proves useful as you refine your approach!` },

  { id: 'C-18', source: 'chatgpt', topic: 'sports', text: `Improving your 5K time is a wonderful goal — one that rewards patience and intelligent training rather than sheer effort. It's important to note that most runners undermine themselves by running too hard on easy days. While it feels counterintuitive, the foundation of speed is built through volume at conversational pace. The body adapts to consistent stimulus far better than to occasional heroics. I hope this helps reframe how you approach your training!` },

  { id: 'C-19', source: 'chatgpt', topic: 'communication', text: `Giving effective feedback is something of an art — a balance between honesty and care that takes genuine practice to navigate well. It's worth noting that most well-intentioned feedback fails not because of what's said, but because of when and how. While the content matters, the framing is often more pivotal. The most effective feedback tends to be specific, timely, and focused on behavior rather than character.` },

  { id: 'C-20', source: 'chatgpt', topic: 'finance', text: `Building an emergency fund is, perhaps, the single most foundational step in personal finance — the bedrock upon which everything else is constructed. It's important to note that the fund's purpose isn't growth; it's stability. While the conventional wisdom suggests three to six months of expenses, the right number depends on the volatility of your income. I hope this helps frame the decision in a useful way!` },

  // -------------------------------------------------------------
  // OTHER (20)
  // Human writing, news, technical docs, social, academic, other LLMs
  // -------------------------------------------------------------
  { id: 'O-01', source: 'other', topic: 'casual', text: `lol so my cat just knocked over my coffee for the third time today. i swear she does it on purpose. like she literally walks up to it, makes eye contact, and then just slowly pushes it off the desk. wtf. anyway gonna go clean it up again, this is fine.` },

  { id: 'O-02', source: 'other', topic: 'news', text: `The Federal Reserve announced a quarter-point increase in its benchmark interest rate on Wednesday, citing persistent inflation concerns and a tight labor market. The decision, which was widely anticipated by economists, brings the federal funds rate to its highest level in over two decades. Chair Jerome Powell indicated that further increases remain possible.` },

  { id: 'O-03', source: 'other', topic: 'blog', text: `I've been thinking a lot about how we measure success. After leaving my corporate job last year, my whole framework shifted. I used to track quarterly OKRs, year-end bonuses, promotion timelines. Now I track whether I had time to walk the dog, whether dinner was actually cooked, whether I read something that wasn't a Slack thread.` },

  { id: 'O-04', source: 'other', topic: 'tweet', text: `honestly the new album is mid. been listening for a week and only 3 tracks hit. the production is fine but the writing feels phoned in. unpopular opinion ig` },

  { id: 'O-05', source: 'other', topic: 'academic', text: `This study examines the relationship between neighborhood walkability and self-reported well-being using a sample of 4,231 adults across 12 metropolitan areas. We employ a multilevel regression framework to control for individual and contextual confounders. Results indicate a small but statistically significant positive association.` },

  { id: 'O-06', source: 'other', topic: 'technical', text: `Returns the value at the specified index. Throws an IndexError if the index is out of range or a TypeError if the index is not an integer. Time complexity is O(1) for array-backed implementations and O(n) for linked-list implementations. Negative indices are supported and count from the end of the sequence.` },

  { id: 'O-07', source: 'other', topic: 'email', text: `Hey Sarah, just wanted to follow up on our chat from Tuesday. Did you get a chance to look at the deck I sent over? Let me know when works for a quick call this week — I'm pretty open Thursday afternoon. Thanks!` },

  { id: 'O-08', source: 'other', topic: 'casual', text: `ok hear me out. what if we just... didn't go to the party. like i know we said we would but i'm so tired and the vibes have been off all week. we could order thai food and watch the great british bake off instead. no notes.` },

  { id: 'O-09', source: 'other', topic: 'news', text: `A magnitude 5.4 earthquake struck off the coast of northern California early Friday morning, the United States Geological Survey reported. No injuries or major damage were immediately reported. The quake was felt across a wide area, with residents from Eureka to San Francisco describing brief shaking that lasted several seconds.` },

  { id: 'O-10', source: 'other', topic: 'blog', text: `We bought the house in 2019, before the rates went crazy. It needed work. The kitchen was avocado green and the bathroom had this weird carpet situation that I still don't fully understand. We did most of it ourselves. Watching YouTube videos at 2am, getting stuck halfway through, swearing at drywall.` },

  { id: 'O-11', source: 'other', topic: 'reddit', text: `am i the only one who thinks the second season was way better than the first? everyone keeps saying it lost the magic but idk, the pacing was tighter and the side characters got actual arcs. the finale wrecked me ngl. probably gonna rewatch it this weekend.` },

  { id: 'O-12', source: 'other', topic: 'technical', text: `When you call fetch() with no second argument, the request defaults to GET. The returned Promise resolves with a Response object once the server responds with headers — not when the body has fully downloaded. To read the body, call one of: .json(), .text(), .blob(), .arrayBuffer(), or .formData().` },

  { id: 'O-13', source: 'other', topic: 'academic', text: `We propose a novel attention mechanism that reduces the quadratic complexity of standard transformers to linear in sequence length. Our method, evaluated on language modeling and document retrieval benchmarks, achieves comparable perplexity to dense attention while reducing peak memory by 73 percent on sequences of 16K tokens.` },

  { id: 'O-14', source: 'other', topic: 'casual', text: `dude. dude. you have to try this place on 8th. got the carbonara last night and i'm not exaggerating when i say i blacked out a little. like i was eating it and then suddenly the plate was empty? no recollection. ten out of ten will lose consciousness again` },

  { id: 'O-15', source: 'other', topic: 'news', text: `Voters in three battleground states headed to the polls Tuesday in closely watched primary contests that could reshape the political landscape ahead of November's general election. Turnout appeared steady through the morning hours, with election officials reporting no significant disruptions. Results are expected late tonight.` },

  { id: 'O-16', source: 'other', topic: 'other_llm', text: `That's a thoughtful question, and I want to be careful not to overclaim. The honest answer is that the relationship between consciousness and computation remains genuinely contested, even among researchers who study it full-time. There are several distinct positions worth distinguishing, and which one seems most plausible may depend on how you weigh different kinds of evidence.` },

  { id: 'O-17', source: 'other', topic: 'product', text: `Lightweight aluminum frame. 7-speed Shimano drivetrain. Mechanical disc brakes front and rear. 700c wheels with puncture-resistant tires. Comes 85 percent assembled — pedals, handlebars, and front wheel require installation. Tools included. Recommended rider height: 5'4" to 6'0".` },

  { id: 'O-18', source: 'other', topic: 'reddit', text: `lmao update on the situation with my upstairs neighbor. so i finally went up there to talk about the noise right. dude opens the door in a full samurai outfit. like full regalia. now i feel weird complaining about the 3am thumping because clearly there is context i was not prepared for` },

  { id: 'O-19', source: 'other', topic: 'blog', text: `The first time I ran a marathon I was twenty-six and had no business being there. I had trained, sort of, by running four times a week for about three months. The longest run I'd done before race day was sixteen miles. The race was twenty-six. You can do the math on how that went.` },

  { id: 'O-20', source: 'other', topic: 'other_llm', text: `Looking at this code, I can see a few issues worth addressing. The main concern is the unbounded recursion on line 14 — there's no base case for when the input array is empty, which will cause a stack overflow. Beyond that, the comparison on line 22 uses == instead of ===, which could lead to unexpected coercion behavior. Want me to walk through a fix?` },
];
