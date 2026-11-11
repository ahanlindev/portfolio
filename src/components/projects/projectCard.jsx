import React from "react";
import { PROJECTS } from "../../data/projects";
import "./styles/projectCard.css"

const ProjectCard = (props) => {
    const {title, description} = props
    return (
        <React.Fragment>
            <div className="projectCard">
                <div className="title2 project-title">{title}</div>
                <div className="project-description">{description}</div>
            </div>
        </React.Fragment>
    )
}

export default ProjectCard;