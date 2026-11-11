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
		roleBrief,
		link, 
		linkLabel, 
		linkIcon,
	} = props;

	return (
		<React.Fragment>
			<div className="project-brief">
				<Link to={link}>
					<div className="project-brief-container">
						<div className="project-brief-header">
							<div className="project-brief-title">{title}</div>
							<div className="project-brief-date">{date}</div>
						</div>
						<div className="project-brief-organization"><i>{organization}</i></div>
						<div className="project-brief-body">
							{embed}
							<div>
								<div className="project-brief-brief">{brief}</div>
								<br/>
								<div className="project-brief-role-brief">{roleBrief}</div>
							</div>
						</div>
						<div className="project-brief-link">
							<div className="project-brief-link-icon">
								<FontAwesomeIcon icon={linkIcon} />
							</div>

							<div className="project-brief-link-text">{linkLabel}</div>
						</div>
					</div>
				</Link>
			</div>
		</React.Fragment>
	);
};

export default ProjectBrief;
