document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const contactsTableBody = document.getElementById('contactsTableBody');
    const noContactsMessage = document.getElementById('noContactsMessage');
    const api_base_url = 'http://localhost:3000';
  
    loadContacts();
    
    
    contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const Nombre = document.getElementById('Nombre').value;
    const Apellido = document.getElementById('Apellido').value;
    const email = document.getElementById('email').value;
    const countryCode = document.getElementById('countryCode').value;
    const cityCode = document.getElementById('cityCode').value;
    const phoneNumber = document.getElementById('phone').value;

    
    const phone = `${countryCode} ${cityCode} ${phoneNumber}`;

    addContact(Nombre, Apellido, email, phone);
        
      
        contactForm.reset();
    });
    
      function loadContacts() {
        fetch('http://localhost:3000/contacts')
            .then(response => response.json())
            .then(contacts => {
                updateContactsTable(contacts);
            })
            .catch(error => {
                console.error('Error al cargar contactos:', error);
            });
    }
    
    function addContact(Nombre, Apellido, email, phone) {

        fetch('http://localhost:3000/contacts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
            Nombre: Nombre, 
            Apellido: Apellido, 
            email: email, 
            phone: phone 
        })
    })
    .then(response => response.json())
    .then(newContact => {
        loadContacts(); 
    })
    .catch(error => {
        console.error('Error al agregar contacto:', error);
    });
}
    
    
   
    function deleteContact(id) {
        if (confirm('¿Está seguro de que desea eliminar este contacto?')) {
            fetch(`http://localhost:3000/contacts/${id}`, {
                method: 'DELETE'
            })
            .then(response => response.json())
            .then(() => {
                loadContacts();  })
            .catch(error => {
                console.error('Error al eliminar contacto:', error);
            });
        }
    }
    
    function updateContactsTable(contacts) {
        contactsTableBody.innerHTML = '';
        
        if (contacts.length === 0) {
            noContactsMessage.style.display = 'block';
            return;
        }
        
        noContactsMessage.style.display = 'none';
        
        contacts.forEach(contact => {
            const row = document.createElement('tr');
            row.className = 'contact-row';
            
            row.innerHTML = `
                <td>${contact.Nombre}</td>
                <td>${contact.Apellido}</td>
                <td>${contact.email}</td>
                <td>${contact.phone}</td>
                <td>
                    <button class="btn btn-sm btn-danger delete-btn" onclick="deleteContact(${contact.id})">
                        Eliminar
                    </button>
                </td>
            `;
            
            contactsTableBody.appendChild(row);
        });
    }
    
    // Hacer la función deleteContact disponible globalmente para los onclick
    window.deleteContact = deleteContact;
});