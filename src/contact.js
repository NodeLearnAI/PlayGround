import './contact.css';
function makeHeader(){
    const header = document.createElement('header')
    header.textContent = "Contact Us!"
    return header
}

function makeContactForm() {
  // Create the form
  const contactForm = document.createElement('form');
  contactForm.className = 'contact-form';

  // --- Name field ---
  const nameLabel = document.createElement('label');
  nameLabel.textContent = "Name:";
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.name = 'name';
  nameInput.required = true;

  // --- Email field ---
  const emailLabel = document.createElement('label');
  emailLabel.textContent = "Email:";
  const emailInput = document.createElement('input');
  emailInput.type = 'email';
  emailInput.name = 'email';
  emailInput.required = true;

  // --- Message field ---
  const messageLabel = document.createElement('label');
  messageLabel.textContent = "Message:";
  const messageInput = document.createElement('textarea');
  messageInput.name = 'message';
  messageInput.required = true;

  // --- Submit button ---
  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.textContent = 'Send';

  // Append everything into the form
  contactForm.append(
    nameLabel, nameInput,
    document.createElement('br'),
    emailLabel, emailInput,
    document.createElement('br'),
    messageLabel, messageInput,
    document.createElement('br'),
    submitBtn
  );

  return contactForm;
}

function backBtn() {
  const btn = document.createElement('button');
  btn.id = 'backBtn';
  btn.textContent = 'Back';
  return btn;
}

export default function loadContactPage() {
    const wrapper = document.createElement('div')
    wrapper.append(makeHeader(), makeContactForm(), backBtn())
    return wrapper
}