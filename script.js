const jobs = [
  {
    id:1,
    company:"Mobile First Corp",
    position:"React Native Developer",
    location:"Remote",
    type:"Full-time",
    salary:"$130,000 - $175,000",
    description:"Build cross-platform mobile applications using React Native, integrating APIs, optimizing performance, and ensuring smooth UI/UX across iOS and Android devices.",
    status:"not-applied"
  },
  {
    id:2,
    company:"WebFlow Agency",
    position:"Web Designer & Developer",
    location:"Dhaka",
    type:"Full-time",
    salary:"$90,000 - $120,000",
    description:"Design and develop modern, responsive websites using HTML, CSS, JavaScript, and modern frameworks, ensuring cross-browser compatibility and seamless user experience.",
    status:"not-applied"
  },
  {
    id:3,
    company:"TechNova",
    position:"Backend Engineer",
    location:"Dhanmondi",
    type:"Full-time",
    salary:"$80,000 - $100,000",
    description:"Develop robust and scalable REST APIs using Node.js and Express, integrate with databases, and ensure application security and high performance for backend services.",
    status:"not-applied"
  },
  {
    id:4,
    company:"Creative Studio",
    position:"UI Designer",
    location:"New York",
    type:"Part-time",
    salary:"$50,000 - $70,000",
    description:"Create visually appealing and user-friendly interface designs for web and mobile applications, collaborating with developers to implement seamless user experiences.",
    status:"not-applied"
  },
  {
    id:5,
    company:"CloudX",
    position:"DevOps Engineer",
    location:"Remote",
    type:"Full-time",
    salary:"$100,000 - $120,000",
    description:"Manage cloud infrastructure using AWS/Azure, automate deployment pipelines, monitor system performance, and ensure high availability and reliability of applications.",
    status:"not-applied"
  },
  {
    id:6,
    company:"SoftEdge",
    position:"QA Engineer",
    location:"Chattogram",
    type:"Full-time",
    salary:"$60,000 - $80,000",
    description:"Conduct comprehensive software testing, create test cases, identify and report bugs, and ensure that applications meet quality standards and functional requirements.",
    status:"not-applied"
  },
  {
    id:7,
    company:"Appify",
    position:"Flutter Developer",
    location:"Remote",
    type:"Contract",
    salary:"$70,000 - $90,000",
    description:"Build cross-platform mobile applications using Flutter, integrate APIs, implement state management, and optimize app performance and responsiveness.",
    status:"not-applied"
  },
  {
    id:8,
    company:"DataMind",
    position:"Data Analyst",
    location:"comilla",
    type:"Full-time",
    salary:"$85,000 - $105,000",
    description:"Analyze complex datasets, generate actionable insights, create dashboards and visualizations, and assist decision-making using tools like SQL, Python, and Excel.",
    status:"not-applied"
  }
];
let currentTab = "all";
const container = document.getElementById("jobContainer");
const empty = document.getElementById("emptyState");

function renderJobs() {
  container.innerHTML = "";
  const filtered = jobs.filter(job => {
    if(currentTab === "all") return true;
    return job.status === currentTab;
  });
  const totalJobs = jobs.length;
  const totalFiltered = filtered.length;

  // Tab-wise count display
  const tabCountEl = document.getElementById("tabCount");
  if(currentTab === "all"){
    tabCountEl.innerText = totalJobs + " jobs"; 
  } else {
    tabCountEl.innerText = totalFiltered + " of " + totalJobs + " jobs"; 
  }

  if(filtered.length === 0){
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
  }

  filtered.forEach(job => {
    const div = document.createElement("div");
    div.className = "job-card";
    div.innerHTML = `
      <div class="delete" onclick="deleteJob(${job.id})">🗑</div>
      <h3>${job.company}</h3>
      <p>${job.position}</p>
      <p>${job.location} • ${job.type} • ${job.salary}</p>
      <div class="status ${job.status}">
        ${job.status==='not-applied'?'NOT APPLIED':job.status.toUpperCase()}
      </div>
      <p>${job.description}</p>
      <div class="buttons">
        <button class="btn-interview ${job.status==='interview'?'active':''}" onclick="updateStatus(${job.id}, 'interview')">INTERVIEW</button>
        <button class="btn-rejected ${job.status==='rejected'?'active':''}" onclick="updateStatus(${job.id}, 'rejected')">REJECTED</button>
      </div>
    `;
    container.appendChild(div);
  });

  updateDashboard();
}
function updateStatus(id, status){
  const job = jobs.find(j => j.id === id);
  if(job.status === status){
    job.status = "not-applied";
  } else {
    job.status = status;
  }
  renderJobs();
}
function deleteJob(id){
  const index = jobs.findIndex(j => j.id === id);
  if(index !== -1){
    jobs.splice(index, 1);
    renderJobs();
  }
}
const originalTotalJobs = jobs.length; 
function updateDashboard(){
  document.getElementById("totalCount").innerText = originalTotalJobs; 
  document.getElementById("interviewCount").innerText = jobs.filter(j=>j.status==="interview").length;
  document.getElementById("rejectedCount").innerText = jobs.filter(j=>j.status==="rejected").length;
}
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", function(){
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    this.classList.add("active");
    currentTab = this.dataset.tab;
    renderJobs();
  });
});
renderJobs();