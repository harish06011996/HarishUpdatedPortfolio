import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <div className="about-head">
          <div className="about-photo">
            <img
              src="/images/harish-profile.png"
              alt="Harish Kumar"
              width={180}
              height={180}
            />
          </div>
          <h3 className="title">About Me</h3>
        </div>
        <p className="para">
          QA Lead and Senior SDET with 8+ years building scalable automation
          frameworks using Java, Selenium, Playwright, and REST Assured. I design
          test strategy with Zephyr, JIRA, and Confluence; own POM and Cucumber
          BDD; and integrate CI/CD with Jenkins and GitLab. I lead application
          testing across web, healthcare, travel, and automotive domains—from API
          and performance testing to cloud-backed delivery on AWS.
        </p>
      </div>
    </div>
  );
};

export default About;
