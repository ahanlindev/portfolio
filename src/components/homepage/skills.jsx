import React from "react";
import {faBriefcase, faCode, faComputer} from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import "./styles/skills.css";
import * as PropTypes from "prop-types";
import Badge from "../common/badge";


const languages = [
	"C#",
	"Java",
	"React",
	"C++",
	"PostgreSQL",
	"Python"
]

const software = [
	"Unity",
	"Godot 4",
	"JetBrains IDEs",
	"GitHub",
	"UE4",
]

const softSkills = [
	"Education", 
	"Game Design", 
	"System Architecture",
	"Interdisciplinary Communication", 
	"UI/UX Principles", 
]

Badge.propTypes = {children: PropTypes.node};
const Skills = () => {
	return (
		<div className="skills">
			<Card
				icon={faCode}
				title="Languages"
				body={
					<div className="skills-body">
						{languages.map((tech) => (<Badge className="skill-badge" key={tech}>{tech}</Badge>))}
					</div>
				}
			/>
			<Card
				icon={faComputer}
				
				title="Software"
				body={
					<div className="skills-body">
						{software.map((software) => (<Badge className="skill-badge" key={software}>{software}</Badge>))}
					</div>
				}
			/>
			<Card
				icon={faBriefcase}
				title="Soft Skills"
				body={
					<div className="skills-body">
						{softSkills.map((softSkill) => (<Badge className="skill-badge" key={softSkill}>{softSkill}</Badge>))}
					</div>
				}
			/>
		</div>
	);
};

export default Skills;
