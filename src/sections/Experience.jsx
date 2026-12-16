import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Freelance Software Developer",
    type: "Part-time / Independent",
    duration: "~6–7 months",
    description:
      "Worked on web development projects based on client and project requirements, contributing across frontend and backend development.",
    responsibilities: [
      "Built and modified web application features based on client requirements.",
      "Implemented functionality, fixed issues and worked across frontend and backend code.",
      "Worked directly with project owners to understand requirements and deliver changes.",
    ],
  },
  {
    number: "02",
    role: "Full Stack Developer Intern",
    company: "Unified Mentor",
    type: "Internship",
    duration: "June - September 2026",
    description:
      "Developed full-stack applications as part of a software development internship, working across frontend, backend, authentication and database functionality.",
    responsibilities: [
      "Developed Veyra, a roadside assistance and mechanic booking platform.",
      "Developed FinHabit, a finance and habit tracking application.",
      "Worked with React, Node.js, Express, MongoDB and REST APIs across both projects.",
    ],
  },
];

const credentials = [
  {
    number: "01",
    label: "AWS COURSE COMPLETION",
    title: "Getting Started with DevOps on AWS",
    issuer: "AWS Training & Certification",
    date: "DECEMBER 16, 2026",
    description:
      "Completed AWS Training & Certification coursework focused on getting started with DevOps practices on AWS.",
    icon: "AWS",
    links: [
      {
        label: "View Certificate",
        href: "/certificates/aws-getting-started-with-devops.pdf",
      },
    ],
  },
  {
    number: "02",
    label: "DEVOPS TRAINING CREDENTIAL",
    title: "Certified DevOps Associate",
    issuer: "Cloud Train",
    description:
      "Completed DevOps training covering Linux, AWS, Git, Jenkins, Ansible, Docker and Kubernetes.",
    icon: "✳",
    tags: ["Linux", "AWS", "Git", "Jenkins", "Ansible", "Docker", "Kubernetes"],
    links: [
      {
        label: "View Certificate",
        href: "/certificates/cloud-train-devops-associate.pdf",
      },
    ],
  },
  {
    number: "03",
    label: "IBM COURSE CERTIFICATE",
    title: "Introduction to Cloud Computing",
    issuer: "IBM · Coursera",
    date: "DECEMBER 15, 2026",
    description:
      "Completed an IBM-authorized course introducing cloud computing concepts, service models, virtualization and cloud-native technologies.",
    icon: "IBM",
    links: [
      {
        label: "Coursera Certificate",
        href: "/certificates/ibm-introduction-to-cloud-computing.pdf",
      },
      {
        label: "Credly Badge PDF",
        href: "/certificates/ibm-cloud-computing-credly-badge.pdf",
      },
      {
        label: "Coursera Verification",
        href: "https://coursera.org/verify/XEW3KX6QBSO3",
        external: true,
      },
      {
        label: "Verify on Credly",
        href: "https://www.credly.com/badges/a70cdf20-f6d4-408b-8a64-6e8135bf00ec/public_url",
        external: true,
      },
    ],
  },
  {
    number: "04",
    label: "AWS EDUCATE TRAINING BADGE",
    title: "Introduction to Cloud 101",
    issuer: "AWS Educate",
    description:
      "Earned an AWS Educate learning badge covering foundational cloud computing concepts through AWS training.",
    icon: "AWS",
    image: "/certificates/aws-educate-introduction-to-cloud-training-badge.png",
    links: [
      {
        label: "View Badge",
        href: "https://www.credly.com/badges/e64ee178-f581-4df3-9bd9-f4477c7273cc/public_url",
        external: true,
      },
    ],
  },
  {
    number: "05",
    label: "IBM COURSE CERTIFICATE",
    title: "Introduction to DevOps",
    issuer: "IBM · Coursera",
    date: "NOVEMBER 2, 2026",
    description:
      "Completed an IBM-authorized course covering foundational DevOps concepts, practices and workflows.",
    icon: "IBM",
    links: [
      {
        label: "View Certificate",
        href: "/certificates/ibm-introduction-to-devops.pdf",
      },
      {
        label: "Verify Credential",
        href: "https://coursera.org/verify/06XQULOFDG83",
        external: true,
      },
    ],
  },
  {
    number: "06",
    label: "DEVELOPMENT COURSE",
    title: "Full Stack Web Development with MERN Stack & GenAI 2026",
    issuer: "Udemy · Masynctech Coding School",
    description:
      "Completed extensive training in full-stack web development, covering frontend interfaces, backend development, APIs, database integration and Generative AI concepts.",
    icon: "U",
    links: [
      {
        label: "View Certificate",
        href: "/certificates/udemy_certificate.pdf",
      },
    ],
  },
];

function CredentialCard({ credential }) {
  return (
    <article className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--accent)] sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)]">
          {credential.image ? (
            <img
              src={credential.image}
              alt={`${credential.title} badge`}
              className="h-full w-full object-contain"
            />
          ) : (
            <span
              aria-hidden="true"
              className={`text-xl font-semibold ${
                credential.icon === "✳"
                  ? "text-2xl text-[var(--accent-soft)]"
                  : "text-[var(--accent-soft)]"
              }`}
            >
              {credential.icon}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <p className="font-mono text-xs tracking-wider text-[var(--accent-soft)]">
            {credential.label}
          </p>

          <h4 className="mt-2 text-lg font-semibold tracking-tight">
            {credential.title}
          </h4>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {credential.issuer}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-6 text-[var(--text-secondary)]">
        {credential.description}
      </p>

      {credential.date && (
        <p className="mt-4 font-mono text-xs text-[var(--text-secondary)]">
          COMPLETED · {credential.date}
        </p>
      )}

      {credential.tags && (
        <div className="mt-5 flex flex-wrap gap-2">
          {credential.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--border)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 pt-6">
        {credential.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-soft)] transition-colors hover:text-white"
          >
            {link.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-[var(--accent-soft)]">
            EXPERIENCE
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Where I've applied my skills.
          </h2>

          <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">
            Practical software development experience through freelance work and
            a structured development internship.
          </p>
        </div>

        <div className="mt-14 space-y-5">
          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                <div className="flex shrink-0 items-start gap-4 lg:w-52">
                  <span className="font-mono text-sm font-medium text-[var(--accent-soft)]">
                    {experience.number}
                  </span>

                  <div>
                    <p className="text-xs font-mono text-[var(--text-secondary)]">
                      {experience.duration}
                    </p>

                    <p className="mt-2 text-xs font-mono text-[var(--text-secondary)]">
                      {experience.type}
                    </p>
                  </div>
                </div>

                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {experience.role}
                    </h3>

                    {experience.company && (
                      <span className="text-sm text-[var(--text-secondary)]">
                        · {experience.company}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                    {experience.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {experience.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {experience.company === "Unified Mentor" && (
                    <div className="mt-6">
                      <a
                        href="/certificates/Certificate.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-soft)] transition-colors hover:text-white"
                      >
                        View Internship Certificate
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="font-mono text-sm text-[var(--accent-soft)]">
              CREDENTIALS
            </p>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Certifications &amp; Technical Training.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
              Technical courses, training credentials and digital badges
              covering AWS, DevOps, cloud computing and full-stack development.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {credentials.map((credential) => (
              <CredentialCard key={credential.number} credential={credential} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
