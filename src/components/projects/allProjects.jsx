import React from "react";

import ProjectBrief from "./project";

import INFO from "../../data/user";

import "./styles/allProjects.css";
import Card from "../common/card";
import {faGamepad} from "@fortawesome/free-solid-svg-icons";

const AllProjects = () => {
	return (
		<div className="all-projects-container">
			<Card
			 	icon={faGamepad}
				title="Projects"
				body={
					<div className="projects-body">
						{INFO.projects.map((project, index) => (
							<div className="all-projects-project" key={index}>
								<ProjectBrief
									logo={project.logo}
									title={project.title}
									description={project.description}
									linkText={project.linkText}
									link={project.link}
								/>
							</div>
						))}
					</div>
				}
			/>
		</div>
	);
};

export default AllProjects;
