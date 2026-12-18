import React, { Suspense, useMemo, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import {
  ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Phone,
  ShieldCheck, Network, LockKeyhole, Activity, Server, Terminal,
  GraduationCap, Award, BriefcaseBusiness, Menu, X, ExternalLink,
  Cpu, Radar, Cable, Globe2, ChevronRight
} from 'lucide-react'
import './styles.css'
import { ShieldScene, GlobeScene, TopologyScene } from './CyberScenes'

const profile = {
  name: 'Ankush Nandal',
  role: 'Network Security Engineer / NAC Engineer',
  email: 'Ankush.Nandal01@gmail.com',
  phone: '+91-8295566982',
  github: 'https://github.com/Ankush-Nandal',
  linkedin: 'https://www.linkedin.com/in/ankush-nandal/',
  resume: `${import.meta.env.BASE_URL}Ankush-Nandal-Resume.pdf`
}

function OrbitalNetwork() {
  const group = useRef()
  const points = useMemo(() => {
    const arr = []
    for (let i = 0; i < 34; i++) {
      const phi = Math.acos(-1 + (2 * i) / 34)
      const theta = Math.sqrt(34 * Math.PI) * phi
      arr.push(new THREE.Vector3(
        1.55 * Math.cos(theta) * Math.sin(phi),
        1.55 * Math.sin(theta) * Math.sin(phi),
        1.55 * Math.cos(phi)
      ))
    }
    return arr
  }, [])
  const links = useMemo(() => {
    const arr = []
    points.forEach((p, i) => {
      points.slice(i + 1).forEach((q) => {
        if (p.distanceTo(q) < 1.02) arr.push([p, q])
      })
    })
    return arr
  }, [points])
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.105
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.12
    }
  })
  return <group ref={group}>
    <mesh>
      <icosahedronGeometry args={[1.22, 2]} />
      <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.12} />
    </mesh>
    <mesh>
      <sphereGeometry args={[0.52, 32, 32]} />
      <meshStandardMaterial color="#6d28d9" emissive="#8b5cf6" emissiveIntensity={1.7} roughness={0.22} metalness={0.55} />
    </mesh>
    {points.map((p, i) => <mesh key={i} position={p}>
      <sphereGeometry args={[i % 5 === 0 ? 0.055 : 0.027, 12, 12]} />
      <meshBasicMaterial color={i % 4 === 0 ? '#f0abfc' : '#a78bfa'} />
    </mesh>)}
    {links.map(([a, b], i) => <line key={i}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={2} array={new Float32Array([...a.toArray(), ...b.toArray()])} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#8b5cf6" transparent opacity={0.27} />
    </line>)}
    <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
      <torusGeometry args={[1.9, 0.006, 8, 120]} />
      <meshBasicMaterial color="#d946ef" transparent opacity={0.55} />
    </mesh>
    <mesh rotation={[0.7, 0.8, 0.4]}>
      <torusGeometry args={[2.12, 0.004, 8, 120]} />
      <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
    </mesh>
  </group>
}

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.warn('3D scene unavailable; showing the static fallback instead.', error)
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function SceneFallback() {
  return <div className="scene-fallback" role="img" aria-label="Abstract secure network illustration">
    <div className="fallback-orbit fallback-orbit-one" />
    <div className="fallback-orbit fallback-orbit-two" />
    <div className="fallback-core"><ShieldCheck size={48} /></div>
    <span className="fallback-node node-one" /><span className="fallback-node node-two" />
    <span className="fallback-node node-three" /><span className="fallback-node node-four" />
  </div>
}

function NetworkScene() {
  return <div className="scene">
    <SceneErrorBoundary fallback={<SceneFallback />}>
    <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.6]}>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 4]} intensity={30} color="#c084fc" />
      <pointLight position={[-3, -2, 1]} intensity={16} color="#7c3aed" />
      <Suspense fallback={null}>
        <Stars radius={55} depth={28} count={900} factor={2.1} saturation={0} fade speed={0.4} />
        <Float speed={1.15} rotationIntensity={0.18} floatIntensity={0.22}>
          <OrbitalNetwork />
        </Float>
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
    </Canvas>
    </SceneErrorBoundary>
  </div>
}

const skillGroups = [
  { icon: ShieldCheck, title: 'Network Access Control', tags: ['Cisco ISE', 'IEEE 802.1X', 'RADIUS', 'EAP-TLS', 'PKI', 'MAB', 'DACL', 'CoA', 'Active Directory'] },
  { icon: LockKeyhole, title: 'Security Fundamentals', tags: ['AAA', 'TACACS+', 'Syslog', 'SNMP', 'Zone-Based Firewall', 'Port Security', 'DHCP Snooping', 'Dynamic ARP Inspection', 'ASA', 'VPN (in progress)'] },
  { icon: Network, title: 'Routing & IP Services', tags: ['BGP', 'EIGRP', 'OSPF', 'RIPv1/v2', 'Static & Default Routing', 'DHCP', 'DNS', 'NAT/PAT', 'ACLs', 'HSRP', 'VRRP', 'GLBP', 'GRE', 'DMVPN', 'NTP', 'IPv4/IPv6', 'CIDR', 'VLSM'] },
  { icon: Cable, title: 'Switching & Layer 2', tags: ['VLAN', 'VTP', 'STP', 'RSTP', 'DTP', 'Trunking', 'EtherChannel', 'Inter-VLAN Routing', 'Switch Virtual Interface', 'Storm Control'] },
  { icon: Terminal, title: 'Tools & Development', tags: ['Linux', 'Wireshark', 'PuTTY', 'Cisco CLI', 'ASDM', 'EVE-NG', 'GNS3', 'Packet Tracer', 'VS Code', 'ITSM', 'Python (basic)', 'C', 'Java', 'JavaScript', 'HTML', 'CSS'] }
]

const experiences = [
  {
    period: 'NOV 2025 — PRESENT',
    role: 'Network Access Control — NAC Engineer',
    company: 'Nefraa Infoservices Pvt. Ltd.',
    location: 'Dehradun, Uttarakhand, India',
    project: 'Bharti Airtel — Uttarakhand Gramin Bank',
    bullets: [
      'Provide technical support for NAC, network authentication, authorization and endpoint connectivity issues.',
      'Administer and troubleshoot Cisco ISE, IEEE 802.1X, MAB, RADIUS and TACACS+ authentication and access control.',
      'Configure NAC policies, AAA, endpoint profiling, authorization rules and port security controls.',
      'Troubleshoot authentication failures, access-policy issues, endpoint connectivity and switch-level network access problems.',
      'Manage incidents and service requests through ITSM/ticketing systems while meeting SLA requirements.',
      'Support NAC deployment, branch onboarding and secure network access across enterprise banking infrastructure.',
      'Coordinate with relevant teams for issue resolution, escalation and timely incident closure.'
    ]
  },
  {
    period: 'JAN 2025 — NOV 2025',
    role: 'Network Security Trainee',
    company: 'Network Bulls',
    location: 'Gurugram, India',
    bullets: [
      'Completed CCNA, CCNP and CCIE Security training with extensive hands-on experience on physical Cisco networking equipment.',
      'Configured and troubleshot VLAN, STP, VTP, EtherChannel, Inter-VLAN Routing, EIGRP and OSPF in practical lab environments.',
      'Developed Cisco IOS/CLI troubleshooting skills by simulating and resolving network connectivity and configuration issues.',
      'Gained hands-on exposure to Cisco ASA Firewall, Cisco ISE, VPN technologies, AAA and network security.',
      'Built practical knowledge of enterprise network infrastructure, security controls, authentication and advanced troubleshooting.'
    ]
  }
]

const credentials = [
  { icon: Award, title: 'Cisco Certified Specialist — Security Core', detail: 'CCNP SCOR · 350-701' },
  { icon: Award, title: 'Cisco Certified Network Associate', detail: 'CCNA · Network Bulls' },
  { icon: GraduationCap, title: 'Master of Computer Applications', detail: 'MCA · CGPA 7.35 · Kurukshetra University · 2022–2024' },
  { icon: GraduationCap, title: 'Bachelor of Computer Applications', detail: 'BCA · 74% · Kurukshetra University · 2019–2022' }
]

const projects = [
  { icon: Radar, type: 'NAC / AUTHENTICATION', title: 'Enterprise NAC Operations', desc: 'Hands-on operational work supporting Cisco ISE, 802.1X, MAB, RADIUS, TACACS+, endpoint profiling and authorization policies in a banking environment.', stack: ['Cisco ISE', '802.1X', 'RADIUS', 'MAB'] },
  { icon: Server, type: 'NETWORK INFRASTRUCTURE', title: 'Enterprise Switching & Routing Labs', desc: 'Practical configuration and troubleshooting exercises covering VLANs, STP, EtherChannel, inter-VLAN routing, OSPF, EIGRP and BGP.', stack: ['Cisco IOS', 'VLAN', 'STP', 'OSPF', 'BGP'] },
  { icon: LockKeyhole, type: 'SECURITY LAB', title: 'Firewall & VPN Learning Labs', desc: 'Hands-on training exposure to Cisco ASA firewall concepts, VPN technologies, AAA and network security controls.', stack: ['Cisco ASA', 'VPN', 'AAA', 'ASDM'] }
]

function Header() {
  const [open, setOpen] = React.useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Labs', '#labs'], ['Credentials', '#credentials']]
  return <header className="header">
    <a className="brand" href="#home"><span className="brand-mark">AN</span><span>ANKUSH<span className="brand-dot">.</span></span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href={profile.resume} download>Resume <Download size={14} /></a>
    </nav>
  </header>
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}

function App() {
  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Header />
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="status"><span className="pulse" /> NETWORK SECURITY · NAC ENGINEERING</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Ankush<br /><span>Nandal.</span></h1>
          <h2>Securing access. <em>Connecting</em> networks.</h2>
          <p className="hero-description">Network Security Engineer focused on Network Access Control, Cisco ISE and secure enterprise connectivity. I work across authentication, authorization and network troubleshooting to help keep infrastructure reliable and protected.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href={profile.resume} download><Download size={16} /> Download CV</a>
          </div>
          <div className="hero-social">
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-label label-top"><span className="label-dot" /> SECURE NETWORK / ONLINE</div>
          <ShieldScene />
          <div className="visual-label label-bottom"><span>ISE</span><span>802.1X</span><span>AAA</span><span>RADIUS</span></div>
          <div className="orbit-caption"><span className="caption-line" /> AUTHENTICATE · AUTHORIZE · CONNECT</div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap" id="about">
        <SectionHeading eyebrow="01 / PROFILE" title={<>The engineer behind<br /><span>the connection.</span></>} />
        <div className="about-grid">
          <div className="about-card glass">
            <div className="about-icon"><ShieldCheck size={25} /></div>
            <p className="lead">I’m a Network Security Engineer / NAC Engineer with hands-on experience in Cisco ISE, NAC, IEEE 802.1X, MAB, AAA, RADIUS and TACACS+.</p>
            <p>My work focuses on network authentication, authorization, endpoint profiling, access control and troubleshooting enterprise network connectivity issues. I also work with ITSM processes, incident management, ticket handling and SLA compliance.</p>
            <p>I hold the Cisco Certified Specialist – Security Core credential (350-701 SCOR) and have a foundation in enterprise networking built through practical training and lab work.</p>
          </div>
          <div className="about-globe-panel glass"><div className="scene-caption">GLOBAL CONNECTIVITY / SECURE ROUTING</div><GlobeScene /><div className="scene-caption scene-caption-bottom">NODES · PATHS · ENCRYPTED LINKS</div></div><div className="about-stats">
            <div className="stat-card"><span className="stat-number">ISE</span><span className="stat-label">Network Access Control</span></div>
            <div className="stat-card"><span className="stat-number">L2–L3</span><span className="stat-label">Networking foundations</span></div>
            <div className="stat-card"><span className="stat-number">SCOR</span><span className="stat-label">Cisco Security Core</span></div>
            <div className="stat-card"><span className="stat-number">MCA</span><span className="stat-label">Computer Applications</span></div>
          </div>
        </div>
      </section>

      <section className="skills section-wrap" id="skills">
        <SectionHeading eyebrow="02 / TECH STACK" title={<>Tools of the <span>trade.</span></>} text="A practical toolkit across network access, security, routing, switching and engineering utilities." />
        <div className="skills-grid">
          {skillGroups.map((group, i) => {
            const Icon = group.icon
            return <article className={`skill-card glass skill-${i}`} key={group.title}>
              <div className="skill-card-head"><div className="skill-icon"><Icon size={20} /></div><span className="skill-index">0{i + 1}</span></div>
              <h3>{group.title}</h3>
              <div className="tag-cloud">{group.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </article>
          })}
        </div>
      </section>

      <section className="experience section-wrap" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title={<>Built through <span>hands-on work.</span></>} text="Professional experience and practical training across enterprise networking and network security." />
        <div className="topology-panel glass"><div><span className="eyebrow"><span /> ENTERPRISE NETWORK MAP</span><h3>From edge to core.</h3><p>Routers · Switches · Firewalls · Endpoints</p></div><TopologyScene /></div><div className="timeline">
          {experiences.map((item, i) => <article className="timeline-item" key={item.role}>
            <div className="timeline-marker"><span /></div>
            <div className="timeline-content glass">
              <div className="timeline-top"><span className="period">{item.period}</span><span className="work-type">{i === 0 ? 'PROFESSIONAL EXPERIENCE' : 'TRAINING'}</span></div>
              <h3>{item.role}</h3><h4>{item.company}</h4>
              <p className="location">{item.location}</p>
              {item.project && <div className="project-context"><BriefcaseBusiness size={15} /><span>Project: <strong>{item.project}</strong></span></div>}
              <ul>{item.bullets.map(b => <li key={b}>{b}</li>)}</ul>
            </div>
          </article>)}
        </div>
      </section>

      <section className="labs section-wrap" id="labs">
        <SectionHeading eyebrow="04 / SELECTED WORK" title={<>Networks in <span>practice.</span></>} text="Areas of hands-on operational work and lab-based learning drawn from my experience and training." />
        <div className="command-strip glass"><div className="command-heading"><span className="pulse" /> SECURITY OPERATIONS / LIVE SIMULATION</div><div className="command-metrics"><div><b>98.7%</b><span>AUTH SUCCESS</span></div><div><b>1,284</b><span>SESSIONS</span></div><div><b>03</b><span>POLICY ALERTS</span></div><div><b>ONLINE</b><span>ISE STATUS</span></div></div><div className="command-log"><span>12:04:18</span> RADIUS ACCESS-ACCEPT <i>·</i> <span>12:04:22</span> ENDPOINT PROFILE MATCHED <i>·</i> <span>12:04:27</span> POLICY APPLIED</div></div><div className="project-grid">
          {projects.map((p, i) => {
            const Icon = p.icon
            return <article className="project-card glass" key={p.title}>
              <div className="project-top"><div className="project-icon"><Icon size={22} /></div><span>0{i + 1} / FIELD</span></div>
              <p className="project-type">{p.type}</p><h3>{p.title}</h3><p className="project-desc">{p.desc}</p>
              <div className="project-tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              <div className="project-foot"><span>NETWORK ENGINEERING</span><ChevronRight size={17} /></div>
            </article>
          })}
        </div>
      </section>

      <section className="credentials section-wrap" id="credentials">
        <SectionHeading eyebrow="05 / CREDENTIALS" title={<>Learning. Earning.<br /><span>Growing.</span></>} />
        <div className="credential-grid">
          {credentials.map((c, i) => {
            const Icon = c.icon
            return <article className="credential-card glass" key={c.title}>
              <div className="credential-icon"><Icon size={21} /></div><div><span className="credential-number">0{i + 1}</span><h3>{c.title}</h3><p>{c.detail}</p></div>
            </article>
          })}
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="contact-panel glass">
          <div className="eyebrow"><span /> 06 / GET IN TOUCH</div>
          <h2>Let’s build<br /><span>secure connections.</span></h2>
          <p>Interested in network security, NAC engineering or enterprise infrastructure? Let’s connect.</p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={15} /></a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17} />{profile.phone}<ArrowUpRight size={15} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn<ArrowUpRight size={15} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub<ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">AN</span><span>ANKUSH<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Ankush Nandal. Built with curiosity and code.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
