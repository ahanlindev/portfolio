import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Socials from "../components/about/socials";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/about.css";

const About = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "about");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`About | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar active="about" />
				<div className="content-wrapper">
					<div className="about-logo-container">
						<div className="about-logo">
							<Logo width={46} />
						</div>
					</div>

					<div className="about-container">
						<div className="about-main">
							<div className="about-right-side">
								<div className="title about-title">
									Hi, I'm Alex!
								</div>
								<div className="body about-subtitle">
									<p>
										Game development is beautiful to me. Games are such a unique art-form that
										require so many different skills to make, and that allows us as creators to collaborate
										and showcase our creativity in ways that build off of each-others' strengths.
									</p>
									<p>
										I've been making games since 2019, when I joined UT Austin's Electronic Game
										Developers' Society (EGaDS).
									</p>
									<p>
										Through EGaDS, games-related coursework, and indie projects, I built a love for
										game development and the people who make it happen.
									</p>
									<p>
										I find that my passion lies in making life easier for my teammates. If an artist doesn't have to fiddle with finicky imports, or a designer has easily-configurable mechanics and set-pieces, that takes down obstacles to their creative process.
									</p>
									<p>
										It's always my goal to make cool things that help people make cool things.
									</p>
								</div>
							</div>

							<div className="about-left-side">
								<div className="about-image-container">
									<div className="about-image-wrapper">
										<img
											src="about.jpg"
											alt="about"
											className="about-image"
										/>
									</div>
								</div>

								<div className="about-socials">
									<Socials />
								</div>
							</div>
						</div>
						<div className="about-socials-mobile">
							<Socials />
						</div>
					</div>
					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default About;
