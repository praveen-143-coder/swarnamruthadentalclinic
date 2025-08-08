// Scroll to Booking section
function scrollToBooking() {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Address Form Animation
const addressForm = document.getElementById('addressForm');
if (addressForm) {
  addressForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = addressForm.querySelector('.animated-btn');
    btn.classList.add('shake');
    setTimeout(() => {
      btn.classList.remove('shake');
      addressForm.reset();
      document.getElementById('addressSuccess').style.display = "block";
      setTimeout(() => {
        document.getElementById('addressSuccess').style.display = "none";
      }, 3000);
    }, 700);
  });
}

// Add keyframes for shake effect
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
  0% { transform: translateX(0);}
  14% { transform: translateX(-8px);}
  28% { transform: translateX(8px);}
  42% { transform: translateX(-8px);}
  56% { transform: translateX(8px);}
  70% { transform: translateX(-4px);}
  84% { transform: translateX(4px);}
  100% { transform: translateX(0);}
}
.animated-btn.shake {
  animation: shake .7s;
}
`;
document.head.appendChild(style);

// Booking Form Multi-Step Animation
const bsteps = Array.from(document.querySelectorAll('.booking-step'));
const bprogress = document.getElementById('bookingBar');
const bookingForm = document.getElementById('bookingForm');
let bstep = 0;
function showBStep(idx) {
  bsteps.forEach((s, i) => s.classList.toggle('active-step', i === idx));
  if (bprogress) bprogress.style.width = `${((idx+1)/bsteps.length)*100}%`;
}
if (bookingForm) {
  bookingForm.addEventListener('click', function(e) {
    if (e.target.classList.contains('next-btn')) {
      const input = bsteps[bstep].querySelector('select, input');
      if (input && !input.checkValidity()) { input.focus(); return;}
      bstep = Math.min(bstep + 1, bsteps.length - 1); showBStep(bstep);
    }
    if (e.target.classList.contains('prev-btn')) {
      bstep = Math.max(bstep - 1, 0); showBStep(bstep);
    }
  });
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = bookingForm.querySelector('.animated-btn');
    btn.classList.add('shake');
    setTimeout(() => {
      btn.classList.remove('shake');
      bookingForm.reset();
      bsteps.forEach(s => s.classList.remove('active-step'));
      document.getElementById('bookingSuccess').style.display = "block";
      if (bprogress) bprogress.style.width = '100%';
      setTimeout(() => {
        document.getElementById('bookingSuccess').style.display = "none";
        bstep = 0; showBStep(bstep);
        if (bprogress) bprogress.style.width = '33%';
      }, 3000);
    }, 700);
  });
  showBStep(bstep);
}