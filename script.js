// ======================
// LOGIN SYSTEM
// ======================

let selectedRole = "";

function setRole(role) {

    selectedRole = role;

    document.getElementById("patientBtn").style.background =
        "#2563eb";

    document.getElementById("nurseBtn").style.background =
        "#2563eb";

    if (role === "patient") {

        document.getElementById("patientBtn")
            .style.background = "green";

    } else {

        document.getElementById("nurseBtn")
            .style.background = "green";

    }

}

function login() {

    let username =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    if (selectedRole === "") {

        alert("Please Select Login Type");
        return;

    }

    if (
        selectedRole === "patient" &&
        username === "patient" &&
        password === "1234"
    ) {

        localStorage.setItem(
            "role",
            "patient"
        );

        window.location =
            "patient.html";

    }

    else if (
        selectedRole === "nurse" &&
        username === "nurse" &&
        password === "1234"
    ) {

        localStorage.setItem(
            "role",
            "nurse"
        );

        window.location =
            "nurse.html";

    }

    else {

        alert("Invalid Login");

    }

}

// ======================
// COMMON FUNCTIONS
// ======================

function logout() {

    localStorage.removeItem("role");

    window.location =
        "index.html";

}

function goBack() {

    history.back();

}

// ======================
// LOCATION DATA
// ======================

const locationData = {

    Hyderabad: {

        Kukatpally: [
            "KPHB",
            "Miyapur",
            "Nizampet"
        ],

        Serilingampally: [
            "Gachibowli",
            "Madhapur",
            "Kondapur"
        ]

    },

    Warangal: {

        Hanamkonda: [
            "Kazipet",
            "Subedari",
            "Waddepally"
        ],

        Parkal: [
            "Parkal",
            "Kamalapur",
            "Damera"
        ]

    },

    Karimnagar: {

        Karimnagar: [
            "Bommakal",
            "Rekurthi",
            "Alugunur"
        ]

    },

    Nizamabad: {

        Nizamabad: [
            "Borgaon",
            "Yellammagutta",
            "Goutham Nagar"
        ]

    }

};

// ======================
// LOAD MANDALS
// ======================

function loadMandals() {

    let district =
        document.getElementById("district").value;

    let mandal =
        document.getElementById("mandal");

    mandal.innerHTML =
        '<option value="">Select Mandal</option>';

    document.getElementById("village")
        .innerHTML =
        '<option value="">Select Village</option>';

    if (!locationData[district]) return;

    for (let m in locationData[district]) {

        mandal.innerHTML +=
            `<option value="${m}">
        ${m}
        </option>`;

    }

}

// ======================
// LOAD VILLAGES
// ======================

function loadVillages() {

    let district =
        document.getElementById("district").value;

    let mandal =
        document.getElementById("mandal").value;

    let village =
        document.getElementById("village");

    village.innerHTML =
        '<option value="">Select Village</option>';

    if (
        !locationData[district] ||
        !locationData[district][mandal]
    ) {
        return;
    }

    locationData[district][mandal]
        .forEach(v => {

            village.innerHTML +=
                `<option value="${v}">
        ${v}
        </option>`;

        });

}

// ======================
// SUBMIT CASE
// ======================

function submitCase() {

    let symptom =
        document.getElementById("symptom").value;

    let district =
        document.getElementById("district").value;

    let mandal =
        document.getElementById("mandal").value;

    let village =
        document.getElementById("village").value;

    let description =
        document.getElementById("description").value;

    if (
        !symptom ||
        !district ||
        !mandal ||
        !village ||
        !description
    ) {

        alert(
            "Please Fill All Fields"
        );

        return;

    }

    let location =
        district + " - " +
        mandal + " - " +
        village;

    let cases =
        JSON.parse(
            localStorage.getItem("cases")
        ) || [];

    let caseData = {

        id: Date.now(),

        symptom,

        location,

        description,

        emergency:
            document.getElementById("emergency")
                ? document.getElementById("emergency").checked
                : false,

        status: "Submitted",

        response: "",

        date:
            new Date()
                .toLocaleString()

    };

    cases.push(caseData);

    localStorage.setItem(
        "cases",
        JSON.stringify(cases)
    );

    alert(
        "Case Submitted Successfully"
    );

    loadPatientCases();

}

// ======================
// PATIENT CASES
// ======================

function loadPatientCases() {

    let cases =
        JSON.parse(
            localStorage.getItem("cases")
        ) || [];

    let html = "";

    cases.forEach(c => {

        html += `

        <div class="card">

        <h3>${c.symptom}</h3>

        <p>
        <b>Location:</b>
        ${c.location}
        </p>

        <p>
        <b>Status:</b>
        ${c.status}
        </p>

        <p>
        <b>Response:</b>
        ${c.response || "Waiting"}
        </p>

        </div>

        `;

    });

    let box =
        document.getElementById("cases");

    if (box) {

        box.innerHTML = html;

    }

}
function loadNurseCases() {

    let cases =
        JSON.parse(
            localStorage.getItem("cases")
        ) || [];

    let html = "";

    cases.forEach(c => {

        let emergencyTag = "";

        if (c.emergency) {

            emergencyTag =
                "<h3 style='color:red'>🚨 Emergency</h3>";

        }

        html += `

  <div class="card">

  ${emergencyTag}

  <h3>${c.symptom}</h3>

  <p><b>Location:</b> ${c.location}</p>

  <p><b>Description:</b>
  ${c.description}</p>

  <p><b>Status:</b>
  ${c.status}</p>

  <textarea
  id="response-${c.id}"
  placeholder="Type Response">
  </textarea>

  <button
  onclick="sendResponse(${c.id})">
  Send Response
  </button>

  <button
  onclick="closeCase(${c.id})">
  Close Case
  </button>

  </div>

  `;

    });

    let box =
        document.getElementById("allCases");

    if (box) {

        box.innerHTML = html;

    }

}
function sendResponse(id) {

    let response =
        document.getElementById(
            `response-${id}`
        ).value;

    let cases =
        JSON.parse(
            localStorage.getItem("cases")
        ) || [];

    cases = cases.map(c => {

        if (c.id === id) {

            c.response = response;

            c.status = "Viewed";

        }

        return c;

    });

    localStorage.setItem(
        "cases",
        JSON.stringify(cases)
    );

    alert("Response Sent");

    loadNurseCases();

}
function closeCase(id) {

    let cases =
        JSON.parse(
            localStorage.getItem("cases")
        ) || [];

    let closedCases =
        JSON.parse(
            localStorage.getItem("closedCases")
        ) || [];

    let caseToClose =
        cases.find(c => c.id === id);

    if (caseToClose) {

        caseToClose.status =
            "Closed";

        closedCases.push(caseToClose);

    }

    cases = cases.filter(
        c => c.id !== id
    );

    localStorage.setItem(
        "cases",
        JSON.stringify(cases)
    );

    localStorage.setItem(
        "closedCases",
        JSON.stringify(closedCases)
    );

    alert("Case Closed");

    loadNurseCases();

}
function loadHistory() {

    let cases =
        JSON.parse(
            localStorage.getItem("cases")
        ) || [];

    let closedCases =
        JSON.parse(
            localStorage.getItem("closedCases")
        ) || [];

    let allCases =
        [...cases, ...closedCases];

    let html = "";

    allCases.forEach(c => {

        html += `

 <div class="card">

 <h3>${c.symptom}</h3>

 <p><b>Location:</b>
 ${c.location}</p>

 <p><b>Status:</b>
 ${c.status}</p>

 <p><b>Response:</b>
 ${c.response || "Waiting"}</p>

 <p><b>Date:</b>
 ${c.date}</p>

 </div>

 `;

    });

    let box =
        document.getElementById("history");

    if (box) {

        box.innerHTML = html;

    }

}
function loadClosedCases() {

    let closedCases =
        JSON.parse(
            localStorage.getItem("closedCases")
        ) || [];

    let html = "";

    if (closedCases.length === 0) {

        html = "<h3>No Closed Cases Found</h3>";

    }

    closedCases.forEach(c => {

        html += `

   <div class="card">

   <h3>${c.symptom}</h3>

   <p><b>Location:</b>
   ${c.location}</p>

   <p><b>Status:</b>
   ${c.status}</p>

   <p><b>Response:</b>
   ${c.response}</p>

   <p><b>Date:</b>
   ${c.date}</p>

   </div>

   `;

    });

    document.getElementById("closed")
        .innerHTML = html;

}