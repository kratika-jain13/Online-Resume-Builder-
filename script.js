// UTILS
function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}

//changes
function createEntry(innerHTML) {
    const wrapper = document.createElement('div');
    wrapper.className = 'entry';
    wrapper.innerHTML = innerHTML;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-btn';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Remove entry');
    remove.addEventListener('click', () => wrapper.remove());
    wrapper.appendChild(remove);

    return wrapper;
}

// ADDERS
function addAchievement() {
    const html = `
        <div class="box">
          <label>Title</label>
          <input type="text" class="box1 ach-title" placeholder="Achievement Title">
        </div>
        <div class="box">
          <label>Description</label>
          <input type="text" class="box1 ach-desc" placeholder="Achievement Description">
        </div>`;
    const entry = createEntry(html);
    document.getElementById('achievements-container').appendChild(entry);
}

function addExperience() {
    const html = `
        <div class="entry-grid">
          <div class="box">
            <label>Title</label>
            <input type="text" class="box1 exp-title" placeholder="Role/Title">
          </div>
          <div class="box">
            <label>Company</label>
            <input type="text" class="box1 exp-company" placeholder="Company">
          </div>
          <div class="box">
            <label>Location</label>
            <input type="text" class="box1 exp-location" placeholder="Location">
          </div>
        </div>
        <div class="entry-grid entry-grid-row">
          <div class="box">
            <label>Start Date</label>
            <input type="date" class="box1 exp-start">
          </div>
          <div class="box">
            <label>End Date</label>
            <input type="date" class="box1 exp-end">
          </div>
        </div>
        <div class="box entry-grid-row">
          <label>Description</label>
          <input type="text" class="box1 exp-desc" placeholder="Responsibilities">
        </div>`;
    const entry = createEntry(html);
    document.getElementById('experience-container').appendChild(entry);
}

function addEducation() {
    const html = `
        <div class="entry-grid">
          <div class="box">
            <label>School</label>
            <input type="text" class="box1 edu-school" placeholder="Institute">
          </div>
          <div class="box">
            <label>City</label>
            <input type="text" class="box1 edu-city" placeholder="City">
          </div>
        </div>
        <div class="entry-grid entry-grid-row">
          <div class="box">
            <label>Degree</label>
            <input type="text" class="box1 edu-degree" placeholder="Degree">
          </div>
          <div class="box">
            <label>Start</label>
            <input type="date" class="box1 edu-start">
          </div>
          <div class="box">
            <label>End</label>
            <input type="date" class="box1 edu-end">
          </div>
        </div>
        <div class="box entry-grid-row">
          <label>Description</label>
          <input type="text" class="box1 edu-desc" placeholder="Details">
        </div>`;
    const entry = createEntry(html);
    document.getElementById('education-container').appendChild(entry);
}

function addSkills() {
    const html = `
        <div class="box">
          <label>Skill</label>
          <input type="text" class="box1 skill-input" placeholder="e.g., JavaScript">
        </div>`;
    const entry = createEntry(html);
    document.getElementById('skills-container').appendChild(entry);
}

// GENERATE RESUME
function generateResume() {
    document.getElementById("resume-name").innerText =
        `${document.getElementById("first-name").value} ${document.getElementById("middle-name").value} ${document.getElementById("last-name").value}`.trim();
    document.getElementById('resume-designation').innerText = document.getElementById('designation').value;
    document.getElementById('resume-email').innerText = document.getElementById('email').value;
    document.getElementById('resume-phone').innerText = document.getElementById('phone-number').value;
    document.getElementById('resume-address').innerText = document.getElementById('address').value;
    document.getElementById('resume-summary').innerText = document.getElementById('summary').value;

    // Skills
    const skillsList = document.getElementById('resume-skills-list');
    skillsList.innerHTML = '';
    Array.from(document.querySelectorAll('.skill-input')).forEach(input => {
        const val = input.value.trim();
        if (val) {
            const span = document.createElement('span');
            span.className = 'skill-pill';
            span.innerText = val;
            skillsList.appendChild(span);
        }
    });

    // Achievements
    const achList = document.getElementById('resume-achievements-list');
    achList.innerHTML = '';
    document.querySelectorAll('#achievements-container .entry').forEach(ent => {
        const title = ent.querySelector('.ach-title')?.value.trim();
        const desc = ent.querySelector('.ach-desc')?.value.trim();
        if (title || desc) {
            const wrapper = document.createElement('div');
            wrapper.className = 'section-item';
            if (title) wrapper.innerHTML += `<div><strong>${title}</strong></div>`;
            if (desc) wrapper.innerHTML += `<div>${desc}</div>`;
            achList.appendChild(wrapper);
        }
    });

    // Education
    const eduList = document.getElementById('resume-education-list');
    eduList.innerHTML = '';
    document.querySelectorAll('#education-container .entry').forEach(ent => {
        const school = ent.querySelector('.edu-school')?.value.trim();
        const city = ent.querySelector('.edu-city')?.value.trim();
        const degree = ent.querySelector('.edu-degree')?.value.trim();
        const start = ent.querySelector('.edu-start')?.value;
        const end = ent.querySelector('.edu-end')?.value;
        const desc = ent.querySelector('.edu-desc')?.value.trim();
        if (school || degree) {
            const wrapper = document.createElement('div');
            wrapper.className = 'section-item';
            let header = '';
            if (school || city) header += `<div><strong>${[school, city].filter(Boolean).join(', ')}</strong></div>`;
            if (degree) header += `<div>${degree} (${formatDate(start)} - ${formatDate(end)})</div>`;
            wrapper.innerHTML = header;
            if (desc) wrapper.innerHTML += `<div>${desc}</div>`;
            eduList.appendChild(wrapper);
        }
    });

    // Experience
    const expList = document.getElementById('resume-experience-list');
    expList.innerHTML = '';
    document.querySelectorAll('#experience-container .entry').forEach(ent => {
        const title = ent.querySelector('.exp-title')?.value.trim();
        const company = ent.querySelector('.exp-company')?.value.trim();
        const location = ent.querySelector('.exp-location')?.value.trim();
        const start = ent.querySelector('.exp-start')?.value;
        const end = ent.querySelector('.exp-end')?.value;
        const desc = ent.querySelector('.exp-desc')?.value.trim();
        if (title || company) {
            const wrapper = document.createElement('div');
            wrapper.className = 'section-item';
            let header = '';
            if (title) header += `<div><strong>${title} (${formatDate(start)} - ${formatDate(end)})</strong></div>`;
            if (company || location) header += `<div>${[company, location].filter(Boolean).join(', ')}</div>`;
            wrapper.innerHTML = header;
            if (desc) wrapper.innerHTML += `<div>${desc}</div>`;
            expList.appendChild(wrapper);
        }
    });

    // Photo
    const photoInput = document.getElementById('your-image').files[0];
    if (photoInput) {
        const reader = new FileReader();
        reader.onload = e => {
            document.getElementById('resume-photo').src = e.target.result;
        };
        reader.readAsDataURL(photoInput);
    } else {
        document.getElementById('resume-photo').src = '';
    }

    document.getElementById('form-section').classList.add('hidden');
    document.getElementById('resume-section1').classList.remove('hidden');
}

function goBack() {
    document.getElementById('resume-section1').classList.add('hidden');
    document.getElementById('form-section').classList.remove('hidden');
}

// UPDATED downloadPDF function
function downloadPDF() {
    const resumeElement = document.querySelector('.main');
    const firstName = document.getElementById('first-name').value.trim() || 'Resume';
    const lastName = document.getElementById('last-name').value.trim();
    const fileName = `${firstName}_${lastName}.pdf`.replace(/_$/, '');

    const opt = {
      // margin:       0.04, // Margin in inches
      filename:     fileName,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    // Store original styles to reset them later
    const originalStyle = resumeElement.style.cssText;
    
    // Temporarily apply styles for 1:1 scaling.
    // This width in pixels corresponds to the A4 content area.
    resumeElement.style.width = '794px';
    // resumeElement.style.width = '1123px';
    resumeElement.classList.add('pdf-export-layout');

    // Add a brief delay to ensure the DOM updates before the PDF is created
    setTimeout(() => {
        html2pdf().from(resumeElement).set(opt).save().then(() => {
          // Reset styles after download is complete
          resumeElement.style.cssText = originalStyle;
          resumeElement.classList.remove('pdf-export-layout');
        });
    }, 10); // 10 millisecond delay
}


document.addEventListener('DOMContentLoaded', () => {
    addAchievement();
    addExperience();
    addEducation();
    addSkills();
});