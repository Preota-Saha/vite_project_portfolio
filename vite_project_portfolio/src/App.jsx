import profileImage from './assets/profile.png'
import './App.css'

const skills = [
  ['HTML', 'Webpage Structure'],
  ['CSS', 'Webpage Styling'],
  ['JavaScript', 'Web Interactivity'],
  ['Figma', 'UI/UX Design'],
]

const education = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Northern University of Business & Technology',
    detail: '(2023 to Present)',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Govt Pioneer Girls College',
    detail: '(2021 with GPA 5.00)',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Your School Name',
    detail: '(2019 with GPA 5.00)',
  },
]

function App() {
  return (
    <>
      <header className="header">
        <div className="logo">
          <h2>Preota Saha</h2>
          <p>CSE Student | UI/UX Designer</p>
        </div>

        <nav className="navbar" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="home-section">
          <h2>Home</h2>
          <div className="home-content">
            <img src={profileImage} alt="Illustrated profile avatar" />
            <div className="intro">
              <h2>Hello, I am Preota Saha.</h2>
              <p>I am a CSE Student and Aspiring UI/UX Designer.</p>
              <a href="#contact" className="contact-btn">Contact Me</a>
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <h2>About Me</h2>
          <p>
            I am a Computer Science and Engineering student. I love designing
            creative and user-friendly digital experiences. I am currently
            learning HTML, CSS and UI/UX Design.
          </p>
        </section>

        <section id="skills" className="skills-section">
          <h2>Skills</h2>
          <div className="skill-list">
            {skills.map(([name, description]) => (
              <p key={name}>
                <b>{name}</b>
                <span>{description}</span>
              </p>
            ))}
          </div>
        </section>

        <section id="education" className="education-section">
          <h2>Education</h2>
          <div className="education-list">
            {education.map(({ degree, institution, detail }) => (
              <div className="education-item" key={degree}>
                <h3>{degree}</h3>
                <p>
                  <b>{institution}</b> <span>{detail}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <h2>Contact Me</h2>
          <form className="contact-form">
            <div className="form-row">
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" placeholder="Enter your name" />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" placeholder="Enter your email" />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message:</label>
              <textarea id="message" rows="4" placeholder="Write your message..." />
            </div>
            <div className="form-group">
              <span className="group-label">Gender:</span>
              <input type="radio" id="male" name="gender" defaultChecked />
              <label htmlFor="male">Male</label>
              <input type="radio" id="female" name="gender" />
              <label htmlFor="female">Female</label>
              <input type="radio" id="other" name="gender" />
              <label htmlFor="other">Other</label>
            </div>
            <div className="form-group">
              <span className="group-label">Skills:</span>
              <input type="checkbox" id="html" defaultChecked />
              <label htmlFor="html">HTML</label>
              <input type="checkbox" id="css" defaultChecked />
              <label htmlFor="css">CSS</label>
              <input type="checkbox" id="javascript" />
              <label htmlFor="javascript">JavaScript</label>
              <input type="checkbox" id="react" />
              <label htmlFor="react">React</label>
            </div>
            <button type="submit">Submit</button>
          </form>
        </section>
      </main>
    </>
  )
}

export default App
