export interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
}

export const blogs: BlogPost[] = [
  {
    id: 'what-is-rebt',
    category: 'Therapy 101',
    title: "The Logic of the Heart: Understanding REBT",
    excerpt: "Rational Emotive Behavior Therapy isn't about being 'rational' in a cold way—it's about finding the beliefs that allow you to breathe easier.",
    date: "Jan 15, 2026",
    readTime: "8 min read",
    content: `
      <p>We often move through the world believing that our emotions are direct reactions to our circumstances. We think: "I am sad because I was rejected," or "I am anxious because the presentation is tomorrow." While these events are certainly difficult, <b>Rational Emotive Behavior Therapy (REBT)</b> offers a slightly different, more empowering lens.</p>
      
      <h3>The ABC of Our Internal World</h3>
      <p>Developed by Albert Ellis, REBT teaches us that between the event (A) and the emotion (C), there is a quiet, often invisible middle step: our Beliefs (B). It is not the rejection itself that creates the crushing weight in your chest; it is the belief that "Because I was rejected, I am fundamentally unlovable."</p>

      

      <h3>Moving from 'Musts' to 'Preferences'</h3>
      <p>Much of our suffering comes from what REBT calls "Must-urbation"—the rigid, dogmatic demands we place on ourselves, others, and the world. 
      <ul>
        <li>"I <i>must</i> do well and win the approval of others."</li>
        <li>"Others <i>must</i> treat me fairly and kindly."</li>
        <li>"Life <i>must</i> be easy and comfortable."</li>
      </ul>
      When these "musts" aren't met, we experience catastrophic emotional consequences. In our sessions, we don't just "think positive." We work to turn these rigid demands into <b>flexible preferences</b>. You can prefer to do well without believing your soul depends on it. This shift creates a profound sense of psychological space.</p>
      
      <h3>A Somatic Integration</h3>
      <p>When you hold a "must," your body tenses. It prepares for a fight it cannot win. By relaxing the belief, we allow the nervous system to settle. We aren't just changing your mind; we are changing your physiological response to the world.</p>
    `
  },
  {
    id: 'somatic-informed-practice',
    category: 'Somatic',
    title: "When the Body Speaks: Somatic Informed Therapy",
    excerpt: "Sometimes, the mind runs out of words. That is where somatic work begins—listening to the stories held in your shoulders, breath, and heart.",
    date: "Jan 12, 2026",
    readTime: "9 min read",
    content: `
      <p>Traditional "talk therapy" is a top-down approach. It assumes that if we understand our problems, we can solve them. But if you have ever known exactly <i>why</i> you are anxious yet still felt your heart racing uncontrollably, you know that understanding is not always enough. This is where <b>Somatic Informed Therapy</b> enters the room.</p>
      
      <h3>The Body as an Archive</h3>
      <p>Our nervous system is like a recording device. It remembers the times we were told to be quiet, the times we felt unsafe, and the times we had to "hold it all together." This history doesn't just stay in the past; it lives in the present as a tight jaw, a shallow breath, or a chronic feeling of being "on edge."</p>

      

      <h3>The Bottom-Up Path to Healing</h3>
      <p>In a somatic-informed session, we pay attention to "the felt sense." We might notice that as you talk about a difficult memory, your hand goes to your throat. We don't just analyze the memory; we pause and ask, "What does that hand on the throat need right now?"</p>
      <p>By working with the body—through gentle grounding, breath awareness, and micro-movements—we signal to the primitive parts of the brain (the amygdala) that the danger has passed. We teach your body that it is safe to let go of the "armor" it has been wearing for years. This is how we achieve a genuine sense of lightness that goes deeper than just words.</p>
    `
  },
  {
    id: 'boundaries-as-love',
    category: 'Relationships',
    title: "Boundaries are a Bridge, Not a Wall",
    excerpt: "Setting boundaries is often seen as a way to keep people out. In reality, it’s the most honest way to keep people in.",
    date: "Jan 03, 2026",
    readTime: "7 min read",
    content: `
      <p>For many of us, the word "boundary" feels cold. It sounds like a fence with barbed wire. We worry that if we set a boundary, we are being "mean" or "selfish." But in the Safe Space, we view boundaries as an essential act of <b>relational integrity</b>.</p>
      
      <h3>The Cost of People-Pleasing</h3>
      <p>When we fail to set boundaries, we don't actually become more loving. Instead, we become resentful. We say "yes" when we mean "no," and that "yes" carries a hidden weight of frustration that eventually leaks out as passive-aggression or burnout. Without boundaries, we aren't truly present with people; we are just performing for them.</p>

      <h3>Somatic Cues for Boundaries</h3>
      <p>Your body usually knows where your boundaries are before your mind does. Have you ever felt a "shrinking" feeling in your stomach when someone asked for a favor? Or a "hot" flash of annoyance when someone overstepped? That is your somatic boundary speaking.</p>
      <p>In therapy, we practice listening to those cues. We learn that saying "I can't take that on right now" is actually a way of saying "I value this relationship enough to not let it become a source of resentment." Boundaries aren't meant to push people away; they are meant to define the space where you and another person can meet safely and authentically.</p>
    `
  },
  {
    id: 'art-of-self-compassion',
    category: 'Self-Care',
    title: "The Gardener's Eye: The Art of Self-Observation",
    excerpt: "Learn how to shift from a judge's seat to a gardener's perspective when looking at your own growth.",
    date: "Jan 08, 2026",
    readTime: "6 min read",
    content: `
      <p>Most of us live with an internal judge—a voice that critiques our every move, compares us to others, and demands perfection. We believe this judge keeps us "on track." In reality, the judge is usually the thing keeping us stuck.</p>
      
      <h3>Observation vs. Evaluation</h3>
      <p>The core of mindfulness and somatic work is learning to <b>observe without evaluating</b>. Imagine a gardener looking at a plant that isn't blooming. The gardener doesn't call the plant "lazy" or "stupid." They don't compare it to the rose bush next door and feel ashamed.</p>
      <p>Instead, the gardener asks: <i>"What is missing? Does it need more water? Is the soil too hard? Is it getting enough light?"</i></p>

      <h3>Applying the Gardener's Eye</h3>
      <p>When you feel a "failure," we practice looking at it with the gardener's eye. "I'm noticing a lot of self-criticism today. I wonder if I'm feeling overwhelmed because I haven't rested." This shift from "I am bad" to "I am experiencing this" changes your entire neurochemistry. It moves you from a state of threat to a state of curiosity. Curiosity is the foundation of change; judgment is the foundation of stagnation.</p>
    `
  },
  {
    id: 'the-safe-space-ritual',
    category: 'Mindfulness',
    title: "The Sanctuary Within: Somatic Grounding Rituals",
    excerpt: "Therapy is one hour a week. These are the somatic rituals you can use during the other 167 hours to stay grounded.",
    date: "Dec 28, 2025",
    readTime: "8 min read",
    content: `
      <p>Healing doesn't just happen in the therapist's chair; it happens in the kitchen at 10 PM when you're stressed, or in the car before a difficult meeting. To stay grounded, we need <b>portable sanctuary</b>—small rituals that return us to ourselves.</p>
      
      <h3>The Anatomy of Grounding</h3>
      <p>Grounding is the process of detaching from emotional pain or "spinning" thoughts by re-establishing a connection with the physical world. It works because it forces your brain to shift from the <i>Default Mode Network</i> (the part that worries about the past/future) to the <i>Task-Positive Network</i> (the part that processes immediate sensory data).</p>

      

      <h3>A Simple Somatic Reset: The 5-4-3-2-1</h3>
      <p>When the world feels too loud or your thoughts feel too fast, try this:
      <ul>
        <li><b>5 Things You See:</b> Look for small details—the way light hits a leaf, a crack in the tile.</li>
        <li><b>4 Things You Feel:</b> The weight of your feet on the floor, the texture of your shirt.</li>
        <li><b>3 Things You Hear:</b> A bird outside, the hum of the fridge.</li>
        <li><b>2 Things You Smell:</b> The air in the room, a faint scent of coffee.</li>
        <li><b>1 Thing You Taste:</b> Even just the inside of your mouth.</li>
      </ul>
      </p>
      <p>By the time you reach 'one,' your nervous system has likely begun to down-regulate. You have reminded your brain that <i>right here, in this physical moment, you are safe.</i></p>
    `
  }
];