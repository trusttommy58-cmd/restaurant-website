const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const guests = form.querySelector('input[type="number"]').value;

    const message = `Hello HK Kitchen, I want to reserve a table.%0AName: ${name}%0AGuests: ${guests}`;

    window.open(
      `https://wa.me/231771436642?text=${message}`,
      "_blank"
    );

    form.reset();
});