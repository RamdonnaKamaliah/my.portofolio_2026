import { useState } from "react";


function Experience() {

   const [isOpen, setIsOpen] = useState<boolean>(false);
   const [isOpenBpmsph, setIsOpenBpmsph] = useState<boolean>(false);

    return(
        <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
            <div>
                <h2 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" className="font-mono text-ink/60 text-sm">05 / Experience</h2>
            </div>

        {/* BENTANG */}

            <div data-aos="fade-up-left" className="mt-4 rounded-2xl border-2 border-surface bg-surface/40 p-5 sm:p-6">
  {/* Header Perusahaan + Tombol Panah di Pinggir Kanan */}
  <div className="flex items-start sm:items-center justify-between gap-4">
    <div className="flex items-center gap-4">
      <img
        src="./img/company.png"
        alt="Logo"
        className="w-12 h-12 rounded-lg object-cover bg-ink/10 shrink-0"
      />
      <div>
        <h3 className="text-lg font-semibold text-ink">
          PT. Bentang Altur Teknologia
        </h3>
        <p className="text-sm text-ink/60">Full-time · 4 bln</p>
        <p className="text-sm text-ink/60">
          East Jakarta, Jakarta, Indonesia · On-site
        </p>
      </div>
    </div>

    {/* Tombol Panah Modern di Pinggir Kanan */}
    <button
      type="button"
      onClick={() => setIsOpen(!isOpen)}
      aria-expanded={isOpen}
      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-ink/15 bg-surface/60 text-xs font-mono text-ink/80 hover:text-ink hover:border-primary/50 hover:bg-primary/5 active:scale-95 transition-all duration-200 cursor-pointer"
      title={isOpen ? "Sembunyikan posisi" : "Lihat posisi"}
    >
      <span className="hidden sm:inline">
        {isOpen ? "Tutup" : "4 Posisi"}
      </span>
      <svg
        className={`w-4 h-4 text-primary transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  </div>

  {/* Daftar Posisi Kerja */}
  {isOpen && (
    <ol className="relative mt-6 ml-1.5 space-y-8 [&>li:last-child>.line]:hidden">
      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">Technical Troubleshooting</h4>
        <p className="text-sm text-ink/60">Jun 2026 – Sep 2026 · 4 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          Responsible for analyzing, tracing, and troubleshooting advanced issues in web applications reported by end users. Utilizes SQL queries for database validation and performs data extraction, transformation, and loading (basic ETL) processes to ensure data integrity and efficiently resolve technical issues.
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Extract, Transform, Load (ETL), Database Validation dan +4 skill
        </p>
      </li>

      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">Master Data & System Administration</h4>
        <p className="text-sm text-ink/60">Jun 2026 – Sep 2026 · 4 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          Manage, update, and configure the system’s master data with precision and accuracy. Ensure that data flows between modules are synchronized to support the stability of daily operations and prevent data discrepancies in the main system.
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Master data, Management, System Administration, Data Integrity dan +3 skill
        </p>
      </li>

      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">AI Data Preparation & Model Testing</h4>
        <p className="text-sm text-ink/60">Jun 2026 – Sep 2026 · 4 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          Played a key role in developing an artificial intelligence (AI) model for product recognition, ranging from labeling and annotating product image datasets, executing AI model training scripts, to testing and evaluating the accuracy of detection results (model testing & evaluation)
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Master data, Management, System Administration, Data Integrity dan +3 skill
        </p>
      </li>

      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">Leadership & Mentorship</h4>
        <p className="text-sm text-ink/60">Jun 2026 – Sep 2026 · 4 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          A mentor who guides, supervises, and assigns daily tasks to interns. The mentor provides basic technical training, monitors the quality of their work on operational tasks, and helps them develop their technical skills.
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Master data, Management, System Administration, Data Integrity dan +3 skill
        </p>
      </li>
    </ol>
  )}
</div>

{/* BPMSPH */}

          <div data-aos="fade-up-right" className="mt-4 rounded-2xl border-2 border-surface bg-surface/40 p-5 sm:p-6">
  {/* Header Perusahaan + Tombol Panah di Pinggir Kanan */}
  <div className="flex items-start sm:items-center justify-between gap-4">
    <div className="flex items-center gap-4">
      <img
        src="./img/logo_bpmsph.jpeg"
        alt="Logo"
        className="w-12 h-12 rounded-lg object-cover bg-ink/10 shrink-0"
      />
      <div>
        <h3 className="text-lg font-semibold text-ink">
          Balai Pengujian Mutu dan Sertifikasi Produk Hewan
        </h3>
        <p className="text-sm text-ink/60">Intern · 5 bln</p>
        <p className="text-sm text-ink/60">Bogor, Indonesia · On-site</p>
      </div>
    </div>

    {/* Tombol Panah Modern di Pinggir Kanan */}
    <button
      type="button"
      onClick={() => setIsOpenBpmsph(!isOpenBpmsph)}
      aria-expanded={isOpenBpmsph}
      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-ink/15 bg-surface/60 text-xs font-mono text-ink/80 hover:text-ink hover:border-primary/50 hover:bg-primary/5 active:scale-95 transition-all duration-200 cursor-pointer"
      title={isOpenBpmsph ? "Sembunyikan posisi" : "Lihat posisi"}
    >
      <span className="hidden sm:inline">
        {isOpenBpmsph ? "Tutup" : "3 Posisi"}
      </span>
      <svg
        className={`w-4 h-4 text-primary transition-transform duration-300 ${
          isOpenBpmsph ? "rotate-180" : ""
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  </div>

  {/* Daftar Posisi Kerja */}
  {isOpenBpmsph && (
    <ol className="relative mt-6 ml-1.5 space-y-8 [&>li:last-child>.line]:hidden">
      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">Backend Developer</h4>
        <p className="text-sm text-ink/60">Agust 2025 – Des 2025 · 5 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          Responsible for designing and developing the SILALA backend system using Laravel, ensuring a clean architecture and optimal platform performance. Developed and maintained robust RESTful APIs to enable seamless, high-responsive integration with mobile applications, while managing and optimizing MySQL database schemas to ensure data integrity. Implemented core functionalities including secure user authentication, strict data validation, and comprehensive CRUD operations. Actively performed API endpoint testing and debugging to deliver stable, bug-free backend services, utilizing GitLab for version control to maintain structured code repositories and collaborative development workflows.
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Database Management System (DBMS), Debugging, Rest API, MySQL, PHP, Laravel dan +4 skill
        </p>
      </li>

      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">UI / UX Design</h4>
        <p className="text-sm text-ink/60">Agust 2025 – Des 2025 · 5 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          Served as a UI/UX Designer, responsible for designing intuitive, user-centered interface layouts and visual flows. Conducted user research, created wireframes, low-to-high fidelity prototypes, and interactive mockups to ensure an optimal user experience. Defined visual hierarchy, design components, and interactive elements to deliver consistent, clear, and responsive design systems across web and mobile platforms prior to development.
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Responsive Web Design, Figma, User Interface Design, Wireframing, Prototyping dan +3 skill
        </p>
      </li>

      <li className="relative ml-8">
        <span className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-primary"></span>
        <span className="line absolute -left-[19px] top-[22px] -bottom-[34px] w-0.5 bg-ink/15"></span>

        <h4 className="font-semibold text-ink">System Analyst</h4>
        <p className="text-sm text-ink/60">Agust 2025 – Des 2025 · 5 bln</p>

        <p className="desc line-clamp-2 text-sm text-ink/80 leading-relaxed mt-2">
          Served as a System Analyst, responsible for analyzing system requirements and creating structured technical documentation. Gathered user requirements, mapped business process workflows through flowcharts, and designed UML diagrams, including Use Case diagrams, to define precise application functionality and scope prior to implementation.
        </p>
        <button type="button" data-more aria-expanded="false" className="text-sm text-primary hover:underline mt-1">
          more
        </button>

        <p className="mt-3 flex items-start gap-2 font-mono text-xs text-ink/80">
          <svg className="w-3.5 h-3.5 mt-0.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 5h12l3 5l-9 10l-9 -10z" />
          </svg>
          Flowchart Design, Business Process Mapping, UML Diagramming, Requirements Gathering, Systems Analysis dan +3 skill
        </p>
      </li>
    </ol>
  )}
</div>

</section>
    );
}

export default Experience;