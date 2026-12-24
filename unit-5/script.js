fetch('student.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Could not load student.json');
        }
        return response.json();
    })
    .then(data => {
        // Header & Footer
        document.title = `${data.name} | Portfolio`;
        document.getElementById('student-name').textContent = data.name;
        document.getElementById('student-title').textContent = data.title;
        document.getElementById('footer-name').textContent = data.name;

        // About Me
        document.getElementById('about-text').textContent = data.about;
        document.getElementById('roll-number').textContent = data.rollNumber;

        // Education
        const educationList = document.getElementById('education-list');
        data.education.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${item.degree}</strong> – ${item.institution} (${item.year})`;
            educationList.appendChild(li);
        });

        // Skills
        const skillsList = document.getElementById('skills-list');
        data.skills.forEach(skill => {
            const span = document.createElement('span');
            span.textContent = skill;
            skillsList.appendChild(span);
        });

        // Contact
        document.getElementById('contact-email').textContent = data.contact.email;
        const githubLink = document.getElementById('contact-github');
        githubLink.href = data.contact.github;
        githubLink.textContent = `github.com/${data.contact.githubUsername}`;
    })
    .catch(error => {
        console.error('Error loading portfolio data:', error);
        document.getElementById('student-name').textContent = 'Error Loading Data';
    });