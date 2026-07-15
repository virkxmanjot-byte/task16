const students = [
  { name: "Salmaan Ahmed",  marks: 38, class: "3rd",  address: "India" },
  { name: "Riya Sharma",    marks: 85, class: "10th", address: "123, ABC Colony, Delhi" },
  { name: "Rohan Patel",    marks: 70, class: "12th", address: "456, XYZ Street, Mumbai" },
  { name: "Priya Singh",    marks: 95, class: "8th",  address: "789, PQR Nagar, Bangalore" },
  { name: "Ankit Gupta",    marks: 60, class: "9th",  address: "101, LMN Road, Kolkata" },
  { name: "Neha Verma",     marks: 80, class: "11th", address: "222, DEF Avenue, Chennai" },
  { name: "Manoj Kumar",    marks: 75, class: "10th", address: "333, GHI Lane, Hyderabad" },
  { name: "Pooja Mishra",   marks: 88, class: "12th", address: "444, STU Colony, Pune" },
  { name: "Rajesh Singhania", marks: 92, class: "9th", address: "555, VWX Street, Jaipur" },
  {
    name: "Aarav Sharma",
    marks: 92,
    class: "12A",
    address: "Delhi"
  },
  {
    name: "Priya Verma",
    marks: 85,
    class: "12A",
    address: "Noida"
  },
  {
    name: "Rohan Singh",
    marks: 67,
    class: "11B",
    address: "Lucknow"
  },
  {
    name: "Ananya Gupta",
    marks: 95,
    class: "12B",
    address: "Jaipur"
  },
  {
    name: "Karan Mehta",
    marks: 74,
    class: "11A",
    address: "Chandigarh"
  },
  {
    name: "Sneha Kapoor",
    marks: 88,
    class: "12C",
    address: "Mumbai"
  },
  {
    name: "Aditya Yadav",
    marks: 58,
    class: "10A",
    address: "Kanpur"
  },
  {
    name: "Meera Joshi",
    marks: 91,
    class: "11C",
    address: "Pune"
  },
  {
    name: "Rahul Kumar",
    marks: 49,
    class: "10B",
    address: "Patna"
  },
  {
    name: "Ishita Malhotra",
    marks: 81,
    class: "12A",
    address: "Gurugram"
  },
  {
    name: "Yash Thakur",
    marks: 77,
    class: "11A",
    address: "Bhopal"
  },
  {
    name: "Simran Kaur",
    marks: 89,
    class: "12B",
    address: "Amritsar"
  },
  {
    name: "Arjun Nair",
    marks: 63,
    class: "10C",
    address: "Kochi"
  },
  {
    name: "Neha Patel",
    marks: 94,
    class: "12C",
    address: "Ahmedabad"
  },
  {
    name: "Dev Malhotra",
    marks: 70,
    class: "11B",
    address: "Ludhiana"
  },
  {
    name: "Ritika Das",
    marks: 83,
    class: "10A",
    address: "Kolkata"
  },
  {
    name: "Harsh Raj",
    marks: 56,
    class: "11C",
    address: "Ranchi"
  },
  {
    name: "Nidhi Arora",
    marks: 97,
    class: "12A",
    address: "Faridabad"
  },
  {
    name: "Kabir Jain",
    marks: 79,
    class: "10B",
    address: "Indore"
  },
  {
    name: "Pooja Mishra",
    marks: 66,
    class: "11A",
    address: "Varanasi"
  }

];

const cardContainer = document.getElementById("cardContainer");
const searchBox = document.getElementById("searchBox");
const searchBtn = document.getElementById("searchBtn");
const resultHeading = document.getElementById("resultHeading");

function renderStudents(studentArray) {
  const cardsHTML = studentArray
    .map(student => `
      <div class="card">
        <p><span>Student Name:</span> ${student.name}</p>
        <p><span>Marks:</span> ${student.marks}%</p>
        <p><span>Class:</span> ${student.class}</p>
        <p><span>Address:</span> ${student.address}</p>
      </div>
    `)
    .join("");

  cardContainer.innerHTML = cardsHTML;
}

function handleSearch() {
  const searchText = searchBox.value.trim().toLowerCase();

  if (searchText === "") {
    resultHeading.textContent = "";
    renderStudents(students);
    return;
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchText)
  );

  resultHeading.textContent = `Search Results for ${searchBox.value}...`;
  renderStudents(filteredStudents);
}

renderStudents(students);

searchBox.addEventListener("input", handleSearch);
searchBtn.addEventListener("click", handleSearch);
