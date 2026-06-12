import skills from "../data/skillsData";

function Skills() {
  return (
    <section id="Skills">
      <h1>Technical Skills</h1>

      <div className="cards">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <img src={skill.img} alt={skill.name} />
            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;