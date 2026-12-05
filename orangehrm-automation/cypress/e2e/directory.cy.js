import DirectoryPage from "../pages/DirectoryPage";

describe("Pengujian halaman Directory OrangeHRM", () => {
  const directory = new DirectoryPage();

  beforeEach(() => {
    cy.fixture("directoryData").as("directoryData");

    // Login sebelum melakukan pengujian
    cy.visit("https://opensource-demo.orangehrmlive.com/");

    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();

    cy.url().should("include", "/dashboard");
  });

  // TC01 - Membuka halaman Directory
  it("TC01 - Membuka halaman Directory", () => {
    directory.visitDirectory();

    directory.verifyDirectoryPage();
  });

  // TC02 - Mencari karyawan dengan nama valid
  it("TC02 - Mencari karyawan dengan nama valid", function () {
    directory.visitDirectory();

    directory.enterEmployeeName(this.directoryData.employeeValid);

    cy.get(".oxd-autocomplete-option").should("be.visible");

    directory.selectEmployee();

    directory.interceptSearchEmployee();

    directory.clickSearch();

    cy.wait("@searchEmployee");

    directory.verifySearchResult();
  });

  // TC03 - Mencari karyawan yang tidak ditemukan
  it("TC03 - Mencari karyawan yang tidak ditemukan", function () {
    directory.visitDirectory();

    directory.enterEmployeeName(this.directoryData.employeeInvalid);

    directory.interceptSearchEmployee();

    directory.clickSearch();

    cy.wait("@searchEmployee");

    directory.verifyNoRecordsFound();
  });

  // TC04 - Mencari karyawan tanpa mengisi nama
  it("TC04 - Mencari karyawan tanpa mengisi nama", () => {
    directory.visitDirectory();

    directory.clickSearch();

    directory.verifySearchResult();
  });

  // TC05 - Mencari karyawan menggunakan karakter spesial
  it("TC05 - Mencari karyawan menggunakan karakter spesial", function () {
    directory.visitDirectory();

    directory.enterEmployeeName(this.directoryData.employeeSpecial);

    directory.interceptSearchEmployee();

    directory.clickSearch();

    cy.wait("@searchEmployee");

    directory.verifyNoRecordsFound();
  });

  // TC06 - Mencari karyawan menggunakan angka
  it("TC06 - Mencari karyawan menggunakan angka", function () {
    directory.visitDirectory();

    directory.enterEmployeeName(this.directoryData.employeeNumber);

    directory.interceptSearchEmployee();

    directory.clickSearch();

    cy.wait("@searchEmployee");

    directory.verifyNoRecordsFound();
  });

  // TC07 - Menggunakan tombol Reset setelah pencarian
  it("TC07 - Menggunakan tombol Reset setelah pencarian", function () {
    directory.visitDirectory();

    // Mengisi nama karyawan
    directory.enterEmployeeName(this.directoryData.employeeValid);

    // Menunggu dan memilih nama dari autocomplete
    cy.get(".oxd-autocomplete-option").should("be.visible");
    directory.selectEmployee();

    // Melakukan pencarian
    directory.interceptSearchEmployee();

    directory.clickSearch();
    cy.wait("@searchEmployee");

    // Klik tombol Reset
    directory.clickReset();

    // Memastikan kolom Employee Name kosong
    directory.verifyEmployeeNameEmpty();
  });

  // TC08 - Memastikan hasil pencarian karyawan tampil
  it("TC08 - Memastikan hasil pencarian karyawan tampil", function () {
    directory.visitDirectory();

    directory.enterEmployeeName(this.directoryData.employeeValid);

    cy.get(".oxd-autocomplete-option").should("be.visible");

    directory.selectEmployee();

    directory.clickSearch();

    directory.verifySearchResult();
  });
});
