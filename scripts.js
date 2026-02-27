const jobs = [
{id:1,title:"Frontend Developer",company:"TechCorp",location:"Pune",category:"IT",salary:"₹100k",experience:"Mid",description:"Build responsive web applications."},
{id:2,title:"Backend Developer",company:"SoftSolutions",location:"Bhubaneswar",category:"IT",salary:"₹110k",experience:"Senior",description:"Develop scalable APIs."},
{id:3,title:"UI/UX Designer",company:"DesignHub",location:"Remote",category:"Design",salary:"₹80k",experience:"Mid",description:"Design user interfaces and prototypes."},
{id:4,title:"Marketing Manager",company:"BrandPro",location:"Delhi",category:"Marketing",salary:"₹70k",experience:"Mid",description:"Lead marketing campaigns."},
{id:5,title:"Data Scientist",company:"AI Labs",location:"Banglore",category:"IT",salary:"₹120k",experience:"Senior",description:"Analyze business data."},
{id:6,title:"Graphic Designer",company:"CreativeX",location:"Mumbai",category:"Design",salary:"₹65k",experience:"Fresher",description:"Create visual graphics."},
{id:7,title:"HR Executive",company:"PeopleFirst",location:"Delhi",category:"HR",salary:"₹50k",experience:"Fresher",description:"Manage recruitment process."},
{id:8,title:"DevOps Engineer",company:"CloudNet",location:"Remote",category:"IT",salary:"₹115k",experience:"Mid",description:"Maintain CI/CD pipelines."}
];

let currentPage = 1;
const jobsPerPage = 4;
let filteredJobs = jobs;

const jobContainer = document.getElementById("jobContainer");
const pagination = document.getElementById("pagination");

function renderJobs(){
    jobContainer.innerHTML = "";

    const start = (currentPage-1)*jobsPerPage;
    const end = start + jobsPerPage;
    const paginatedJobs = filteredJobs.slice(start,end);

    paginatedJobs.forEach(job=>{
        const div = document.createElement("div");
        div.classList.add("job-card");
        div.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <p><strong>Salary:</strong> ${job.salary}</p>
            <p>${job.description}</p>
            <button onclick="viewMore(${job.id})">View More</button>
        `;
        jobContainer.appendChild(div);
    });

    renderPagination();
}

function renderPagination(){
    pagination.innerHTML="";
    const pageCount = Math.ceil(filteredJobs.length / jobsPerPage);

    for(let i=1;i<=pageCount;i++){
        const btn=document.createElement("button");
        btn.textContent=i;
        if(i===currentPage) btn.classList.add("active");
        btn.onclick=()=>{
            currentPage=i;
            renderJobs();
        };
        pagination.appendChild(btn);
    }
}

function applyFilters(){
    const search = document.getElementById("searchInput").value.toLowerCase();
    const location = document.getElementById("locationFilter").value;
    const category = document.getElementById("categoryFilter").value;
    const experience = document.getElementById("experienceFilter").value;

    filteredJobs = jobs.filter(job=>{
        return (
            job.title.toLowerCase().includes(search) &&
            (location==="" || job.location===location) &&
            (category==="" || job.category===category) &&
            (experience==="" || job.experience===experience)
        );
    });

    currentPage=1;
    renderJobs();
}

function viewMore(id){
    const job = jobs.find(j=>j.id===id);
    alert(
        "Job: "+job.title+
        "\nCompany: "+job.company+
        "\nLocation: "+job.location+
        "\nSalary: "+job.salary+
        "\nExperience: "+job.experience+
        "\nDescription: "+job.description
    );
}

renderJobs();