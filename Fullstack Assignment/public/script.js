document.addEventListener('DOMContentLoaded', () => {
    const studentList = document.getElementById('studentList');
    const addStudentBtn = document.getElementById('addStudentBtn');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const nameInput = document.getElementById('studentName');
    const companyInput = document.getElementById('companyName');

    let counter = 1;

    // Function to render a new row in the table
    function addRow(name, company) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${counter++}</td>
            <td>${name}</td>
            <td>${company}</td>
        `;
        // Micro-animation for dynamically added rows
        tr.style.opacity = '0';
        tr.style.transform = 'translateY(10px)';
        studentList.appendChild(tr);
        
        setTimeout(() => {
            tr.style.transition = 'all 0.4s ease';
            tr.style.opacity = '1';
            tr.style.transform = 'translateY(0)';
        }, 10);
    }

    // Question 2 Requirement: Retrieve student records from the backend Express API
    async function loadInitialData() {
        try {
            const response = await fetch('/api/students');
            const data = await response.json();
            
            // Render database records
            data.forEach(student => addRow(student.name, student.company));
            
            // If DB is empty, provide a placeholder so UI isn't totally blank initially
            if (data.length === 0) {
                addRow("Example Student", "Example Corp");
            }
        } catch (error) {
            console.error('Error fetching initial data from MongoDB:', error);
            addRow("Database Offline", "Showing Dummy Data");
        }
    }

    loadInitialData();

    // Question 2 Requirement: Add route interaction
    // Adds a new name to the list dynamically and saves via API
    addStudentBtn.addEventListener('click', async () => {
        const name = nameInput.value.trim();
        const company = companyInput.value.trim();

        if (name && company) {
            // Disable button during network request
            const originalText = addStudentBtn.innerText;
            addStudentBtn.innerText = 'Saving...';
            addStudentBtn.disabled = true;

            try {
                // Post to Express backend
                const response = await fetch('/api/students', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, company })
                });

                if (response.ok) {
                    addRow(name, company);
                    nameInput.value = '';
                    companyInput.value = '';
                    nameInput.classList.remove('error');
                    companyInput.classList.remove('error');
                    nameInput.focus();
                } else {
                    console.error('Error from server');
                }
            } catch (err) {
                console.error('Failed to save to database', err);
                alert('Could not reach backend API. Is MongoDB running?');
            } finally {
                addStudentBtn.innerText = originalText;
                addStudentBtn.disabled = false;
            }
        } else {
            // Apply error highlighting
            if (!name) nameInput.classList.add('error');
            if (!company) companyInput.classList.add('error');
            setTimeout(() => {
                nameInput.classList.remove('error');
                companyInput.classList.remove('error');
            }, 1000);
        }
    });

    // Question 1 Requirement: Extend functionality using AJAX to fetch additional names from a JSON file.
    loadMoreBtn.addEventListener('click', () => {
        const originalText = loadMoreBtn.innerText;
        loadMoreBtn.innerText = 'Loading...';
        loadMoreBtn.disabled = true;

        fetch('data.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                data.forEach(student => addRow(student.name, student.company));
                
                // Hide button after loading once
                loadMoreBtn.style.display = 'none';
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                alert('Could not fetch data. Note: AJAX requests require running a local server');
            })
            .finally(() => {
                loadMoreBtn.innerText = originalText;
                loadMoreBtn.disabled = false;
            });
    });
});
