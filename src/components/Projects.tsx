import React from "react";

function Projects() {

    const projects = [
        {
            title: "Woje",
            tech: "ADO.NET, Javascript, Dwolla, Plaid, SQL Server",
            Description: `Introducing an exciting venture that merges the power of .NET Entity Framework 
            with the dynamic learning curve of jQuery code writing: our user-centric project. 
            At its core, this endeavor embodies a synergy of robust backend functionality and the finesse 
            of frontend interactivity. Through .NET Entity Framework, we streamline data management 
            with efficiency and precision, while the learning facet of jQuery empowers us to 
            craft immersive, responsive user experiences.`
        },
        {
            title: "Dataroom",
            tech: "Angular 13 and 14, .NET 6, SQL Server",
            Description: `A cutting-edge US market analysis and data collection platform. Leveraging
            a bespoke tree and treeview structure, this system revolutionizes how we interact with market
            data. Seamlessly navigating through vast datasets, users can uncover trends, explore
            industries, and extract actionable insights with unparalleled ease.`
        },
        {
            title: "PE",
            tech: "Angular 11 , Angular 12, .NET 5, SQL Server",
            Description: ` A cutting-edge US market analysis and data collection platform. I
            developed US market based application from scratch with multiple angular features and
            application completed with complex forms that maintain user's data, company's data and their
            data analysis in charts formats.`
        },
        {
            title: "HTL Camera App",
            tech: " Ionic (Angular)",
            Description: `The HTL Camera System is an advanced mobile application designed to
            integrate seamlessly with robotic camera systems, enabling users to enhance their experience
            in various games such as soccer, rugby, and more. The app is equipped with innovative
            features like auto-follow and auto-zoom, which dynamically adjust the camera focus to keep
            the subject in frame and provide a more immersive view.`
        },
        {
            title: "Medrio",
            tech: ".NET Core",
            Description: `Medrio's Electronic Data Capture (EDC), will make Clinical trials easy and
            simple. EDC that can serve as a hub centralizing all source data for customer's entire study. In
            Medrio I worked on consent section where patient's consent were taking digitally, manually
            (printout) and through email. I mostly worked as supporter for writing test cases for APIs using
            LinQ. `
        },
        {
            title: "HireXpert",
            tech: "Angular 8 and 9",
            Description: `A seamless platform where job seekers register with ease and companies or
            agencies effortlessly schedule interviews—all within the same application. By bridging the gap
            between talent and opportunity, we've crafted a unified space where the hiring process
            becomes streamlined and efficient. I work on candidate's side section from scratch in Angular 8
            where candidate can apply for multiple jobs,gets alert of interviews, candidate's profile with all
            specification tabs,etc.`
        }
    ];

    return (
        <section id="projects">
            <h2>Projects</h2>

            {projects.map((project) => (
                <React.Fragment key={project.title}>
                    <div>
                        <h3>Title: {project.title}</h3>

                        <p>
                            Tech: {project.tech}
                        </p>
                        
                        <p>
                            Description: {project.Description}
                        </p>
                    </div>
                    <br />
                </React.Fragment>
            ))}
        </section>
    );
}

export default Projects;