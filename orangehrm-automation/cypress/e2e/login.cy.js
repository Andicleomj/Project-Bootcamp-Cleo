import LoginPage from "../pages/LoginPage";

describe("Pengujian halaman Login OrangeHRM", () => {
  const login = new LoginPage();

  // Mengambil data dari file loginData.json
  beforeEach(() => {
    cy.fixture("loginData").as("dataLogin");
  });

  // TC01 - Login dengan data yang benar
  it("TC01 - Login menggunakan username dan password yang benar", function () {
    cy.intercept("GET", "**/api/v2/dashboard/**").as("dashboard");

    login.visitLogin();
    login.isiUsername(this.dataLogin.usernameBenar);
    login.isiPassword(this.dataLogin.passwordBenar);
    login.klikLogin();

    // Menunggu request dashboard
    cy.wait("@dashboard");

    // Memastikan dashboard berhasil dibuka
    login.cekDashboard();
  });

  // TC02 - Login dengan password salah
  it("TC02 - Login menggunakan password yang salah", function () {
    login.visitLogin();
    login.isiUsername(this.dataLogin.usernameBenar);
    login.isiPassword(this.dataLogin.passwordSalah);
    login.klikLogin();

    login.cekPesanError();
  });

  // TC03 - Login dengan username salah
  it("TC03 - Login menggunakan username yang salah", function () {
    login.visitLogin();
    login.isiUsername(this.dataLogin.usernameSalah);
    login.isiPassword(this.dataLogin.passwordBenar);
    login.klikLogin();

    login.cekPesanError();
  });

  // TC04 - Login tanpa username
  it("TC04 - Login tanpa mengisi username", function () {
    login.visitLogin();
    login.isiPassword(this.dataLogin.passwordBenar);
    login.klikLogin();

    login.cekRequired();
  });

  // TC05 - Login tanpa password
  it("TC05 - Login tanpa mengisi password", function () {
    login.visitLogin();
    login.isiUsername(this.dataLogin.usernameBenar);
    login.klikLogin();

    login.cekRequired();
  });

  // TC06 - Login dengan kedua field kosong
  it("TC06 - Login tanpa mengisi username dan password", function () {
    login.visitLogin();
    login.klikLogin();

    // Memastikan pesan Required muncul pada kedua field
    cy.get(".oxd-input-field-error-message")
      .should("have.length", 2)
      .and("contain.text", "Required");
  });

  // TC07 - Login dengan username yang tidak terdaftar
  it("TC07 - Login menggunakan username yang tidak terdaftar", function () {
    login.visitLogin();
    login.isiUsername("user12345");
    login.isiPassword(this.dataLogin.passwordBenar);
    login.klikLogin();

    login.cekPesanError();
  });

  // TC08 - Memastikan dashboard tampil setelah login
  it("TC08 - Memastikan halaman dashboard tampil setelah login berhasil", function () {
    login.visitLogin();
    login.isiUsername(this.dataLogin.usernameBenar);
    login.isiPassword(this.dataLogin.passwordBenar);
    login.klikLogin();

    login.cekDashboard();
  });
});
