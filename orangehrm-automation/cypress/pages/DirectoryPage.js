class DirectoryPage {
  interceptSearchEmployee() {
    cy.intercept("GET", "**/api/v2/directory/employees**").as("searchEmployee");
  }

  visitDirectory() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory",
    );
  }

  verifyDirectoryPage() {
    cy.contains("Directory").should("be.visible");
    cy.get(".oxd-layout-context").should("be.visible");
  }

  enterEmployeeName(name) {
    cy.get('input[placeholder="Type for hints..."]').clear().type(name);
  }

  selectEmployee() {
    cy.get(".oxd-autocomplete-option").first().click();
  }

  clickSearch() {
    cy.contains("button", "Search").click();
  }

  clickReset() {
    cy.contains("button", "Reset").click();
  }

  verifySearchResult() {
    cy.get(".oxd-sheet").should("be.visible");
  }

  verifyNoRecordsFound() {
    cy.contains("No Records Found").should("be.visible");
  }

  verifyEmployeeNameEmpty() {
    cy.get('input[placeholder="Type for hints..."]').should("have.value", "");
  }
}

export default DirectoryPage;
