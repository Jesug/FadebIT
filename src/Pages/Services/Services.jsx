import React, { useState } from "react";
import { Link } from "react-router-dom";  // ✅ add this line
import "./Services.css";
import {
  FaUserShield,
  FaCode,
  FaPlug,
  FaSearch,
  FaFolderOpen,
  FaShieldAlt,
  FaLaptopCode,
  FaAnchor,
  FaCloud,
  FaAddressCard,
  FaAward,
  FaCreditCard
} from "react-icons/fa";

const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      id: 1,
      icon: <FaUserShield />,
      title: "vCISO (Virtual Chief Information Security Officer) Services",
      preview:
        "Executive-level cybersecurity leadership tailored to your risk profile, regulatory requirements, and budget…",
      full: `In today’s fast-evolving digital landscape, cybersecurity leadership is no longer optional—it’s essential.
        Our vCISO service delivers high-level level security expertise without the overhead of a full-time executive hire, 
        offering a strategic guidance tailored to your unique risk profile, regulatory environment, and operational needs. 
        It further adapts to your business size and budget, giving you access to executive-level security leadership without 
        the full-time cost. When you engage FADEB Engineering Limited as your vCISO, you gain more than a consultant—you gain a strategic ally. We become an extension of your team, helping you navigate complex security challenges, align cybersecurity with business goals, and foster a resilient digital environment.
        Let’s secure your future—one strategic decision at a time.`
    },
    {
      id: 2,
      icon: <FaCode />,
      title: "Secure Code Review Services",
      preview:
        "We uncover hidden vulnerabilities in source code using manual analysis and advanced tooling…",
      full: `Build with confidence—secure from the start. Our Secure Code Review service is designed to uncover hidden vulnerabilities in your application’s source code before attackers do.
        Our cybersecurity specialists dive deep into your codebase to identify flaws that automated scanners often miss. Using a combination of manual analysis and industry-leading tools, we assess your application’s logic, architecture, and implementation to detect:
        •	Injection flaws (e.g., SQL, command, LDAP)
        •	Authentication and session management issues
        •	Insecure cryptographic practices
        •	Authorization bypasses
        •	Data exposure and leakage
        •	Logic errors and insecure coding patterns
        Whether you're launching a new product or securing an existing one, FADEB Engineering Limited brings the expertise to ensure your code is resilient, reliable, and ready for the real world. Let’s make security a core feature—not an afterthought.
        `
    },
    {
      id: 3,
      icon: <FaPlug />,
      title: "API Security Testing Services",
      preview:
        "We identify vulnerabilities in your APIs through simulated real-world attack scenarios…",
      full: `APIs are the backbone of modern digital ecosystems—and a prime target for attackers. Our API Security Testing service is designed to uncover vulnerabilities before they become exploits, ensuring your data and systems remain secure.
        What We Deliver
        At FADEB Engineering Limited, we go beyond surface-level scans. Our cybersecurity experts simulate real-world attack scenarios to rigorously test your APIs for weaknesses such as:
        •	SQL injection
        •	Cross-site scripting (XSS)
        •	Broken authentication
        •	Insecure data exposure
        •	Improper rate limiting
        •	Business logic flaws
        You’ll receive a detailed report outlining all findings, complete with severity ratings, remediation steps, and strategic recommendations to strengthen your API security posture. APIs often expose critical business logic and sensitive data. Without proper security testing, they can become entry points for breaches, data theft, and service disruption.
        Security isn’t just about defense—it’s about resilience. With FADEB Engineering Limited as your API security ally, you’ll gain peace of mind knowing your digital interfaces are fortified against today’s most sophisticated threats.
        `
    },
    {
      id: 4,
      icon: <FaSearch />,
      title: "Fraud & Forensic Review Services",
      preview:
        "We uncover organizational fraud risks through forensic accounting, intelligence, and assessment…",
      full: `Fraud can strike at the heart of any organization—quietly eroding trust, damaging reputations, and causing significant financial loss. At AO Partners, we provide a comprehensive and customised forensic review service designed to uncover, assess, and mitigate fraud risks before they escalate.
        We go beyond traditional forensic methods by combining forensic accounting, forensic technology, and corporate intelligence expertise. Our process begins with a pre-assessment, where we evaluate:
        •	Industry-specific fraud risks
        •	Organizational size and structure
        •	History of past fraud incidents
        •	Areas and activities most vulnerable to misconduct
        •	Likelihood and potential impact of fraud scenarios
        This tailored approach ensures that every review is aligned with your organization’s unique risk profile.
        Fraud is not just a financial risk—it’s a strategic threat. FADEB Engineering Limited equips you with the clarity, evidence, and strategies needed to protect your business, your stakeholders, and your reputation.
        `
    },
    {
      id: 5,
      icon: <FaFolderOpen />,
      title: "Compliance & Risk Management Services",
      preview:
        "Stay ahead of evolving regulations. Reduce operational, financial, and reputational risk…",
      full: `In today’s complex regulatory environment, compliance and risk management are not just obligations—they’re strategic 
      necessities. FADEB Engineering Limited helps organizations stay ahead of evolving laws, regulations, and industry standards while safeguarding 
      against operational, financial, and reputational risks. Non-compliance can lead to costly penalties, reputational damage,
       and loss of stakeholder trust. Effective risk management not only protects your organization but also strengthens resilience, 
       enabling you to seize opportunities with confidence. With deep industry expertise and a proactive approach, we deliver peace of 
       mind by ensuring your business meets today’s requirements and is prepared for tomorrow’s challenges.`
    },
    {
      id: 6,
      icon: <FaShieldAlt />,
      title: "Vulnerability Assessment & Penetration Testing (VAPT)",
      preview:
        "Simulated attacks reveal weaknesses and deliver an actionable roadmap to resilience…",
      full: `Cyber threats are constantly evolving, and knowing where your systems are vulnerable is the first step to defending them. FADEB Engineering Limited Vulnerability Assessment & Penetration Testing (VAPT) service goes beyond surface-level checks to provide a clear picture of your organisation’s true security posture. 
        At the heart of our review is a penetration test—a-controlled simulation of real-world attacks designed to expose weaknesses before adversaries can exploit them. Unlike generic assessments, our methodology is layered and contextual, distinguishing between:
        •  Insider vs. External Threats – Attacks requiring privileged access versus those launched from outside your network.
        •  Attack Objectives – From denial-of-service attempts to data theft, fraud, or information leakage.
        This approach ensures that findings are not just technical details, but meaningful insights tied directly to your business risks. 
        With FADEB Engineering Limited, you don’t just get a list of vulnerabilities—you get a roadmap to resilience. Our team combines deep technical expertise with business acumen, ensuring that every recommendation is actionable, relevant, and aligned with your organisation’s goals.
        `
    },
    {
      id: 7,
      icon: <FaLaptopCode />,
      title: "Internal Control & Technology Audit",
      preview:
        "Evaluate financial, operational, compliance, and IT controls with actionable insight…",
      full: `Strong controls and secure technology are the backbone of a resilient business. AO Partners helps organizations strengthen governance, reduce risk, and ensure compliance with industry standards.
        Our Approach
        •	Internal Control Audits – Assess financial, operational, and compliance controls.
        •	Technology Audits – Evaluate IT infrastructure, security controls, and regulatory alignment.
        •	Actionable Insights – Identify gaps, uncover risks, and provide clear recommendations for improvement.
        Why FADEB Engineering Limited
        We combine deep technical expertise with business insight to deliver more than an audit—we provide a roadmap for stronger controls, smarter technology, and sustainable growth.
        `
    },
    {
      id: 8,
      icon: <FaAnchor />,
      title: "Incident Response Retainer",
      preview:
        "Immediate expert support to minimize cyber incident impact and accelerate recovery…",
      full: `Be prepared before a cyber crisis strikes. FADEB Engineering Limited Incident Response Retainer gives you immediate access to expert support when you need it most.
        Our Services
        •	Rapid Response – Immediate action to contain and minimize impact.
        •	Threat Intelligence – Stay ahead of evolving attack methods.
        •	Response Planning – Tailored playbooks and escalation procedures.
        •	Training & Testing – Equip your team with skills and validate readiness.
        •	Post-Incident Reporting – Root cause analysis and actionable improvements.
        Why FADEB Engineering Limited
        With FADEB Engineering Limited, you gain more than emergency response—you gain a trusted partner who helps you prepare, respond, and recover with speed and confidence.
        `
    },
    {
      id: 9,
      icon: <FaCloud />,
      title: "Cloud Security Services",
      preview:
        "Secure access management, encryption, and compliance support for cloud ecosystems…",
      full: `Protect your data. Secure your cloud. FADEB Engineering Limited delivers tailored cloud security solutions that keep your business safe, compliant, and resilient.
        Our Services
        •	Threat Detection & Response – Proactive monitoring and rapid incident handling.
        •	Data Encryption – End-to-end protection for sensitive information.
        •	Secure Access Management – Strong identity and access controls.
        •	Compliance Support – Guidance to meet GDPR, HIPAA, ISO 27001, and more.
        Why FADEB Engineering Limited
        Our experts stay ahead of evolving threats and regulations, giving you confidence that your cloud environment is secure, compliant, and built for growth.
        `
    },
    {
      id: 10,
      icon: <FaAddressCard />,
      title: "KYC Risk & Control Self-Assessments",
      preview:
        "Strengthen onboarding, monitoring, and regulatory alignment through targeted assessments…",
      full: `Strengthen compliance. Reduce risk. FADEB Engineering Limited helps organizations build robust Know Your Customer (KYC) frameworks through tailored Risk & Control Self-Assessments.
        Our Services
        •	Risk Identification – Spot vulnerabilities in onboarding and ongoing monitoring.
        •	Control Effectiveness Review – Test and validate existing KYC controls.
        •	Improvement Roadmap – Practical steps to close compliance gaps.
        •	Employee Training – Equip staff with the knowledge to follow KYC protocols.
        •	Regulatory Alignment – Ensure adherence to AML and KYC regulations.
        Why FADEB Engineering Limited
        We combine regulatory expertise with industry insight to deliver actionable results—not just reports. With FADEB Engineering Limited, you gain confidence that your KYC processes are effective, compliant, and future-ready.
        `
    },
    {
      id: 11,
      icon: <FaAward />,
      title: "ISO Standards Review & Implementation",
      preview:
        "Align with ISO standards to improve governance, efficiency, and trust…",
      full: `Achieve compliance. Build trust. Drive excellence. FADEB Engineering Limited helps organizations align with ISO standards to strengthen governance, improve efficiency, and gain a competitive edge.
        Our Services
        •	Standards Review – Assess requirements and map them to your processes.
        •	Policy & Procedure Development – Implement tailored frameworks for compliance.
        •	Performance Monitoring – Track and improve against ISO benchmarks.
        •	Audit & Certification Support – Prepare for and coordinate external audits.
        •	Training & Awareness – Equip employees to adopt and uphold ISO standards.
        Why FADEB Engineering Limited
        We go beyond certification—we embed ISO standards into your organization’s DNA. With FADEB Engineering Limited, you gain a partner who ensures compliance while driving long-term business value.
        `
    },
    {
      id: 12,
      icon: <FaCreditCard />,
      title: "PCI DSS Implementation & Compliance",
      preview:
        "Protect cardholder data and simplify PCI certification through expert execution…",
      full: `Protect cardholder data. Simplify compliance. FADEB Engineering Limited helps organizations meet the Payment Card Industry Data Security Standard (PCI DSS) with confidence.
        Our Services
        •	Gap Analysis & Assessment – Identify weaknesses and non-compliance issues.
        •	Security Controls Implementation – Deploy policies and procedures to safeguard data.
        •	Monitoring & Testing – Ongoing scans and penetration testing to ensure compliance.
        •	Audit & Certification Support – Prepare for external QSA assessments with ease.
        •	Training & Awareness – Equip employees with PCI DSS knowledge and best practices.
        Why FADEB Engineering Limited
        We go beyond “checking the box.” Our experts embed PCI DSS compliance into your operations, reducing risk, avoiding penalties, and protecting your reputation.
        `
    },
    {
        id: 13,
        icon: <FaLaptopCode />,
        title: "IT Consulting",
        preview:
          "Transform your IT strategy into a driver of growth, innovation, and operational excellence…",
        full: `Technology should do more than keep the lights on—it should move your business forward. FADEB Engineering Limited IT Consulting Services empower organisations to unlock the full value of their technology investments through strategy, optimization, and innovation.

        Our experts combine deep technical knowledge with business insight to help you design, implement, and manage IT solutions that deliver measurable impact. Whether you’re modernising legacy systems, migrating to the cloud, or strengthening cybersecurity posture, we provide guidance that aligns technology with your long-term goals.

        **Our Core Focus Areas**
        • IT Strategy & Roadmap – Align technology initiatives with business objectives.  
        • Digital Transformation – Drive agility and efficiency through modern tools and automation.  
        • Infrastructure Optimization – Reduce costs and improve system reliability.  
        • Governance, Risk & Compliance (GRC) – Build a secure and compliant IT foundation.  
        • Vendor & Technology Evaluation – Select the right tools for your operational needs.  

        **Why FADEB Engineering Limited**
        We don’t just advise—we partner with you to execute. Our consultants bring a balanced approach, blending strategic foresight with hands-on technical expertise. The result? Smarter decisions, stronger infrastructure, and sustained growth.  

        FADEB Engineering Limited turns your IT from a support function into a strategic advantage.`
    }
  ];

  return (
    <div className="services-container">
      {/* -------- Banner -------- */}
      <div className="services-banner">
        <div className="banner-overlay-two"></div>
        <div className="banner-text">
          <h4 className="services-breadcrumb">
            <Link to="/" className="breadcrumb-home">Home</Link> / SERVICES
          </h4>
          <h1>Our <span>Services</span></h1>
          <p className="services-sub">Delivering Solutions That Work for You</p>
        </div>
      </div>

      {/* -------- Service Cards -------- */}
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.preview}</p>
            <button onClick={() => setActiveService(service)}>Read More…</button>
          </div>
        ))}
      </div>

      {/* -------- Modal -------- */}
      {activeService && (
        <div className="service-modal-overlay">
          <div className="service-modal">
            <button
              className="modal-close"
              onClick={() => setActiveService(null)}
            >
              ✕
            </button>
            <h2>{activeService.title}</h2>
            <p className="modal-text">{activeService.full}</p>
            <button
              className="modal-btn"
              onClick={() => setActiveService(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
