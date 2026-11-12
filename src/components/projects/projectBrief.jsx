import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink } from "@fortawesome/free-solid-svg-icons";

import "./styles/projectBrief.css";

const ProjectBrief = (props) => {
	const {  
		title,
		organization, 
		date, 
		embed,
		brief, 
		description,
		roleBullets,
		link, 
		linkLabel, 
		linkIcon,
	} = props;

	return (
		<React.Fragment>
			<div className="project-brief">
					<div className="project-brief-container">
						<div className="project-brief-header">
							<div className="project-brief-title">{title}</div>
							
							<div className="project-brief-date">{date}</div>
						</div>
						<div className="project-brief-organization">{organization}</div>
						<div className="project-brief-body">
							<div className="project-brief-media">
								<div className="project-brief-embed-container">
									<div>
										{embed}
									</div>
								</div>
								<Link to={link} className="project-brief-link">
									<div className="project-brief-link-icon">
										<FontAwesomeIcon icon={linkIcon}/>
									</div>
									<div className="project-brief-link-text">{linkLabel}</div>
								</Link>
							</div>
							<div className="project-brief-textbox">
								<div className="project-brief-heading">{brief}</div>
								<div className="project-brief-description">{description}</div>

								<div className="project-brief-heading">My Role:</div>
								<ul>
									{roleBullets.map(role => (<li className="project-brief-description" key={role}>{role}</li>))}
								</ul>
							</div>
						</div>
						
					</div>
			</div>
		</React.Fragment>
	);
};

export default ProjectBrief;
