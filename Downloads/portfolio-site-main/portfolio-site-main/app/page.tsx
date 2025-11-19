'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User as UserIcon, Code, Rocket } from 'lucide-react';
import Link from "next/link";

import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  User,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const skills = [
    { name: 'React', level: 70 },
    { name: 'Next.js', level: 65 },
    { name: 'TypeScript', level: 68 },
    { name: 'Tailwind CSS', level: 52 },
    { name: 'Node.js', level: 60 },
    { name: 'MySQL', level: 75 },
    { name: 'SpringBoot', level: 65 },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce solution and real-time inventory management.',
      tags: ['Next.js', 'SpringBoot', 'MySQL'],
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Tution class solution webApp',
      description:
        'A full-stack web application for managing tasks efficiently, featuring QR-based attendance, automated invoicing, and real-time performance analysis. Built with modern technologies for smooth user experience and scalability.',
      tags: ['Next.js', 'SpringBoot', 'MySql'],
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'HRM Management',
      description:
        'Data visualization dashboard with interactive charts and comprehensive reporting .',
      tags: ['Next.js', 'SpringBoot', 'MySql'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent animate-in fade-in slide-in-from-left duration-500">
              Wellcome
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map(
                (section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize transition-all duration-300 hover:text-blue-600 ${
                      activeSection === section
                        ? 'text-blue-600 font-semibold'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {section}
                  </button>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t animate-in slide-in-from-top duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'skills', 'projects', 'contact'].map(
                (section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left px-3 py-2 capitalize hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
                  >
                    {section}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-4 pt-16"
      >
       <div className="relative">

  {/* LEFT SIDE IMAGE — overlapping text */}
 

  <div className="max-w-4xl mx-auto text-center">

    
  <div className="max-w-4xl mx-auto flex items-center justify-center gap-10">

  {/* LEFT SIDE IMAGE — moved right 4mm */}
  <img
    src="/photo.png"
    alt="My Photo"
    className="w-40 h-40 rounded-full object-cover shadow-xl border-4 border-white -translate-y-3 translate-x-3"
  />

  {/* RIGHT SIDE TEXT */}
  <div className="text-center">
    <div className="animate-in fade-in slide-in-from-bottom duration-700 delay-100">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent animate-pulse">
        Charith Jayashan
      </h1>
    </div>

    <div className="animate-in fade-in slide-in-from-bottom duration-700 delay-300">
      <p className="text-xl sm:text-2xl md:text-3xl text-slate-600 dark:text-slate-300 mb-8">
        Full Stack Developer & UI/UX Designer
      </p>
    </div>
  </div>

</div>

    <div className="animate-in fade-in slide-in-from-bottom duration-700 delay-500">
      <p className="text-lg text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
        Crafting beautiful, functional web experiences with modern
        technologies.
      </p>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom duration-700 delay-700">
      <Button
        size="lg"
        onClick={() => scrollToSection('projects')}
        className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 hover:scale-105 hover:shadow-lg"
      >
        View My Work
      </Button>
      <Button
        size="lg"
        variant="outline"
        onClick={() => scrollToSection('contact')}
        className="hover:scale-105 transition-all duration-300"
      >
        Get In Touch
      </Button>
    </div>

    <div className="mt-16 animate-bounce">
      <ChevronDown
        className="mx-auto text-slate-400 cursor-pointer"
        size={32}
        onClick={() => scrollToSection('about')}
      />
    </div>
  </div>

</div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800 dark:text-slate-100">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-left duration-700 delay-200">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <User className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-semibold">Who I Am</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                 <div className="max-w-4xl mx-auto space-y-8">

        {/* Who I Am */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <UserIcon className="w-8 h-8 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                Who I Am
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                I’m a <strong>Computer Science graduate</strong> with a strong passion for 
                <strong> full-stack web development</strong>. I began my professional journey as an 
                <strong> SQA Automation Intern at Dialog Axiata</strong>, where I gained hands-on experience 
                in software testing and automation tools.
              </p>
            </div>
          </div>
        </div>

        {/* Development Journey */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <Code className="w-8 h-8 text-green-600 dark:text-green-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                My Development Journey
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                After completing my internship, I started working independently on 
                <strong> full-stack projects</strong> and <strong>freelance web applications</strong>. 
                My journey began with <strong>JavaScript</strong>, where I built small web apps, 
                and then evolved into using modern frameworks like <strong>React</strong> and 
                <strong> Next.js</strong> for front-end development.
              </p>
            </div>
          </div>
        </div>

        {/* Back-End Experience */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <Rocket className="w-8 h-8 text-yellow-600 dark:text-yellow-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                Back-End Experience
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                With the <strong>Java programming experience</strong> I gained at university, 
                I chose <strong>Spring Boot</strong> as my preferred <strong>back-end framework</strong>. 
                It allows me to design and build <strong>scalable</strong> and <strong>reliable</strong> 
                web applications with powerful architecture and efficient performance.
              </p>
            </div>
          </div>
        </div>

      </div>
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in slide-in-from-right duration-700 delay-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-teal-500 to-green-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-semibold">Education</h3>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
  <section className="py-12 px-6 md:px-16 bg-white dark:bg-slate-900">
      <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center">
        Education & Internship
      </h2>

      <div className="max-w-4xl mx-auto space-y-8">

        {/* Degree */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                BSc (Computer Science)
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                University of Sri Jayawardenepura – Faculty of Applied Sciences
              </p>
            </div>
          </div>
        </div>

        {/* Internship */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <Briefcase className="w-8 h-8 text-green-600 dark:text-green-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                Internship – Dialog Axiata PLC
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                <strong>SQA Automation Intern (6 Months)</strong> – 2023
              </p>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Gained experience in test automation, scripting, and collaborative development using tools such as
                <span className="font-medium"> Selenium, JIRA, Confluence,</span> and <span className="font-medium">TestNG</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Advanced Level */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                G.C.E. Advanced Level (2017)
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Hanwella Rajasinghe Central College
              </p>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Combined Mathematics (B), Physics (C), Chemistry (B)
              </p>
            </div>
          </div>
        </div>

        {/* Ordinary Level */}
        <div className="bg-slate-50 dark:bg-slate-800 shadow-sm rounded-2xl p-6 hover:shadow-md transition duration-500">
          <div className="flex items-start gap-4">
            <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                G.C.E. Ordinary Level (2013)
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Panagoda Parakrama College
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-white/50 dark:bg-slate-800/50"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800 dark:text-slate-100">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="animate-in fade-in slide-in-from-left duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                    {skill.name}
                  </span>
                  <span className="text-sm text-slate-500">{skill.level}%</span>
                </div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-1000 ease-out hover:from-blue-500 hover:to-cyan-400"
                    style={{
                      width: `${skill.level}%`,
                      animation: 'slideIn 1s ease-out',
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800 dark:text-slate-100">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-in fade-in zoom-in duration-700"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      View Project
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="hover:scale-105 transition-transform duration-200"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-4 py-20 bg-white/50 dark:bg-slate-800/50"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-in fade-in slide-in-from-bottom duration-700">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800 dark:text-slate-100">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-12">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your visions.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 animate-in fade-in zoom-in duration-700 delay-300">
            <Button
  size="lg"
  asChild
  className="group bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 hover:scale-105 hover:shadow-lg"
>
  <a href="mailto:charithjc97@gmail.com">
    <Mail className="mr-2 group-hover:rotate-12 transition-transform duration-300" />
    Email Me
  </a>
</Button>
            <Button
              size="lg"
              variant="outline"
              className="group hover:scale-105 transition-all duration-300"
            >
              <Github className="mr-2 group-hover:rotate-12 transition-transform duration-300" />
              GitHub
            </Button>
              <div className="flex gap-4">
      <Link
        href="https://www.linkedin.com/in/charith-jayashan-635201246"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button
          size="lg"
          variant="outline"
          className="group hover:scale-105 transition-all duration-300"
        >
          <Linkedin className="mr-2 group-hover:rotate-12 transition-transform duration-300" />
          LinkedIn
        </Button>
      </Link>
    </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-600 dark:text-slate-400">
          <p>© 2025 Charith Jayashan. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideIn {
          from {
            width: 0%;
          }
          to {
            width: var(--final-width);
          }
        }
      `}</style>
    </div>
  );
}
