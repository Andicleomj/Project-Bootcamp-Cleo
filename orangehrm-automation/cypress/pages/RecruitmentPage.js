class RecruitmentPage {
  interceptGetCandidates() {
    cy.intercept("GET", "**/api/v2/recruitment/candidates**").as(
      "getCandidates",
    );
  }

  interceptAddCandidate() {
    cy.intercept("POST", "**/api/v2/recruitment/candidates").as("addCandidate");
  }

  interceptDeleteCandidate() {
    cy.intercept("DELETE", "**/api/v2/recruitment/candidates**").as(
      "deleteCandidate",
    );
  }

  visitRecruitment() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates",
    );
  }

  selectJobTitle(jobTitle) {
    cy.get(".oxd-input-group")
      .contains("Job Title")
      .parents(".oxd-input-group")
      .find(".oxd-select-text")
      .click();
    cy.get(".oxd-select-dropdown").contains(jobTitle).click();
  }

  selectStatus(status) {
    cy.get(".oxd-input-group")
      .contains("Status")
      .parents(".oxd-input-group")
      .find(".oxd-select-text")
      .click();
    cy.get(".oxd-select-dropdown").contains(status).click();
  }

  enterCandidateName(name) {
    cy.get('input[placeholder="Type for hints..."]').clear().type(name);
  }

  selectCandidateOption() {
    cy.get(".oxd-autocomplete-option").should("be.visible").first().click();
  }

  clickSearch() {
    cy.contains("button", "Search").click();
  }

  clickReset() {
    cy.contains("button", "Reset").click();
  }

  clickAdd() {
    cy.contains("button", "Add").click();
  }

  fillCandidateForm(firstName, lastName, email, contact) {
    cy.get('input[name="firstName"]').clear().type(firstName);
    cy.get('input[name="lastName"]').clear().type(lastName);
    cy.get(".oxd-input-group")
      .contains("Email")
      .parents(".oxd-input-group")
      .find("input")
      .clear()
      .type(email);
    cy.get(".oxd-input-group")
      .contains("Contact Number")
      .parents(".oxd-input-group")
      .find("input")
      .clear()
      .type(contact);
  }

  clickSave() {
    cy.get('button[type="submit"]').click();
  }

  deleteCandidateByName(fullName) {
    cy.get(".oxd-table-row")
      .contains(fullName)
      .parents(".oxd-table-row")
      .find(".bi-trash")
      .click();
    cy.get(".oxd-button--label-danger").click();
  }

  verifyRecruitmentPage() {
    cy.contains("Recruitment").should("be.visible");
    cy.get(".oxd-table-filter").should("be.visible");
  }

  verifyTableVisible() {
    cy.get(".oxd-table").should("be.visible");
  }

  verifyCandidateNameEmpty() {
    cy.get('input[placeholder="Type for hints..."]').should("have.value", "");
  }

  verifyRequiredError() {
    cy.contains("Required").should("be.visible");
  }

  verifyEmailFormatError() {
    cy.contains("Expected format: admin@example.com").should("be.visible");
  }

  verifySuccessfullySaved() {
    cy.contains("Successfully Saved").should("be.visible");
  }

  verifySuccessfullyDeleted() {
    cy.contains("Successfully Deleted").should("be.visible");
  }
}

export default RecruitmentPage;
