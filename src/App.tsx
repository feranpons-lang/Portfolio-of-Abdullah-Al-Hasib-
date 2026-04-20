/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Expertise } from './components/Expertise';
import { ExperienceDetailed } from './components/ExperienceDetailed';
import { SkillsEducation } from './components/SkillsEducation';
import { Projects } from './components/Projects';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Testimonials } from './components/Testimonials';
import { AIAssistant } from './components/AIAssistant';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="mesh-bg" />
      <Navbar />
      <main>
        <Hero />
        <Expertise />
        <ExperienceDetailed />
        <SkillsEducation />
        <Projects />
        <Blog />
        <Contact />
        <Testimonials />
      </main>
      <AIAssistant />
      <Footer />
    </div>
  );
}
