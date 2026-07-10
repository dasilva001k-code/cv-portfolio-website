
fetch('data.json')
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        // === HOMEPAGE: About text ===
        var aboutText = document.getElementById('about-text');
        if (aboutText) {
            aboutText.textContent = data.about;
        }

        // new: displaying personal information and contact details
        var personalInfo = document.getElementById('personal-info');
        if (personalInfo && data.contact) {
            personalInfo.innerHTML = 
                '<p><strong>Name:</strong> ' + data.name + '</p>' +
                '<p><strong>Email:</strong> ' + data.contact.email + '</p>' +
                '<p><strong>Phone:</strong> ' + data.contact.phone + '</p>' +
                '<p><strong>Location:</strong> ' + data.contact.location + '</p>';
        }

        // new: dynamically creating list items for skills
        var skillsList = document.getElementById('skills-list');
        if (skillsList && data.skills) {
            for (var i = 0; i < data.skills.length; i++) {
                var li = document.createElement('li');
                li.textContent = data.skills[i];
                skillsList.appendChild(li);
            }
        }

        // new: dynamically creating education sections
        var educationList = document.getElementById('education-list');
        if (educationList && data.education) {
            for (var i = 0; i < data.education.length; i++) {
                var edu = data.education[i];
                var div = document.createElement('div');
                div.innerHTML = '<p><strong>' + edu.degree + '</strong><br>' + edu.institution + ' (' + edu.year + ')</p>';
                educationList.appendChild(div);
            }
        }

        // new: dynamically creating projects sections
        var projectsList = document.getElementById('projects-list');
        if (projectsList && data.projects) {
            for (var i = 0; i < data.projects.length; i++) {
                var proj = data.projects[i];
                var div = document.createElement('div');
                div.innerHTML = '<p><strong>' + proj.name + '</strong><br>' + proj.description + '</p>';
                projectsList.appendChild(div);
            }
        }

        // new: dynamically creating achievements list
        var achievementsList = document.getElementById('achievements-list');
        if (achievementsList && data.achievements) {
            for (var i = 0; i < data.achievements.length; i++) {
                var li = document.createElement('li');
                li.textContent = data.achievements[i];
                achievementsList.appendChild(li);
            }
        }

        // new: dynamically creating languages list
        var languagesList = document.getElementById('languages-list');
        if (languagesList && data.languages) {
            for (var i = 0; i < data.languages.length; i++) {
                var li = document.createElement('li');
                li.textContent = data.languages[i];
                languagesList.appendChild(li);
            }
        }
    });

// new: button that cycles through background colors smoothly
var colorIndex = 0;

function changeBackgroundColor() {
    var colors = ["#f8f9fa", "#e3f2fd", "#f3e5f5", "#fff3e0", "#e8f5e9"];
    
    colorIndex = colorIndex + 1;
    
    if (colorIndex >= colors.length) {
        colorIndex = 0;
    }
    
    document.body.style.backgroundColor = colors[colorIndex];
}
// new: simple dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}