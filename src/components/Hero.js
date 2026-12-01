import React from 'react';
import { ArrowDown, Github, Linkedin, MapPin } from 'lucide-react';
import { personalInfo } from '../data/cvData';

const Hero = () => (
  <section aria-labelledby="profile-name" className="border-b border-slate-200 bg-slate-50 pt-16">
    <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 sm:px-10 sm:py-16 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 lg:py-24">
      <div className="min-w-0">
        <p className="mb-3 text-sm font-semibold tracking-wide text-blue-800">{personalInfo.title}</p>
        <h1 id="profile-name" className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          {personalInfo.name}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
          {personalInfo.summary}
        </p>

        <dl className="mt-7 grid max-w-xl gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-slate-900">Siemens Mobility</dt>
            <dd className="mt-1 text-sm text-slate-600">Ciberseguridad en I+D ferroviaria</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-slate-900">Universidad Rey Juan Carlos</dt>
            <dd className="mt-1 text-sm text-slate-600">Profesora asociada y tutora de TFG</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#timeline" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-800 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800">
            Ver trayectoria <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#contacto" className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-800 hover:text-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800">
            Contacto
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden="true" />{personalInfo.location}</span>
          <a href={`https://${personalInfo.linkedin}`} className="inline-flex items-center gap-1.5 hover:text-blue-800 hover:underline" target="_blank" rel="noopener noreferrer">
            <Linkedin className="h-4 w-4" aria-hidden="true" />LinkedIn
          </a>
          <a href={`https://${personalInfo.github}`} className="inline-flex items-center gap-1.5 hover:text-blue-800 hover:underline" target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" aria-hidden="true" />GitHub
          </a>
        </div>
      </div>

      <img
        src={personalInfo.avatar}
        alt={personalInfo.name}
        width="288"
        height="288"
        className="order-first h-24 w-24 rounded-2xl border border-slate-200 object-cover sm:h-32 sm:w-32 md:order-none md:h-56 md:w-56 lg:h-72 lg:w-72"
      />
    </div>
  </section>
);

export default Hero;
