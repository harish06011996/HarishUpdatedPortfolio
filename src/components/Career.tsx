import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>QA Lead / Software Quality Engineer</h4>
                <h5>Yamaha Motors India Pvt. Ltd.</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Pymidol IV (automobile): end-to-end Selenium/Java automation, API
              testing with Postman and REST Assured, POM framework ownership, Zephyr
              test management. LDS HR platform: Cucumber BDD, regression and DB
              testing, Agile delivery with JIRA and Zephyr.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Quality Engineer</h4>
                <h5>Fonantrix Solutions · India</h5>
              </div>
              <h3>2018–22</h3>
            </div>
            <p>
              TMRW (healthcare/IVF): POM automation, REST Assured and Postman for
              critical workflows, Cucumber BDD. Priceline (travel): booking and
              payment flows, API validation. Additional coverage on Rackspace and
              CQPortal AI testing platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
