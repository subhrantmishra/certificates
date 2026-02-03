const certificates = [
    {
        title: "Acmegrade Certificate",
        description: "Artificial Intelligence Internship",
        file: "certificates/Acmegrade Internship Certificate.jpg"
    },
    {
        title: "Acmegrade LOR",
        description: "Artificial Intelligence Internship",
        file: "certificates/Acmegrade LOR.pdf"
    },
    {
        title: "Acmegrade Training Certificate",
        description: "Artificial Intelligence Training",
        file: "certificates/Acmegrade Training Certificate.pdf"
    },
    {
        title: "AI Bootcamp Certificate",
        description: "Wiki tech AI",
        file: "certificates/AI Bootcamp.pdf"
    },
    {
        title: "Code Alpha Certificate",
        description: "Frontend Development Internship",
        file: "certificates/Code Alpha Certificate.pdf"
    },
    {
        title: "Code Alpha LOR",
        description: "Frontend Development Internship",
        file: "certificates/Code Alpha LOR.pdf"
    },
    {
        title: "Code Alpha Quiz Certificate",
        description: "Web Development Quiz",
        file: "certificates/Code Alpha Quiz Certificate.pdf"
    },
    {
        title: "CodeVirus Certificate",
        description: "Web Development Internship",
        file: "certificates/CodeVirus Certificate.png"
    },
    {
        title: "CodSoft Certificate",
        description: "Web Development Internship",
        file: "certificates/CodSoft Certificate.pdf"
    },
    {
        title: "Gemini Explore Certificate",
        description: "Wiki tech GEMINI",
        file: "certificates/Gemini Explore.pdf"
    },
    {
        title: "SUBHRANT MISHRA  Hackdiwas Certificate",
        description: "Hardware Project Hackdiwas2.0",
        file: "certificates/SUBHRANT MISHRA  Hackdiwas.pdf"
    },
    {
        title: "Synergy2.0 Certificate",
        description: "Synergy2.0 Volunteer",
        file: "certificates/Subhrant.pdf"
    },
    {
        title: "CodeVirus Quiz Certificate",
        description: "Cyber Security Quiz",
        file: "certificates/Subhrant Mishra CoM Certificate.png"
    }
];

const container = document.getElementById("certificateContainer");

certificates.forEach(cert => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
    <div class="card-content">
        <h3>${cert.title}</h3>
        <p>${cert.description}</p>
        <span class="view">📄 View Certificate</span>
    </div>
`;


    card.onclick = () => {
        window.open(cert.file, "_blank");
    };

    container.appendChild(card);
});
