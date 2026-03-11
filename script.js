const doctors = [
    {
        id: 1,
        name: "Dr. Sarah Jenkins",
        specialty: "Cardiology",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        rating: 4.9,
        reviews: 124,
        experience: "15 Years",
        location: "New York Medical Center",
        category: "cardiology"
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        specialty: "Neurology",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        rating: 4.8,
        reviews: 89,
        experience: "12 Years",
        location: "Westside Clinic",
        category: "neurology"
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialty: "Pediatrics",
        image: "https://images.unsplash.com/photo-1594824432257-f7a35367b66a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        rating: 5.0,
        reviews: 203,
        experience: "8 Years",
        location: "Children's Health Pavilion",
        category: "pediatrics"
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        specialty: "Dentistry",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        rating: 4.7,
        reviews: 156,
        experience: "10 Years",
        location: "Bright Smile Dental",
        category: "dentistry"
    },
    {
        id: 5,
        name: "Dr. Olivia Bennett",
        specialty: "Cardiology",
        image: "https://images.unsplash.com/photo-1527613426402-8ce12d225dc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        rating: 4.9,
        reviews: 178,
        experience: "20 Years",
        location: "Heart & Vascular Institute",
        category: "cardiology"
    },
    {
        id: 6,
        name: "Dr. David Kim",
        specialty: "Neurology",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        rating: 4.6,
        reviews: 92,
        experience: "7 Years",
        location: "Northwest Medical Group",
        category: "neurology"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const doctorGrid = document.getElementById('doctor-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('booking-modal');
    const closeModal = document.getElementById('close-modal');
    const bookingForm = document.getElementById('booking-form');
    const successMessage = document.getElementById('success-message');
    const closeSuccess = document.getElementById('close-success');
    const modalDoctorSummary = document.getElementById('modal-doctor-summary');
    const timeSlots = document.querySelectorAll('.time-slot');

    // Render Doctors
    function renderDoctors(category = 'all') {
        doctorGrid.innerHTML = '';
        const filteredDoctors = category === 'all' 
            ? doctors 
            : doctors.filter(doc => doc.category === category);

        filteredDoctors.forEach(doctor => {
            const card = document.createElement('div');
            card.className = 'doctor-card';
            card.innerHTML = `
                <div class="doctor-img-container">
                    <img src="${doctor.image}" alt="${doctor.name}">
                    <div class="rating">
                        <i class="fa-solid fa-star"></i> ${doctor.rating} (${doctor.reviews})
                    </div>
                </div>
                <div class="doctor-info">
                    <div class="doctor-specialty">${doctor.specialty}</div>
                    <h3 class="doctor-name">${doctor.name}</h3>
                    <div class="doctor-meta">
                        <span><i class="fa-solid fa-briefcase medical"></i> ${doctor.experience} experience</span>
                        <span><i class="fa-solid fa-location-dot"></i> ${doctor.location}</span>
                    </div>
                    <button class="btn btn-outline full-width book-btn" data-id="${doctor.id}">Book Appointment</button>
                </div>
            `;
            doctorGrid.appendChild(card);
        });

        // Add event listeners to new buttons
        document.querySelectorAll('.book-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const docId = parseInt(e.target.getAttribute('data-id'));
                openModal(docId);
            });
        });
    }

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderDoctors(e.target.getAttribute('data-filter'));
        });
    });

    // Modal Logic
    function openModal(doctorId) {
        const doctor = doctors.find(d => d.id === doctorId);
        
        modalDoctorSummary.innerHTML = `
            <img src="${doctor.image}" class="summary-img" alt="${doctor.name}">
            <div class="summary-info">
                <h3>${doctor.name}</h3>
                <p>${doctor.specialty} • ${doctor.location}</p>
            </div>
        `;
        
        bookingForm.style.display = 'block';
        successMessage.style.display = 'none';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModalHandler() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        bookingForm.reset();
    }

    closeModal.addEventListener('click', closeModalHandler);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalHandler();
        }
    });

    // Time slot selection
    timeSlots.forEach(slot => {
        slot.addEventListener('click', (e) => {
            timeSlots.forEach(s => s.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Form submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        bookingForm.style.display = 'none';
        successMessage.style.display = 'block';
    });

    closeSuccess.addEventListener('click', closeModalHandler);

    // Initial Render
    renderDoctors();
    
    // Set minimum date for date picker to today
    const dateInput = document.getElementById('date');
    if(dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
});
