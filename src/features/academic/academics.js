import ifbaImage from "./../../assets/images/academic/ifba-logo.webp";
import uesbImage from "./../../assets/images/academic/uesb-logo.webp";
import cepedimage from "./../../assets/images/academic/cepedi-logo.webp";

export const academics = [
	{
		institution: "IFBA",
		period: "2019 - 2024",
		course: "Técnico em Informática",
		description:
			"Cursei Técnico em Informática no IFBA, onde tive meu primeiro contato com a programação. Aqui, dei início a minha carreira como desenvolvedor Frontend, aplicando HTML e CSS. Além disso, também estudei C++, Java e PhP. ",
		image: ifbaImage,
		status: null,
		position: "right",
	},
	{
		institution: "UESB",
		period: "2024 - 2027",
		course: "Sistemas de Informação",
		description:
			"Entrei para faculdade UESB, onde pude aprofundar meus conhecimentos em lógica de programação, algoritmos e estrutura de Dados. Até então, já desenvolvi nas linguagens C, C++, Java, JavaScript, HTML e CSS.",
		image: uesbImage,
		status: "Cursando (7/8)",
		position: "left",
	},
	{
		institution: "CEPEDI/Softex",
		period: "2024",
		course: "Desenvolvimento Front-End ",
		description:
			"Entrei para a residência tecnológica na trilha de Frontend, onde estudei e apliquei UI/UX, Angular, TypeScript, JavaScript, HTML e CSS. Além disso, participei no desenvolvimento de um SASS, o qual foi moldado pela minha equipe da residência. Implementei o Frontend em Angular.",
		image: cepedimage,
		status: null,
		position: "right",
	},
];
