document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();

    // Get the form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Use EmailJS to send the email
    emailjs.send(SERVICE_API_KEY, TEMPLATE_API_KEY, {
        from_name: name,
        from_email: email,
        message: message
    })
        .then(function (response) {
            console.log('SUCCESS!', response.status, response.text);
            document.getElementById('status').innerText = "Message sent successfully!";
        }, function (error) {
            console.log('FAILED...', error);
            document.getElementById('status').innerText = "Failed to send message. Please try again.";
        });
});

document.addEventListener('DOMContentLoaded', function () {
    // Function to add animation classes when in view
    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__fadeInUp'); // Example animation class
                observer.unobserve(entry.target); // Optional: stop observing after animation
            }
        });
    };

    // Create Intersection Observer
    const observer = new IntersectionObserver(animateOnScroll, {
        threshold: 0.2 // Trigger when 20% of the element is visible
    });

    // Observe each section
    document.querySelectorAll('.animate__animated').forEach(section => {
        observer.observe(section);
    });
});
// footer
document.querySelector('.footer-fourth form').addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Message sent successfully!');
    this.reset();
});

document.querySelector('.footer-fifth form').addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Subscribed successfully!');
    this.reset();
});


// cursor effect
// Listen for mouse movement events across the whole document




// Update the custom cursor position based on mouse movement
document.addEventListener('mousemove', function(e) {
    const cursor = document.getElementById('custom-cursor');
    cursor.style.transform = `translate(${e.pageX}px, ${e.pageY}px)`; // Moves the cursor icon
});












