  // DOM Elements
  const addContactBtn = document.getElementById('addContactBtn');
  const contactForm = document.getElementById('contactForm');
  const nameInput = document.getElementById('nameInput');
  const phoneInput = document.getElementById('phoneInput');
  const saveContactBtn = document.getElementById('saveContactBtn');
  const contactList = document.getElementById('contactList');
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  // Contacts array
  let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

  // Show contact form
  addContactBtn.addEventListener('click', () => {
      contactForm.style.display = 'block';
      nameInput.value = '';
      phoneInput.value = '';
  });

  // Save contact
  saveContactBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();

      if (name && phone) {
          const contact = { name, phone };
          contacts.push(contact);
          localStorage.setItem('contacts', JSON.stringify(contacts));
          renderContacts(contacts);
          contactForm.style.display = 'none';
      } else {
          alert('Please enter both name and phone number');
      }
  });

  // Render contacts
  function renderContacts(contactsToRender) {
      contactList.innerHTML = '';
      contactsToRender.forEach((contact, index) => {
          const li = document.createElement('li');
          li.innerHTML = `
              <span>${contact.name} - ${contact.phone}</span>
              <button class="delete-btn" data-index="${index}">Delete</button>
          `;
          contactList.appendChild(li);
      });

      // Add delete event listeners
      document.querySelectorAll('.delete-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
              const index = e.target.getAttribute('data-index');
              contacts.splice(index, 1);
              localStorage.setItem('contacts', JSON.stringify(contacts));
              renderContacts(contacts);
          });
      });
  }

  // Search contacts
  searchBtn.addEventListener('click', () => {
      const searchTerm = searchInput.value.toLowerCase().trim();
      const filteredContacts = contacts.filter(contact => 
          contact.name.toLowerCase().includes(searchTerm) || 
          contact.phone.includes(searchTerm)
      );
      renderContacts(filteredContacts);
  });

  // Initial render
  renderContacts(contacts);

 