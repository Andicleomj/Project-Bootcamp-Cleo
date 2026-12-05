class LoginPage {
  // Membuka halaman login OrangeHRM
  visitLogin() {
    cy.visit("https://opensource-demo.orangehrmlive.com/");
  }

  // Mengisi username
  isiUsername(username) {
    cy.get('input[name="username"]').type(username);
  }

  // Mengisi password
  isiPassword(password) {
    cy.get('input[name="password"]').type(password);
  }

  // Klik tombol login
  klikLogin() {
    cy.get('button[type="submit"]').click();
  }

  // Memastikan berhasil masuk ke dashboard
  cekDashboard() {
    cy.url().should("include", "/dashboard");
    cy.contains("Dashboard").should("be.visible");
  }

  // Memastikan pesan error muncul
  cekPesanError() {
    cy.get(".oxd-alert-content-text").should("be.visible");
  }

  // Memastikan pesan wajib diisi muncul
  cekRequired() {
    cy.contains("Required").should("be.visible");
  }
}

export default LoginPage;
