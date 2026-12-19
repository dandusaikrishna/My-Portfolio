import React from "react";
import "../styles/Services.css";
import { BiBriefcaseAlt } from "react-icons/bi";
import { motion } from "framer-motion";

const Experience = () => {
	const fade = {
		opacity: 1,
		transition: {
			duration: 1.4,
		},
	};

	const roles = [
		{
			company: "Wealthy",
			role: "SDE - 1",
			location: "Bengaluru, Karnataka",
			date: "Oct 2026 – Present",
			description:
				"Working on fintech data systems, GIFT City international payments, exchange-rate maintenance, and Apache Airflow data pipelines.",
		},
		{
			company: "Deepta AI Private Limited",
			role: "Software Engineer I",
			location: "Hyderabad, Telangana",
			date: "Nov 2025 – Jul 2026",
			description:
				"Built event-driven Go microservices, ClickHouse and MongoDB pipelines, Cohorts analytics, RBAC, and cloud integrations at scale.",
		},
		{
			company: "GrayQuest Education Finance",
			role: "SDE - Backend Intern",
			location: "Mumbai, Maharashtra",
			date: "Jan 2025 – Jul 2025",
			description:
				"Engineered Django REST services for SaaS platforms, feature flags, and reliable cross-environment delivery with 99.9% uptime.",
		},
	];

	return (
		<div className='services' id='experience'>
			<div className='container'>
				<motion.div
					whileInView={fade}
					viewport={{ once: true }}
					initial={{ opacity: 0 }}
					className='heading'>
					<p className='heading-sub-text'>Where I've worked</p>
					<p className='heading-text'>Experience</p>
				</motion.div>
				<motion.div
					className='services-box'
					whileInView={fade}
					initial={{ opacity: 0 }}>
					{roles.map((role) => (
						<div className='services-card' key={role.company}>
							<BiBriefcaseAlt className='services-icon' />
							<p className='services-title'>{role.company}</p>
							<p className='services-desc'>
								<strong>{role.role}</strong>
								<br />
								{role.location}
								<br />
								{role.date}
								<br />
								<br />
								{role.description}
							</p>
						</div>
					))}
				</motion.div>
			</div>
		</div>
	);
};

export default Experience;
