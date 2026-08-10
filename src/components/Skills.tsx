function Skills() {
    const skills: string[] = [
        "FULL-STACK DEVELOPMENT",
        "ANGULARJS AND ANGULAR 7+",
        ".NET",
        "DWOLLA, PLAID",
        "IONIC MOBILE DEVELOPMENT",
        "JAVASCRIPT",
        "C# DEVELOPMENT",
        "HTML & CSS, BOOTSTRAP",
        "API INTEGRATION",
        "MOBILE APPLICATION DEVELOPMENT",
        "DATABASE DESIGN (SQL)",
        "VERSION CONTROL TOOLS",
        "UNIT TESTING FRAMEWORKS",
        "DOCKER, KUBERNETES",
        "INTERFACE DESIGN AND IMPLEMENTATION",
        "React"
    ];

    return (
        <section id="skills" className="skills">
            <h2>Technical Skills</h2>

            <div className="skills-grid">
                {skills.map((skill) => (
                    <div className="skill-card" key={skill}>
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;