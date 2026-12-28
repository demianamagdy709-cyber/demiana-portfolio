document.addEventListener("DOMContentLoaded",()=>{
  const menuButton=document.querySelector(".menu-btn");
  const nav=document.querySelector(".nav-links");
  if(menuButton && nav){menuButton.addEventListener("click",()=>{nav.classList.toggle("show");menuButton.setAttribute("aria-expanded",nav.classList.contains("show"));});}

  const filterButtons=document.querySelectorAll(".filter-btn");
  const projects=document.querySelectorAll(".project-card");
  filterButtons.forEach(button=>button.addEventListener("click",()=>{
    filterButtons.forEach(b=>b.classList.remove("active"));
    button.classList.add("active");
    const filter=button.dataset.filter;
    projects.forEach(card=>card.hidden=!(filter==="all"||card.dataset.category===filter));
  }));

  document.querySelectorAll(".faq-question").forEach(button=>button.addEventListener("click",()=>{
    button.parentElement.classList.toggle("open");
    button.setAttribute("aria-expanded",button.parentElement.classList.contains("open"));
  }));

  const form=document.querySelector("#contact-form");
  if(form){
    form.addEventListener("submit",event=>{
      event.preventDefault();
      let valid=true;
      const name=form.elements.name, email=form.elements.email, message=form.elements.message;
      const checks=[
        [name, name.value.trim().length>0, "Please enter your name."],
        [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), "Enter a valid email address."],
        [message, message.value.trim().length>=10, "Message must be at least 10 characters."]
      ];
      checks.forEach(([field,ok,errorText])=>{
        const error=form.querySelector(`[data-error="${field.name}"]`);
        error.textContent=ok?"":errorText;
        if(!ok)valid=false;
      });
      const success=form.querySelector(".success");
      if(valid){success.hidden=false;form.reset();}
      else success.hidden=true;
    });
  }
});
