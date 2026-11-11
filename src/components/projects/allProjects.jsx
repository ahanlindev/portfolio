import React from "react";

import ProjectBrief from "./projectBrief";

import {PROJECTS} from "../../data/projects";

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
						{PROJECTS.map((project, index) => (
							<div className="all-projects-project" key={index}>
								<ProjectBrief {...project}/>
							</div>
						))}
					</div>
				}
			/>
		</div>
	);
};

export default AllProjects;
