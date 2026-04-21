let contacts = [];

function addContact() {
    const nameInput = document.getElementById('nameInput');
    const phoneInput = document.getElementById('phoneInput');
    const emailInput = document.getElementById('emailInput');

    if (nameInput.value && phoneInput.value && emailInput.value) {
        contacts.push({
            id: Date.now(),
            name: nameInput.value,
            phone: phoneInput.value,
            email: emailInput.value
        });
        
        nameInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
        
        render();
    } else {
        alert("Please, fill all fields with love! ✨");
    }
}

function render(data = contacts) {
    const list = document.getElementById('contactList');
    list.innerHTML = '';

    data.forEach(c => {
        list.innerHTML += `
            <div class="contact-card">
                <div class="info">
                    <b>${c.name}</b>
                    <span>📱 ${c.phone} | 📧 ${c.email}</span>
                </div>
                <button class="del-btn" onclick="remove(${c.id})">Delete</button>
            </div>
        `;
    });
}

function remove(id) {
    contacts = contacts.filter(c => c.id !== id);
    render();
}

function searchContact() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = contacts.filter(c => c.name.toLowerCase().includes(term));
    render(filtered);
}