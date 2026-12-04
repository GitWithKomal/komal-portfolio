
const infrastructureAreas = [
  {
    number: "01",
    title: "AWS Cloud & Container Deployment",
    description:
      "Work with three AWS deployment approaches across CloudShip, BuildOrbit and QuickServe: ECS Fargate for managed containers, EKS for Kubernetes orchestration, and EC2 for application deployment. Use Amazon ECR, IAM and AWS Systems Manager across the relevant workflows.",
    tools: [
      "AWS",
      "ECS Fargate",
      "Amazon EKS",
      "EC2",
      "Amazon ECR",
      "IAM",
      "AWS SSM",
    ],
  },
  {
    number: "02",
    title: "CI/CD & DevSecOps Automation",
    description:
      "Build delivery workflows using GitHub Actions and Jenkins. Implement automated testing, Docker builds, registry publishing, Trivy vulnerability scanning, deployment approval and health verification across CloudShip, OpsPulse and the Jenkins pipeline.",
    tools: [
      "GitHub Actions",
      "Jenkins",
      "Trivy",
      "SonarQube Cloud",
      "Pytest",
      "Supertest",
      "GHCR",
    ],
  },
  {
    number: "03",
    title: "Containers & Image Registries",
    description:
      "Build and run containerized applications, configure Docker health checks and non-root execution, and publish application images to Amazon ECR and GitHub Container Registry. Apply container workflows across AWS and local deployment environments.",
    tools: [
      "Docker",
      "Docker Compose",
      "Amazon ECR",
      "GHCR",
      "Container Health Checks",
    ],
  },
  {
    number: "04",
    title: "Kubernetes, Helm & GitOps",
    description:
      "Work with Kubernetes deployments, Services, replicas, probes and resource configuration. BuildOrbit covers an historically completed EKS deployment, OpsPulse uses Kind with Helm and Argo CD, and QuickServe includes separate local Minikube exercises.",
    tools: [
      "Kubernetes",
      "Amazon EKS",
      "Kind",
      "Minikube",
      "Helm",
      "Argo CD",
    ],
  },
  {
    number: "05",
    title: "Infrastructure as Code & Cloud Security",
    description:
      "Use Terraform to provision AWS infrastructure for CloudShip and BuildOrbit, including networking, IAM and container orchestration resources. Apply GitHub OIDC federation for AWS access in CloudShip and QuickServe instead of storing long-lived AWS credentials.",
    tools: [
      "Terraform",
      "AWS VPC",
      "Subnets",
      "IAM",
      "OIDC",
      "Security Groups",
    ],
  },
  {
    number: "06",
    title: "Monitoring, Logging & Observability",
    description:
      "Use Amazon CloudWatch for CloudShip application logs and Prometheus with Grafana for application monitoring in OpsPulse and BuildOrbit. Separately practise Blackbox Exporter and Alertmanager in a local monitoring environment.",
    tools: [
      "CloudWatch",
      "Prometheus",
      "Grafana",
      "Alertmanager",
      "Blackbox Exporter",
    ],
  },
  {
    number: "07",
    title: "Configuration Management",
    description:
      "Use Ansible inventories and playbooks to configure remote Ubuntu hosts, install and configure NGINX, validate services and verify repeatable execution through a separate configuration-management lab.",
    tools: ["Ansible", "Ubuntu", "SSH", "YAML", "NGINX"],
  },
  {
    number: "08",
    title: "Linux & Web Infrastructure",
    description:
      "Work with Ubuntu Linux, command-line operations, permissions, networking, web servers and service troubleshooting. Practise NGINX configuration and resolve port conflicts involving Apache.",
    tools: ["Linux", "Ubuntu", "NGINX", "Apache", "Bash"],
  },
];

const featuredProjects = [
  {
    number: "01",
    title: "CloudShip",
    category: "AWS ECS FARGATE · TERRAFORM · SECURE CI/CD",
    description:
      "A containerized FastAPI application deployed to AWS ECS Fargate using Terraform and GitHub Actions. The CI workflow runs Pytest and builds the Docker image, while a manually triggered deployment workflow uses GitHub OIDC and AWS IAM to publish a commit-tagged image to Amazon ECR and update the ECS service. CloudWatch collects application logs. The deployment was successfully verified, and AWS resources were subsequently destroyed to avoid ongoing charges.",
    tools: [
      "Python",
      "FastAPI",
      "Docker",
      "Terraform",
      "AWS ECS Fargate",
      "Amazon ECR",
      "GitHub Actions",
      "OIDC",
      "IAM",
      "CloudWatch",
      "Pytest",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/GitWithKomal/CloudShip",
      },
      {
        label: "CI/CD Workflows",
        href: "https://github.com/GitWithKomal/CloudShip/actions",
      },
      {
        label: "Terraform",
        href: "https://github.com/GitWithKomal/CloudShip/tree/main/terraform",
      },
      {
        label: "Deployment Evidence",
        href: "https://github.com/GitWithKomal/CloudShip/tree/main/docs/screenshots",
      },
    ],
  },
  {
    number: "02",
    title: "OpsPulse",
    category: "KUBERNETES · GITOPS · MONITORING",
    description:
      "A GitOps-based application delivery workflow for a FastAPI service deployed to a local Kind Kubernetes cluster. GitHub Actions runs automated tests, builds and scans Docker images with Trivy, and publishes them to GHCR. Helm manages the Kubernetes application configuration, while Argo CD synchronizes the desired state from Git. Prometheus and Grafana provide application metrics and monitoring.",
    tools: [
      "Python",
      "FastAPI",
      "Docker",
      "GitHub Actions",
      "GHCR",
      "Trivy",
      "Kind",
      "Kubernetes",
      "Helm",
      "Argo CD",
      "Prometheus",
      "Grafana",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/GitWithKomal/OpsPulse",
      },
      {
        label: "CI/CD Workflows",
        href: "https://github.com/GitWithKomal/OpsPulse/actions",
      },
      {
        label: "Helm Configuration",
        href: "https://github.com/GitWithKomal/OpsPulse/tree/main/helm/opspulse",
      },
      {
        label: "Argo CD Configuration",
        href: "https://github.com/GitWithKomal/OpsPulse/tree/main/argocd",
      },
      {
        label: "Implementation Evidence",
        href: "https://github.com/GitWithKomal/OpsPulse/tree/main/screenshots",
      },
    ],
  },
  {
    number: "03",
    title: "Jenkins CI/CD Pipeline",
    category: "JENKINS · DEVSECOPS · CONTROLLED DEPLOYMENT",
    description:
      "A Jenkins-driven CI/CD pipeline for a Node.js application covering source checkout, dependency installation, syntax validation, automated tests, Docker image creation, Trivy vulnerability scanning and GHCR publishing. A manual approval stage controls deployment, followed by container health verification and rollback handling. GitHub Actions performs repository-level validation, while SonarQube Cloud runs separate code-quality analysis.",
    tools: [
      "Node.js",
      "Express",
      "Jenkins",
      "Jenkinsfile",
      "Docker",
      "GHCR",
      "Trivy",
      "GitHub Actions",
      "SonarQube Cloud",
      "Supertest",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/GitWithKomal/jenkins-ci-cd-pipeline",
      },
      {
        label: "Jenkinsfile",
        href: "https://github.com/GitWithKomal/jenkins-ci-cd-pipeline/blob/main/Jenkinsfile",
      },
      {
        label: "GitHub Actions",
        href: "https://github.com/GitWithKomal/jenkins-ci-cd-pipeline/actions",
      },
      {
        label: "Dockerfile",
        href: "https://github.com/GitWithKomal/jenkins-ci-cd-pipeline/blob/main/Dockerfile",
      },
    ],
  },
  {
    number: "04",
    title: "BuildOrbit",
    category: "CLOUD-NATIVE CAPSTONE · AWS EKS",
    description:
      "A multi-tier application deployment project comprising a React frontend, Node.js and Express backend, and MongoDB database. Demonstrates Terraform-based AWS VPC, subnet, IAM and EKS infrastructure provisioning, Docker containerization, Amazon ECR image storage and Kubernetes application deployment. Helm, Prometheus and Grafana support the deployment and monitoring setup. The EKS deployment was completed historically; the GitHub Pages dashboard presents the architecture and evidence.",
    tools: [
      "AWS",
      "Terraform",
      "VPC",
      "Amazon EKS",
      "Amazon ECR",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "React",
      "Node.js",
      "MongoDB",
    ],
    links: [
      {
        label: "Live Dashboard",
        href: "https://gitwithkomal.github.io/BuildOrbit/",
      },
      {
        label: "Source Code",
        href: "https://github.com/GitWithKomal/BuildOrbit",
      },
      {
        label: "CI/CD Workflows",
        href: "https://github.com/GitWithKomal/BuildOrbit/actions",
      },
      {
        label: "Deployment Proof",
        href: "https://github.com/GitWithKomal/BuildOrbit/actions/runs/44269829107",
      },
      {
        label: "Evidence Screenshots",
        href: "https://github.com/GitWithKomal/BuildOrbit/tree/main/public/evidence",
      },
    ],
  },
  {
    number: "05",
    title: "QuickServe",
    category: "AWS EC2 · CI/CD · DEPLOYMENT AUTOMATION",
    description:
      "A containerized application delivery workflow using GitHub Actions, Docker and GitHub Container Registry. The AWS deployment uses GitHub OIDC to assume an IAM role and AWS Systems Manager to execute remote deployment commands on EC2. The deployment was successfully tested, including application access verification. Separate repository labs cover Jenkins image publishing, local Kubernetes and Helm exercises, Ansible configuration management and monitoring.",
    tools: [
      "Docker",
      "NGINX",
      "GitHub Actions",
      "Jenkins",
      "GHCR",
      "AWS EC2",
      "OIDC",
      "IAM",
      "AWS SSM",
      "Kubernetes",
      "Helm",
      "Ansible",
      "Prometheus",
      "Grafana",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/GitWithKomal/QuickServe",
      },
      {
        label: "Live Application",
        href: "https://gitwithkomal.github.io/QuickServe/",
      },
      {
        label: "CI/CD Workflows",
        href: "https://github.com/GitWithKomal/QuickServe/actions",
      },
      {
        label: "AWS Deployment Proof",
        href: "https://github.com/GitWithKomal/QuickServe/actions/runs/42997207347",
      },
      {
        label: "Kubernetes Configuration",
        href: "https://github.com/GitWithKomal/QuickServe/tree/main/k8s",
      },
    ],
  },
];

function DevOps() {
  return (
    <section id="devops" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-[var(--accent-soft)]">
            DEVOPS & INFRASTRUCTURE
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            From code to deployment.
          </h2>

          <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">
            Building practical experience across AWS cloud infrastructure,
            CI/CD automation, containerization, Kubernetes, GitOps, security,
            infrastructure as code, configuration management and observability
            through hands-on projects and labs.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {infrastructureAreas.map((area) => (
            <article
              key={area.number}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:border-[var(--accent)] sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm font-medium text-[var(--accent-soft)] transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(124,92,255,0.45)]">
                  {area.number}
                </span>

                <span className="h-px w-10 bg-[var(--border)] transition-colors duration-300 group-hover:bg-[var(--accent)]" />
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight">
                {area.title}
              </h3>

              <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
                {area.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {area.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:text-[var(--text-primary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[var(--accent-soft)]">
              SELECTED IMPLEMENTATIONS
            </p>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              DevOps projects in practice.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
              Five projects covering AWS deployment, GitOps, CI/CD security
              and cloud-native infrastructure, with source code and
              implementation evidence.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {featuredProjects.map((project) => (
              <article
                key={project.number}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:border-[var(--accent)] sm:p-9"
              >
                <div className="flex flex-col gap-6">
                  <div className="max-w-4xl">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-mono text-sm font-medium text-[var(--accent-soft)]">
                        {project.number}
                      </span>

                      <p className="font-mono text-xs tracking-wider text-[var(--accent-soft)]">
                        {project.category}
                      </p>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-soft)]"
                      >
                        {link.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DevOps;
