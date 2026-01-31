const dialog = document.querySelector("#location-dialog");
const form = dialog.querySelector(".location-form");
const input = dialog.querySelector("#location-input");
const cancelButton = form.querySelector('button[value="cancel"]');
const confirmButton = form.querySelector('button[type="submit"]');
const weatherBUtton = document.querySelector(".weather-button");
const locationDisplay = document.querySelector(".city");
 
export const ModalLogic = {
  init : () => {
    ModalLogic.initDialog();
    ModalLogic.closeDialog();
   // ModalLogic.handleDialogClose();
    ModalLogic.handleConfirm();
  },

  initDialog : () => {
    weatherBUtton.addEventListener("click", () => {
      dialog.showModal();
    });
  },

  closeDialog : () => {
    cancelButton.addEventListener("click", () => {
      dialog.close();
    });
  },

  handleDialogClose : (onSubmit) => {
    dialog.addEventListener("close", () => {
      const city = dialog.returnValue;
      //value from dialogclose()

      //if dialog was cancelled,return empty string

      if(city === "cancel" || city === "") {
        console.log("Dialog cancelled or empty input.");
        return;
      }

      locationDisplay.textContent = capitalizeFirstLetter(city);
      if(typeof onSubmit === "function"){
        onSubmit(city);
      } else{
        console.error("onSubmit is not a function");
      }
      form.reset();
    });
  
  },

  handleConfirm : () => {
    confirmButton.addEventListener("click", (event) => {
      event.preventDefault();
      const city = input.value.trim();
      if (!city) {
        alert("Please valid enter a location.");
      } else{
        console.log("Confirm button clicked with city:", city);
        dialog.close(city);
      }
    });
  }

}

export function capitalizeFirstLetter(str) {
  if (!str) return ''; // handles empty input
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/*
export class ModalLogic {
  constructor() {
    this.dialog = document.querySelector("#location-dialog");
    this.form = this.dialog.querySelector(".location-form");
    this.input = this.dialog.querySelector("#location-input");
    this.cancelButton = this.form.querySelector('button[value="cancel"]');
    this.confirmButton = this.form.querySelector('button[type="submit"]');
    this.weatherButton = document.querySelector(".weather-button");
    this.locationDisplay = document.querySelector(".city");
    this.initEventListeners();
  }
  initEventListeners() {
    this.weatherButton.addEventListener("click", () => {
      this.dialog.showModal();
    });
    this.cancelButton.addEventListener("click", () => {
      this.dialog.close();
    });
    this.dialog.addEventListener("close", () => {
      if (this.dialog.returnValue === "default") {
        const location = this.input.value;
        this.locationDisplay.textContent = location;
      } 
      this.form.reset();
    });
    this.confirmButton.addEventListener("click", (event) => {
      event.preventDefault();
      this.dialog.close(this.confirmButton.value);
      this.locationDisplay.textContent = this.input.value;
      console.log(this.input.value);
      console.log(this.confirmButton.value);
      if (!this.input.value) {
        alert("Please enter a location.");
      }
    });
  }
}
*/

