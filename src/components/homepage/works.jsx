import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import "./styles/works.css";


const workItems = [
	{
		name: "Visa",
		title: "Software Engineer",
		start: "2025",
		end: "Present",
		logopath: "work-logos/visa.png",
	},
	{
		name: "Dragon Fractal Games",
		title: "Founder, Lead Engineer",
		start: "2025",
		end: "Present",
		logopath: "work-logos/dfg.png",
	},
	{
		name: "Merge Conflict Studio",
		title: "Gameplay Engineer (Contract)",
		start: "2024",
		end: "2024",
		logopath: "work-logos/mergeconflict.png",
	},
	{
		name: "Virtuix",
		title: "Software Engineer",
		start: "2023",
		end: "2024",
		logopath: "work-logos/virtuix.jpg",
	},
	{
		name: "The University of Texas at Austin",
		title: "Computer Architecture Teaching Assistant",
		start: "2021",
		end: "2022",
		logopath: "work-logos/utaustin.png",
	},
]

function WorkItem({name, logopath, title, start, end}) {
	return (
		<div className="work">
			<img
				src={`${import.meta.env.BASE_URL}/${logopath}`}
				alt={name}
				className="work-image"
			/>
			<div className="work-body">
				<div className="work-middle-column">
					<div className="work-title">{name}</div>
					<div className="work-subtitle">
						{title}
					</div>
				</div>
			</div>
			<div className="work-duration">{start} - {end}</div>
		</div>
	)
}

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="Work"
				body={
					<div className="works-body">	
						{workItems.map((item, index) => (
							<WorkItem key={item.name} {...item}/>
						))}
					</div>
				}
			/>
		</div>
	);
};

export default Works;
