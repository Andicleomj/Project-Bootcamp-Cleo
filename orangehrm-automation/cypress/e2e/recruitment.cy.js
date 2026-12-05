import RecruitmentPage from "../pages/RecruitmentPage";

describe("Pengujian halaman Recruitment OrangeHRM", () => {
  const recruitment = new RecruitmentPage();

  beforeEach(() => {
    cy.fixture("recruitmentData").as("recruitmentData");

    cy.visit("https://opensource-demo.orangehrmlive.com/");
    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();
    cy.url().should("include", "/dashboard");
  });

  // TC01 - Membuka halaman Recruitment
  it("TC01 - Membuka halaman Recruitment", () => {
    recruitment.interceptGetCandidates();
    recruitment.visitRecruitment();
    cy.wait("@getCandidates");
    recruitment.verifyRecruitmentPage();
  });

  // TC02 - Filter kandidat berdasarkan Job Title
  it("TC02 - Filter kandidat berdasarkan Job Title", function () {
    recruitment.visitRecruitment();
    recruitment.selectJobTitle(this.recruitmentData.jobTitle);
    recruitment.interceptGetCandidates();
    recruitment.clickSearch();
    cy.wait("@getCandidates");
    recruitment.verifyTableVisible();
  });

  // TC03 - Filter kandidat berdasarkan Status
  it("TC03 - Filter kandidat berdasarkan Status", function () {
    recruitment.visitRecruitment();
    recruitment.selectStatus(this.recruitmentData.status);
    recruitment.interceptGetCandidates();
    recruitment.clickSearch();
    cy.wait("@getCandidates");
    recruitment.verifyTableVisible();
  });

  // TC04 - Pencarian kandidat tanpa mengisi filter
  it("TC04 - Pencarian kandidat tanpa mengisi filter", () => {
    recruitment.visitRecruitment();
    recruitment.interceptGetCandidates();
    recruitment.clickSearch();
    cy.wait("@getCandidates");
    recruitment.verifyTableVisible();
  });

  // TC05 - Menggunakan tombol Reset pada filter pencarian
  it("TC05 - Menggunakan tombol Reset pada filter pencarian", function () {
    recruitment.interceptGetCandidates();
    recruitment.visitRecruitment();
    cy.wait("@getCandidates");

    recruitment.enterCandidateName(this.recruitmentData.candidateSearch);
    recruitment.selectCandidateOption();

    recruitment.clickReset();
    cy.wait("@getCandidates");
    recruitment.verifyCandidateNameEmpty();
  });

  // TC06 - Tambah kandidat tanpa mengisi field wajib
  it("TC06 - Tambah kandidat tanpa mengisi field wajib", () => {
    recruitment.visitRecruitment();
    recruitment.clickAdd();
    recruitment.clickSave();
    recruitment.verifyRequiredError();
  });

  // TC07 - Tambah kandidat dengan format email tidak valid
  it("TC07 - Tambah kandidat dengan format email tidak valid", function () {
    recruitment.visitRecruitment();
    recruitment.clickAdd();
    recruitment.fillCandidateForm(
      this.recruitmentData.firstName,
      this.recruitmentData.lastName,
      this.recruitmentData.emailInvalid,
      this.recruitmentData.contactNumber,
    );
    recruitment.clickSave();
    recruitment.verifyEmailFormatError();
  });

  // TC08 - Tambah kandidat baru dengan data valid lalu hapus kandidat
  it("TC08 - Tambah kandidat baru dengan data valid lalu hapus kandidat", function () {
    recruitment.visitRecruitment();
    recruitment.clickAdd();
    recruitment.fillCandidateForm(
      this.recruitmentData.firstName,
      this.recruitmentData.lastName,
      this.recruitmentData.emailValid,
      this.recruitmentData.contactNumber,
    );

    recruitment.interceptAddCandidate();
    recruitment.clickSave();
    cy.wait("@addCandidate");
    recruitment.verifySuccessfullySaved();

    recruitment.interceptGetCandidates();
    recruitment.visitRecruitment();
    cy.wait("@getCandidates");

    recruitment.interceptDeleteCandidate();
    recruitment.deleteCandidateByName(
      `${this.recruitmentData.firstName} ${this.recruitmentData.lastName}`,
    );
    cy.wait("@deleteCandidate");
    recruitment.verifySuccessfullyDeleted();
  });
});
