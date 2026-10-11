import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";

import { faEnvelope, faExternalLink } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faItchIo,
	faGithub,
	faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

import Footer from "../components/common/footer";
import NavBar from "../components/common/navBar";
import Article from "../components/homepage/article";
import Works from "../components/homepage/works";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import SEO from "../data/seo";
import myArticles from "../data/articles";

import "./styles/homepage.css";

const Homepage = () => {

	const currentSEO = SEO.find((item) => item.page === "home");

	return (
		<React.Fragment>
			<Helmet>
				<title>{INFO.main.title}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar active="home" />
				<div className="content-wrapper">

					<div className="homepage-container">
						<div className="homepage-first-area">
							<div className="homepage-first-area-left-side">
								<div className="title homepage-title">
									Hi, I'm Alex
								</div>
								<div className="title2 homepage-title">
									gameplay and tools engineer
								</div>
								<div className="subtitle homepage-subtitle">
									<p>
										I am a software engineer in the game industry specializing in maintainable gameplay
										systems and development tools. I work primarily in Unity, with experience building tools in both Unreal 5 and Godot.
									</p>
									<p>
										I have been making games since 2019, and I founded <a className="ext-link" href="https://dragonfractalgames.com">Dragon Fractal Games<FontAwesomeIcon size="2xs" icon={faExternalLink} /></a> in 2025.
									</p>
								</div>
							</div>

							<div className="homepage-first-area-right-side">
								<div className="homepage-image-container">
									<div className="homepage-image-wrapper">
										<img
											src="homepage.jpg"
											alt="about"
											className="homepage-image"
										/>
									</div>
								</div>
							</div>
						</div>

						<div className="homepage-socials">
							<a href={INFO.socials.linkedin} target="_blank" rel="noreferrer">
								<FontAwesomeIcon icon={faLinkedin} className="homepage-social-icon"/>
							</a>
							<a href={INFO.socials.github} target="_blank" rel="noreferrer">
								<FontAwesomeIcon icon={faGithub} className="homepage-social-icon"/>
							</a>
							<a href={INFO.socials.itchio} target="_blank" rel="noreferrer">
								<FontAwesomeIcon icon={faItchIo} className="homepage-social-icon"/>
							</a>
							<a href={`mailto:${INFO.main.email}`} target="_blank" rel="noreferrer">
								<FontAwesomeIcon icon={faEnvelope} className="homepage-social-icon"/>
							</a>
						</div>

						<div className="homepage-projects">
							<AllProjects />
						</div>

						<div className="homepage-after-title">
							<div className="homepage-articles">
								{myArticles.map((article, index) => (
									<div
										className="homepage-article"
										key={(index + 1).toString()}
									>
										<Article
											key={(index + 1).toString()}
											date={article().date}
											title={article().title}
											description={article().description}
											link={"/article/" + (index + 1)}
										/>
									</div>
								))}
							</div>

							<div className="homepage-works">
								<Works />
							</div>
						</div>

						<div className="page-footer">
							<Footer />
						</div>
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default Homepage;
