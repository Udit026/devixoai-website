import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import Card from "../components/Card";
import CTAStrip from "../components/CTAStrip";
import { HiOutlineCpuChip, HiOutlineDocumentText, HiOutlineChatBubbleLeftRight, HiOutlinePhone, HiOutlineDocumentMagnifyingGlass, HiOutlineArrowPathRoundedSquare } from "react-icons/hi2";

// ============ AI & AUTOMATION PAGE ============

const services = [
  { title: "AI agents & custom AI", text: "Scope an agent around one defined job, the tools it can use and the actions it can take.", icon: HiOutlineCpuChip },
  { title: "Generative AI", text: "Draft summaries or responses from approved information and define when people should review them.", icon: HiOutlineDocumentText },
  { title: "AI chatbots & engagement", text: "Use business knowledge to answer routine questions and hand complex cases to the right person.", icon: HiOutlineChatBubbleLeftRight },
  { title: "Voice AI agents", text: "Explore call triage and routine enquiries with a clear transfer path when a person is needed.", icon: HiOutlinePhone },
  { title: "AI document processing", text: "Extract information from recurring documents and route incomplete or uncertain records for review.", icon: HiOutlineDocumentMagnifyingGlass },
  { title: "Workflow automation & AI integrations", text: "Connect triggers, data, approvals and actions across the systems a team already uses.", icon: HiOutlineArrowPathRoundedSquare },
];

const steps = [
  { title: "Map the work", text: "Identify the trigger, inputs, decisions, handoffs and exceptions." },
  { title: "Test with examples", text: "Compare the automated result with the work a person would do." },
  { title: "Keep review in place", text: "Set thresholds, permissions and approvals before connecting live actions." },
  { title: "Measure and improve", text: "Review completion time, manual corrections and exceptions against the baseline." },
];

export default function AIAutomation() {
  return (
    <Page
      title="AI Agents & Business Process Automation — Devixo India"
      description="Explore AI agents, voice, document processing and workflow automation. Start with a repetitive business process and define the right human approvals."
    >
      <PageHero
        eyebrow="AI & automation"
        title="Give routine work a clear next step."
        text="Use AI agents and workflow automation to handle repeatable steps, surface exceptions and give your team control over decisions that need review."
        actions={[
          { label: "Map a workflow", to: "/contact?interest=ai" },
          { label: "Explore software development", to: "/software-development", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: "bars", labels: ["Incoming work", "Review", "Next action"], caption: "Intelligent workflow · Illustrative" }}
      />

      <Section title="AI for the work your team repeats">
        <CardGrid cols={3}>
          {services.map((s) => (
            <Card key={s.title} {...s} />
          ))}
        </CardGrid>
      </Section>

      <Section title="Start with one representative process">
        <CardGrid cols={2}>
          {steps.map((s, i) => (
            <Card key={s.title} num={`0${i + 1}`} title={s.title} text={s.text} />
          ))}
        </CardGrid>
      </Section>

      <Section
        title="Where a pilot can help"
        text="Consider an intake queue, a recurring document review or a common support enquiry. A useful pilot has real examples, a named process owner and a clear definition of success."
      />

      <CTAStrip
        title="Show us where work gets stuck"
        text="Bring a recurring process and the tools your team uses to complete it."
        action={{ label: "Map a workflow", to: "/contact?interest=ai" }}
      />
    </Page>
  );
}
