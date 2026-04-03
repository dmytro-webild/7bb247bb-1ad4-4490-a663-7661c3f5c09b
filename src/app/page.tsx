"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Clock, Target, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="floatingGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="PulseTrack"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboardSplit
      background={{
        variant: "sparkles-gradient",
      }}
      logoText="PulseTrack"
      description="Master your daily activities with precision and ease. The intelligent tracker that helps you stay on top of your game."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      layoutOrder="default"
      imageSrc="http://img.b2bpic.net/free-photo/goal-oriented-entrepreneur-luxurious-corporate-office-plans-strategy_482257-128191.jpg"
      imageAlt="PulseTrack Dashboard"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Designed for Results"
      description={[
        "PulseTrack simplifies your day-to-day by turning chaos into clarity. Whether you're balancing projects or personal goals, our intuitive interface ensures you're always focused on what matters most.",
        "Built for high achievers, our platform gives you the insights you need to optimize your time, beat procrastination, and hit your milestones every single day.",
      ]}
      buttons={[
        {
          text: "Our Approach",
          href: "#features",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Clock,
          title: "Precision Tracking",
          description: "Accurately log every task with our high-resolution timers and activity tags.",
        },
        {
          icon: TrendingUp,
          title: "Actionable Insights",
          description: "Deep analytics that show you when you are most productive during the day.",
        },
        {
          icon: Target,
          title: "Goal Alignment",
          description: "Set and track daily, weekly, and monthly goals with seamless synchronization.",
        },
      ]}
      title="Everything You Need to Succeed"
      description="Powerful tools designed to turn your focus into consistent, high-quality output."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Your Progress in Numbers"
      tag="Live Performance Data"
      metrics={[
        {
          id: "1",
          value: "12K+",
          description: "Active Users",
        },
        {
          id: "2",
          value: "89%",
          description: "Productivity Increase",
        },
        {
          id: "3",
          value: "24/7",
          description: "Support Available",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Chen",
          role: "Software Developer",
          company: "TechStream",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-portrait-european-young-man-wearing-black-pullover-spectacles-working-with-laptop-light-office-sunny-day_291650-85.jpg",
        },
        {
          id: "2",
          name: "Marcus Thorne",
          role: "Marketing Lead",
          company: "GrowthX",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-with-crossed-arms-smiling_23-2148095677.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Digital Designer",
          company: "CreativeMind",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-holding-rugby-ball_53876-20496.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Data Scientist",
          company: "DataNexus",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-pensive-businessman_1098-701.jpg",
        },
        {
          id: "5",
          name: "Laura Bennett",
          role: "Startup Founder",
          company: "Innovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-talking-phone-flags_23-2147689214.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "95%",
          label: "Retention",
        },
        {
          value: "4.9/5",
          label: "Rated",
        },
        {
          value: "100K",
          label: "Completed",
        },
      ]}
      title="Loved by Professionals"
      description="See why top-tier developers and creators trust PulseTrack to own their day."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Start Your Productivity Journey"
      description="Ready to reclaim your time? Send us a message and we'll help you get started."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your goals",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/grey-laptop-with-office-elements_23-2148190003.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="PulseTrack"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
