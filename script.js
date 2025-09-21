    // Toggle scroll menu
    // Scroll menu navigation
    document.getElementById('ninjaScroll').addEventListener('click', function(e) {
      // Optionally ignore link/text clicks inside the scroll
      if (e.target.closest('.scroll-text')) return;
      this.classList.toggle('open');
    });


    // Skill tree node info (if you want info popups as in your scripts/map)
    document.querySelectorAll('.skill-node').forEach(node => {
      node.addEventListener('click', () => {
        alert(`Skill: ${node.textContent}`);
      });
    });

    //education map details panel
      function showDetails(title, description) {
    const panel = document.getElementById("scrollPanel");
    const content = document.getElementById("scrollContent");
    content.innerHTML = `<h2>${title}</h2><p>${description}</p>`;
    panel.style.width = "300px";
  }

  function closePanel() {
    document.getElementById("scrollPanel").style.width = "0";
  }

  // Scroll menu navigation
document.querySelectorAll('.menu-list li').forEach(item => {
  item.addEventListener('click', () => {
    let target = item.getAttribute('data-target');

    // hide all
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // show selected
    document.getElementById(target).classList.add('active');

    // close scroll
    document.getElementById('ninjaScroll').classList.remove('open');
  });
});

//projects page
const projects = {
  proj1: {
    title: "DDS using ML Algorithms",
    desc: "Driving Decision System for autonomous vehicles using steering angle, RPM, and throttle. Implemented Random Forest and MLP for lane change and speed predictions.",
    tools: ["Python", "Tkinter", "Random Forest", "MLP"]
  },
  proj2: {
    title: "Responsive Portfolio",
    desc: "Personal portfolio website with ninja-inspired UI, showcasing skills, education, and achievements.",
    tools: ["HTML", "CSS", "JavaScript"]
  },
  proj3: {
    title: "Smart India Hackathon",
    desc: "Institute-level qualifier with a Med app innovation. Worked on team coordination and sponsorship management.",
    tools: ["App Design", "Teamwork", "Hackathon"]
  },
  proj4: {
    title: "Java Mini Projects",
    desc: "Hands-on Java coding practice projects for understanding OOP concepts.",
    tools: ["Java", "OOP", "VS Code"]
  },
  proj5: {
    title: "Python Practice",
    desc: "Problem solving with Python, NumPy, and Pandas to strengthen coding skills.",
    tools: ["Python", "NumPy", "Pandas"]
  }
};


  const descBox = document.getElementById("desc-box");
  const toolsBox = document.getElementById("tools-box");
  const toolsPanel = document.getElementById("tools-panel");

  document.querySelectorAll(".skill").forEach(skill => {
    skill.addEventListener("click", () => {
      const project = projects[skill.dataset.project];
      descBox.innerHTML = `<h3>${project.title}</h3><p>${project.desc}</p>`;
      
      toolsBox.innerHTML = "";
      project.tools.forEach(tool => {
        const node = document.createElement("div");
        node.className = "tool-node";
        node.textContent = tool;
        toolsBox.appendChild(node);
      });

      toolsPanel.classList.add("active"); // slide in
    });
  });