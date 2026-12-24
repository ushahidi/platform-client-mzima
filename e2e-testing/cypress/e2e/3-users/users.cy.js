import LoginFunctions from "../../functions/LoginFunctions";
import UserFunctions from "../../functions/UserFunctions";

describe("Automated Tests for Users", () => {
  const loginFunctions = new LoginFunctions();
  const userFunctions = new UserFunctions();

  beforeEach(() => {
    loginFunctions.login_as_admin();
    cy.visit(Cypress.env('baseUrl'));
  });
  it("Adds User", () => {
    userFunctions.add_user();
  });

  it("Verifies User",()=>{
    userFunctions.verify_user();
  })

  it("Verifies User List",()=>{
    userFunctions.verify_user_list_visible();
  })

  it("Sorts Users By Role", () => {
    userFunctions.sort_users_by_role();
  });

  it("Sorts Users By Email", () => {
    userFunctions.sort_users_by_email();
  });

  it("Deletes User",()=>{
    userFunctions.delete_user();
  })
});
